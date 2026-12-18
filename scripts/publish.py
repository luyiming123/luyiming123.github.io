#!/usr/bin/env python3
"""One-click local-to-GitHub publisher for Yiming Lu's Hugo blog."""

from __future__ import annotations

import datetime
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

REPO_DIR = Path(__file__).resolve().parent.parent
POSTS_DIR = REPO_DIR / "content" / "posts"
PAPERS_DIR = REPO_DIR / "static" / "papers"
IMAGES_POSTS_DIR = REPO_DIR / "static" / "images" / "posts"
IMAGE_EXTS = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg"}
LIVE_URL = "https://luyiming123.github.io/"


def run_cmd(
    cmd: list[str],
    cwd: Path = REPO_DIR,
    check: bool = True,
) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        cmd,
        cwd=str(cwd),
        text=True,
        encoding="utf-8",
        errors="replace",
        capture_output=True,
        check=check,
    )


def find_hugo() -> str:
    found = shutil.which("hugo")
    if found:
        return found
    local_bin = (
        Path(os.environ.get("LOCALAPPDATA", ""))
        / "Microsoft"
        / "WinGet"
        / "Links"
        / "hugo.exe"
    )
    if local_bin.exists():
        return str(local_bin)
    fallback = REPO_DIR / "tools" / "hugo.exe"
    if fallback.exists():
        return str(fallback)
    raise FileNotFoundError("hugo executable not found in PATH or WinGet Links.")


def has_front_matter(text: str) -> bool:
    stripped = text.lstrip("\ufeff \t\r\n")
    return stripped.startswith("---") or stripped.startswith("+++")


def extract_title(text: str, fallback: str) -> str:
    for line in text.splitlines():
        m = re.match(r"^\s*#\s+(.+?)\s*$", line)
        if m:
            return m.group(1).strip()
    return fallback


def yaml_quote(value: str) -> str:
    escaped = value.replace("\\", "\\\\").replace('"', '\\"')
    return f'"{escaped}"'


def ensure_front_matter(md_path: Path) -> bool:
    raw = md_path.read_text(encoding="utf-8-sig")
    if has_front_matter(raw):
        return False


def sync_local_images_and_check_links(md_path: Path) -> int:
    """Copy local relative images to static/images/posts/<slug>/ and warn on broken local links."""
    raw = md_path.read_text(encoding="utf-8-sig")
    slug = re.sub(r"[^a-z0-9]+", "-", md_path.stem.lower()).strip("-") or "post"
    changed = 0

    def is_external_or_root(target: str) -> bool:
        low = target.lower()
        return (
            not target
            or low.startswith("http://")
            or low.startswith("https://")
            or low.startswith("/")
            or low.startswith("#")
            or low.startswith("data:")
            or low.startswith("mailto:")
        )

    def resolve_local_path(raw_target: str) -> Path:
        cleaned = raw_target.strip().strip("<>").split()[0]
        p = Path(cleaned)
        if p.is_absolute():
            return p
        rel_post = (md_path.parent / p).resolve()
        if rel_post.exists():
            return rel_post
        return (REPO_DIR / p).resolve()

    def replace_img(match: re.Match[str]) -> str:
        nonlocal changed
        prefix, target, suffix = match.group(1), match.group(2).strip(), match.group(3)
        if is_external_or_root(target):
            return match.group(0)
        src = resolve_local_path(target)
        if src.is_file() and src.suffix.lower() in IMAGE_EXTS:
            dest_dir = IMAGES_POSTS_DIR / slug
            dest_dir.mkdir(parents=True, exist_ok=True)
            dest = dest_dir / src.name
            if src != dest:
                shutil.copy2(src, dest)
            changed += 1
            return f"{prefix}/images/posts/{slug}/{src.name}{suffix}"
        print(f"[WARN] {md_path.name}: local image not found -> {target}")
        return match.group(0)

    updated = re.sub(r"(!\[[^\]]*\]\()([^)\s]+(?:\s+[^)]*)?)(\))", replace_img, raw)
    updated = re.sub(r'(<img\b[^>]*\bsrc=["\'])([^"\']+)(["\'])', replace_img, updated, flags=re.IGNORECASE)

    # Warn about non-image relative file links (e.g. ../../paper.pdf)
    for m in re.finditer(r"(?<!!)\[[^\]]*\]\(([^)]+)\)", updated):
        link_target = m.group(1).strip().strip("<>").split()[0]
        if is_external_or_root(link_target):
            continue
        if re.search(r"\.(pdf|docx?|pptx?|xlsx?|zip)$", link_target, re.IGNORECASE) or ":\\" in link_target:
            print(f"[WARN] {md_path.name}: local file link may break online -> {link_target}")

    if updated != raw:
        md_path.write_text(updated, encoding="utf-8")
    return changed

    title = extract_title(raw, md_path.stem)
    mtime = datetime.datetime.fromtimestamp(md_path.stat().st_mtime)
    date_str = mtime.strftime("%Y-%m-%d")

    header = (
        "---\n"
        f"title: {yaml_quote(title)}\n"
        f"date: {date_str}\n"
        "draft: false\n"
        "ShowToc: true\n"
        "---\n\n"
    )
    md_path.write_text(header + raw.lstrip("\r\n"), encoding="utf-8")
    return True


def wire_paper_pdf(md_path: Path, pdf_name: str) -> bool:
    """Attach /papers/<pdf_name> to a post's paper.pdf if empty or missing."""
    raw = md_path.read_text(encoding="utf-8-sig")
    pdf_val = f"/papers/{pdf_name}"

    if re.search(r'(?m)^(\s*pdf:\s*)["\']?\s*["\']?\s*$', raw):
        updated = re.sub(
            r'(?m)^(\s*pdf:\s*)["\']?\s*["\']?\s*$',
            rf'\1"{pdf_val}"',
            raw,
            count=1,
        )
        md_path.write_text(updated, encoding="utf-8")
        return True

    if re.search(r"(?m)^paper:\s*$", raw) and not re.search(r"(?m)^\s+pdf:", raw):
        updated = re.sub(
            r"(?m)^(paper:\s*)$",
            rf'\1\n  pdf: "{pdf_val}"',
            raw,
            count=1,
        )
        md_path.write_text(updated, encoding="utf-8")
        return True

    return False


def sync_local_images_and_check_links(md_path: Path) -> int:
    """Copy local relative images to static/images/posts/<slug>/ and warn on broken local links."""
    raw = md_path.read_text(encoding="utf-8-sig")
    slug = re.sub(r"[^a-z0-9]+", "-", md_path.stem.lower()).strip("-") or "post"
    changed = 0

    def is_external_or_root(target: str) -> bool:
        low = target.lower()
        return (
            not target
            or low.startswith("http://")
            or low.startswith("https://")
            or low.startswith("/")
            or low.startswith("#")
            or low.startswith("data:")
            or low.startswith("mailto:")
        )

    def resolve_local_path(raw_target: str) -> Path:
        cleaned = raw_target.strip().strip("<>").split()[0]
        p = Path(cleaned)
        if p.is_absolute():
            return p
        rel_post = (md_path.parent / p).resolve()
        if rel_post.exists():
            return rel_post
        return (REPO_DIR / p).resolve()

    def replace_img(match: re.Match[str]) -> str:
        nonlocal changed
        prefix, target, suffix = match.group(1), match.group(2).strip(), match.group(3)
        if is_external_or_root(target):
            return match.group(0)
        src = resolve_local_path(target)
        if src.is_file() and src.suffix.lower() in IMAGE_EXTS:
            dest_dir = IMAGES_POSTS_DIR / slug
            dest_dir.mkdir(parents=True, exist_ok=True)
            dest = dest_dir / src.name
            if src != dest:
                shutil.copy2(src, dest)
            changed += 1
            return f"{prefix}/images/posts/{slug}/{src.name}{suffix}"
        print(f"[WARN] {md_path.name}: local image not found -> {target}")
        return match.group(0)

    updated = re.sub(r"(!\[[^\]]*\]\()([^)\s]+(?:\s+[^)]*)?)(\))", replace_img, raw)
    updated = re.sub(r'(<img\b[^>]*\bsrc=["\'])([^"\']+)(["\'])', replace_img, updated, flags=re.IGNORECASE)

    # Warn about non-image relative file links (e.g. ../../paper.pdf)
    for m in re.finditer(r"(?<!!)\[[^\]]*\]\(([^)]+)\)", updated):
        link_target = m.group(1).strip().strip("<>").split()[0]
        if is_external_or_root(link_target):
            continue
        if re.search(r"\.(pdf|docx?|pptx?|xlsx?|zip)$", link_target, re.IGNORECASE) or ":\\" in link_target:
            print(f"[WARN] {md_path.name}: local file link may break online -> {link_target}")

    if updated != raw:
        md_path.write_text(updated, encoding="utf-8")
    return changed


def import_dropped_files(paths: list[str]) -> tuple[list[Path], list[Path]]:
    imported_md: list[Path] = []
    imported_pdf: list[Path] = []
    POSTS_DIR.mkdir(parents=True, exist_ok=True)
    PAPERS_DIR.mkdir(parents=True, exist_ok=True)

    for raw_arg in paths:
        src = Path(raw_arg).expanduser().resolve()
        if not src.is_file():
            print(f"[WARN] Skipping missing file: {raw_arg}")
            continue
        suffix = src.suffix.lower()
        if suffix == ".md":
            dst = POSTS_DIR / src.name
            if src != dst:
                shutil.copy2(src, dst)
                print(f"[ADD] Copied {src.name} -> content/posts/{dst.name}")
            imported_md.append(dst)
        elif suffix == ".pdf":
            dst = PAPERS_DIR / src.name
            if src != dst:
                shutil.copy2(src, dst)
                print(f"[ADD] Copied {src.name} -> static/papers/{dst.name}")
            imported_pdf.append(dst)
        else:
            print(f"[WARN] Skipping unsupported file: {src.name}")

    if len(imported_md) == 1 and len(imported_pdf) == 1:
        if wire_paper_pdf(imported_md[0], imported_pdf[0].name):
            print(
                f"[META] Linked paper.pdf -> /papers/{imported_pdf[0].name} in {imported_md[0].name}"
            )

    return imported_md, imported_pdf


def build_commit_message(status_lines: list[str]) -> str:
    post_names: list[str] = []
    for line in status_lines:
        path_part = line[3:].strip().strip('"')
        if " -> " in path_part:
            path_part = path_part.split(" -> ", 1)[1].strip('"')
        if path_part.startswith("content/posts/") and not path_part.endswith("_index.md"):
            post_names.append(Path(path_part).stem)

    if len(post_names) == 1:
        return f"post: update {post_names[0]}"
    if len(post_names) > 1:
        preview = ", ".join(post_names[:2])
        suffix = f" (+{len(post_names) - 2} more)" if len(post_names) > 2 else ""
        return f"post: update {preview}{suffix}"
    stamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
    return f"blog: update {stamp}"


def main() -> int:
    args = [a for a in sys.argv[1:] if a != "--no-pause"]

    if args:
        import_dropped_files(args)

    # Auto-add front matter for plain Markdown & sync local images
    if POSTS_DIR.exists():
        for md_file in sorted(POSTS_DIR.glob("*.md")):
            if md_file.name == "_index.md":
                continue
            if ensure_front_matter(md_file):
                print(f"[META] Added front matter to content/posts/{md_file.name}")
            copied_imgs = sync_local_images_and_check_links(md_file)
            if copied_imgs:
                print(f"[IMG] Synced {copied_imgs} local image(s) for {md_file.name}")

    # 1. Verify Hugo build before touching Git
    print("[1/4] Verifying Hugo build...")
    hugo_bin = find_hugo()
    build_res = run_cmd([hugo_bin, "--gc", "--minify"], check=False)
    if build_res.returncode != 0:
        print("[ERROR] Hugo build failed. Fix errors before publishing:")
        if build_res.stdout:
            print(build_res.stdout)
        if build_res.stderr:
            print(build_res.stderr)
        return 1
    print("      Hugo build OK.")

    # 2. Check and commit local changes
    print("[2/4] Checking local Git changes...")
    status_res = run_cmd(["git", "status", "--porcelain"], check=True)
    status_lines = [ln for ln in status_res.stdout.splitlines() if ln.strip()]

    if status_lines:
        for ln in status_lines:
            print(f"      {ln}")
        commit_msg = build_commit_message(status_lines)
        run_cmd(["git", "add", "-A"], check=True)
        commit_res = run_cmd(["git", "commit", "-m", commit_msg], check=False)
        if commit_res.returncode != 0:
            print("[ERROR] git commit failed:")
            print(commit_res.stderr or commit_res.stdout)
            return 1
        print(f"      Committed: {commit_msg}")
    else:
        print("      No local uncommitted changes.")

    # 3. Sync with GitHub (supports editing both locally and on GitHub web UI)
    print("[3/4] Syncing with origin/main...")
    fetch_res = run_cmd(["git", "fetch", "origin", "main"], check=False)
    if fetch_res.returncode != 0:
        print("[ERROR] git fetch origin main failed:")
        print(fetch_res.stderr or fetch_res.stdout)
        return 1

    behind_res = run_cmd(
        ["git", "rev-list", "--count", "HEAD..origin/main"], check=True
    )
    behind_count = int((behind_res.stdout or "0").strip() or "0")
    if behind_count > 0:
        print(f"      Integrating {behind_count} remote commit(s)...")
        merge_res = run_cmd(
            ["git", "merge", "--no-edit", "origin/main"], check=False
        )
        if merge_res.returncode != 0:
            print("[ERROR] Merge conflict with origin/main. Resolve conflicts manually:")
            print(merge_res.stderr or merge_res.stdout)
            return 1

    ahead_res = run_cmd(
        ["git", "rev-list", "--count", "origin/main..HEAD"], check=True
    )
    ahead_count = int((ahead_res.stdout or "0").strip() or "0")
    if ahead_count == 0:
        print("[4/4] Everything is already up to date with origin/main.")
        return 0

    # 4. Push to GitHub
    print("[4/4] Pushing to GitHub...")
    push_res = run_cmd(["git", "push", "origin", "main"], check=False)
    if push_res.returncode != 0:
        print("[ERROR] git push origin main failed:")
        print(push_res.stderr or push_res.stdout)
        return 1

    print()
    print(f"[OK] Published! GitHub Actions will update {LIVE_URL} in ~1 minute.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
