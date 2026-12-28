#!/usr/bin/env python3
"""Paper Studio local workbench server for Yiming Lu's Hugo blog."""

from __future__ import annotations

import argparse
import datetime
import http.server
import json
import mimetypes
import re
import socketserver
import subprocess
import sys
import threading
import time
import urllib.parse
import webbrowser
from pathlib import Path
from typing import Any

REPO_DIR = Path(__file__).resolve().parent.parent
STUDIO_DIR = Path(__file__).resolve().parent
POSTS_DIR = REPO_DIR / "content" / "posts"
STATIC_DIR = REPO_DIR / "static"
PAPERS_DIR = STATIC_DIR / "papers"
IMAGES_POSTS_DIR = STATIC_DIR / "images" / "posts"

mimetypes.add_type("application/javascript", ".mjs")
mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("text/css", ".css")
mimetypes.add_type("font/woff2", ".woff2")
mimetypes.add_type("application/pdf", ".pdf")
mimetypes.add_type("image/svg+xml", ".svg")


def safe_child(base_dir: Path, name: str) -> Path | None:
    clean = name.strip().lstrip("/\\")
    if not clean or ".." in Path(clean).parts:
        return None
    target = (base_dir / clean).resolve()
    base_resolved = base_dir.resolve()
    if target == base_resolved or base_resolved in target.parents:
        return target
    return None


def unquote_yaml(val: str) -> str:
    val = val.strip()
    if len(val) >= 2 and val[0] == '"' and val[-1] == '"':
        inner = val[1:-1]
        return inner.replace('\\"', '"').replace("\\\\", "\\")
    if len(val) >= 2 and val[0] == "'" and val[-1] == "'":
        return val[1:-1].replace("''", "'")
    return val


def parse_yaml_scalar(val: str) -> Any:
    s = val.strip()
    if s in ("true", "True"):
        return True
    if s in ("false", "False"):
        return False
    if re.fullmatch(r"-?\d+", s):
        return int(s)
    if s.startswith("[") and s.endswith("]"):
        inner = s[1:-1].strip()
        if not inner:
            return []
        # Preserve explicit empty strings, e.g. the anonymous author in a preprint.
        return [unquote_yaml(p.strip()) for p in inner.split(",") if p.strip()]
    return unquote_yaml(s)


def parse_front_matter(raw: str) -> tuple[dict[str, Any], str]:
    text = raw.lstrip("\ufeff")
    m = re.match(r"^---\r?\n(.*?)\r?\n---\r?\n?(.*)$", text, re.DOTALL)
    if not m:
        return {}, raw

    yaml_block, body = m.group(1), m.group(2)
    meta: dict[str, Any] = {}
    current_nested: str | None = None

    for line in yaml_block.splitlines():
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        if line.startswith("  ") and current_nested:
            sub = line.strip()
            if ":" in sub:
                k, v = sub.split(":", 1)
                if not isinstance(meta.get(current_nested), dict):
                    meta[current_nested] = {}
                meta[current_nested][k.strip()] = parse_yaml_scalar(v)
            continue

        current_nested = None
        if ":" in line:
            k, v = line.split(":", 1)
            key = k.strip()
            val_s = v.strip()
            if val_s == "":
                meta[key] = {}
                current_nested = key
            else:
                meta[key] = parse_yaml_scalar(val_s)

    return meta, body


def yaml_quote(s: Any) -> str:
    text = str(s)
    escaped = text.replace("\\", "\\\\").replace('"', '\\"')
    return f'"{escaped}"'


def format_yaml_value(val: Any) -> str:
    if isinstance(val, bool):
        return "true" if val else "false"
    if isinstance(val, int):
        return str(val)
    if isinstance(val, list):
        items = ", ".join(yaml_quote(x) for x in val)
        return f"[{items}]"
    return yaml_quote(val)


def serialize_front_matter(meta: dict[str, Any], body: str) -> str:
    ordered_top = ["title", "date", "draft", "showOnHomepage", "summary", "tags", "categories", "ShowToc"]
    lines = ["---"]

    for key in ordered_top:
        if key in meta and meta[key] is not None and meta[key] != "":
            if key == "date" and isinstance(meta[key], str):
                lines.append(f"date: {meta[key]}")
            else:
                lines.append(f"{key}: {format_yaml_value(meta[key])}")

    for key, val in meta.items():
        if key in ordered_top or key == "paper":
            continue
        if isinstance(val, dict):
            lines.append(f"{key}:")
            for sk, sv in val.items():
                if sv not in (None, ""):
                    lines.append(f"  {sk}: {format_yaml_value(sv)}")
        elif val is not None and val != "":
            lines.append(f"{key}: {format_yaml_value(val)}")

    paper = meta.get("paper")
    if isinstance(paper, dict):
        paper_order = ["title", "authors", "venue", "year", "arxiv", "doi", "code", "pdf"]
        paper_lines: list[str] = []
        for pk in paper_order:
            pv = paper.get(pk)
            if pv not in (None, ""):
                if pk == "year" and str(pv).isdigit():
                    paper_lines.append(f"  year: {int(pv)}")
                else:
                    paper_lines.append(f"  {pk}: {format_yaml_value(pv)}")
        for pk, pv in paper.items():
            if pk not in paper_order and pv not in (None, ""):
                paper_lines.append(f"  {pk}: {format_yaml_value(pv)}")
        if paper_lines:
            lines.append("paper:")
            lines.extend(paper_lines)

    lines.append("---")
    clean_body = body.lstrip("\r\n")
    return "\n".join(lines) + "\n\n" + clean_body


def slugify(text: str, fallback: str = "note") -> str:
    slug = re.sub(r"[^a-zA-Z0-9]+", "-", text.lower()).strip("-")
    slug = re.sub(r"-{2,}", "-", slug)
    return slug[:64].strip("-") or fallback


def list_posts_summary() -> list[dict[str, Any]]:
    items: list[dict[str, Any]] = []
    if not POSTS_DIR.exists():
        return items
    for md in POSTS_DIR.glob("*.md"):
        if md.name == "_index.md":
            continue
        meta, _ = parse_front_matter(md.read_text(encoding="utf-8-sig"))
        paper = meta.get("paper") if isinstance(meta.get("paper"), dict) else {}
        items.append(
            {
                "filename": md.name,
                "title": str(meta.get("title") or md.stem),
                "date": str(meta.get("date") or ""),
                "draft": bool(meta.get("draft", False)),
                "locked": bool(meta.get("sealed")),
                "hasPaper": bool(paper),
                "pdf": str(paper.get("pdf") or "") if paper else "",
            }
        )
    items.sort(key=lambda x: (not x["hasPaper"], x["date"], x["filename"]), reverse=False)
    # Put paper posts first, then sort by date descending
    items.sort(key=lambda x: (1 if x["hasPaper"] else 0, x["date"]), reverse=True)
    return items


class StudioHandler(http.server.BaseHTTPRequestHandler):
    server_version = "PaperStudio/1.0"

    def log_message(self, format: str, *args: Any) -> None:  # noqa: A002
        return

    def send_json(self, code: int, payload: Any) -> None:
        data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def send_file(self, path: Path) -> None:
        if not path.is_file():
            self.send_error(404, "File not found")
            return
        ext = path.suffix.lower()
        ctype = mimetypes.guess_type(str(path))[0] or "application/octet-stream"
        if ext in (".mjs", ".js"):
            ctype = "application/javascript; charset=utf-8"
        elif ext == ".css":
            ctype = "text/css; charset=utf-8"
        elif ext == ".html":
            ctype = "text/html; charset=utf-8"
        elif ext == ".pdf":
            ctype = "application/pdf"

        data = path.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(data)))
        if ext in (".html", ".js", ".css"):
            self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def read_json_body(self) -> dict[str, Any]:
        length = int(self.headers.get("Content-Length", "0") or "0")
        raw = self.rfile.read(length) if length > 0 else b"{}"
        return json.loads(raw.decode("utf-8"))

    def do_GET(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        path = urllib.parse.unquote(parsed.path)
        qs = urllib.parse.parse_qs(parsed.query)

        if path == "/js/post-lock.js":
            return self.send_file(STATIC_DIR / "js/post-lock.js")
        if path == "/":
            return self.send_file(STUDIO_DIR / "index.html")
        if path in ("/studio.css", "/studio.js"):
            return self.send_file(STUDIO_DIR / path.lstrip("/"))
        if path.startswith("/vendor/"):
            target = safe_child(STUDIO_DIR / "vendor", path[len("/vendor/"):])
            return self.send_file(target) if target else self.send_error(403)
        if path.startswith("/pdfjs/"):
            target = safe_child(STATIC_DIR / "pdfjs", path[len("/pdfjs/"):])
            return self.send_file(target) if target else self.send_error(403)
        if path.startswith("/papers/"):
            target = safe_child(PAPERS_DIR, path[len("/papers/"):])
            return self.send_file(target) if target else self.send_error(403)
        if path.startswith("/katex/"):
            target = safe_child(STATIC_DIR / "katex", path[len("/katex/"):])
            return self.send_file(target) if target else self.send_error(403)
        if path.startswith("/images/"):
            target = safe_child(STATIC_DIR / "images", path[len("/images/"):])
            return self.send_file(target) if target else self.send_error(403)

        if path == "/api/posts":
            return self.send_json(200, {"posts": list_posts_summary()})

        if path == "/api/post":
            fname = (qs.get("file") or [""])[0]
            target = safe_child(POSTS_DIR, fname)
            if not target or not target.is_file():
                return self.send_json(404, {"error": "Post not found"})
            meta, body = parse_front_matter(target.read_text(encoding="utf-8-sig"))
            return self.send_json(
                200, {"filename": target.name, "meta": meta, "body": body}
            )

        self.send_error(404, "Not found")

    def do_POST(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        path = urllib.parse.unquote(parsed.path)
        qs = urllib.parse.parse_qs(parsed.query)

        try:
            if path == "/api/post":
                payload = self.read_json_body()
                fname = str(payload.get("filename") or "")
                target = safe_child(POSTS_DIR, fname)
                if not target or target.suffix.lower() != ".md":
                    return self.send_json(400, {"error": "Invalid filename"})
                meta = payload.get("meta") or {}
                body = str(payload.get("body") or "")
                if "sealed" in meta and (body.strip() or not meta["sealed"]):
                    return self.send_json(400, {"error": "Invalid protected post"})
                if target.exists() and not meta.get("sealed") and not payload.get("removeLock"):
                    old, _ = parse_front_matter(target.read_text(encoding="utf-8-sig"))
                    if old.get("sealed"):
                        return self.send_json(409, {"error": "Reopen the protected post first"})
                target.write_text(serialize_front_matter(meta, body), encoding="utf-8")
                return self.send_json(200, {"ok": True, "filename": target.name})

            if path == "/api/new-post":
                payload = self.read_json_body()
                title = str(payload.get("title") or "Untitled Note").strip()
                is_paper = bool(payload.get("isPaper", True))
                slug = slugify(title, f"note-{int(time.time())}")
                target = POSTS_DIR / f"{slug}.md"
                if target.exists():
                    target = POSTS_DIR / f"{slug}-{int(time.time()) % 10000}.md"
                meta: dict[str, Any] = {
                    "title": f"[Paper Notes] {title}" if is_paper else title,
                    "date": datetime.date.today().isoformat(),
                    "draft": False,
                    "showOnHomepage": False,
                    "summary": "",
                    "tags": ["Paper Notes"] if is_paper else ["Notes"],
                    "categories": ["Paper Notes"] if is_paper else ["Notes"],
                    "ShowToc": True,
                }
                if is_paper:
                    meta["paper"] = {
                        "title": title,
                        "authors": "",
                        "venue": "",
                        "year": datetime.date.today().year,
                        "arxiv": "",
                        "doi": "",
                        "code": "",
                        "pdf": "",
                    }
                body = (
                    "## 1. Motivation\n\n\n## 2. Method\n\n\n## 3. Takeaways\n\n"
                    if is_paper
                    else "## Notes\n\n"
                )
                POSTS_DIR.mkdir(parents=True, exist_ok=True)
                target.write_text(serialize_front_matter(meta, body), encoding="utf-8")
                return self.send_json(200, {"ok": True, "filename": target.name})

            if path == "/api/new-arxiv":
                payload = self.read_json_body()
                arxiv_id = str(payload.get("arxivId") or "").strip()
                if not arxiv_id:
                    return self.send_json(400, {"error": "Missing arXiv ID"})
                before = {p.name for p in POSTS_DIR.glob("*.md")}
                res = subprocess.run(
                    [sys.executable, str(REPO_DIR / "scripts" / "new-paper.py"), arxiv_id],
                    cwd=str(REPO_DIR),
                    text=True,
                    encoding="utf-8",
                    errors="replace",
                    capture_output=True,
                    timeout=90,
                )
                after = {p.name for p in POSTS_DIR.glob("*.md")}
                created = sorted(after - before)
                fname = created[0] if created else ""
                if not fname:
                    m = re.search(r"content/posts/([^\s]+\.md)", res.stdout)
                    if m:
                        fname = Path(m.group(1)).name
                return self.send_json(
                    200 if res.returncode == 0 else 400,
                    {
                        "ok": res.returncode == 0,
                        "filename": fname,
                        "output": (res.stdout or "") + (res.stderr or ""),
                    },
                )

            if path == "/api/upload-pdf":
                raw_name = (qs.get("filename") or ["paper.pdf"])[0]
                stem = slugify(Path(raw_name).stem, f"paper-{int(time.time())}")
                PAPERS_DIR.mkdir(parents=True, exist_ok=True)
                dest = PAPERS_DIR / f"{stem}.pdf"
                length = int(self.headers.get("Content-Length", "0") or "0")
                data = self.rfile.read(length)
                if not data.startswith(b"%PDF-"):
                    return self.send_json(400, {"error": "Invalid PDF file"})
                dest.write_bytes(data)
                return self.send_json(200, {"ok": True, "pdf": f"/papers/{dest.name}"})

            if path == "/api/upload-image":
                slug = slugify((qs.get("slug") or ["post"])[0], "post")
                ext = re.sub(r"[^a-z0-9]", "", (qs.get("ext") or ["png"])[0].lower()) or "png"
                if ext not in ("png", "jpg", "jpeg", "gif", "webp", "svg"):
                    ext = "png"
                dest_dir = IMAGES_POSTS_DIR / slug
                dest_dir.mkdir(parents=True, exist_ok=True)
                fname = f"fig-{datetime.datetime.now().strftime('%Y%m%d-%H%M%S')}.{ext}"
                dest = dest_dir / fname
                length = int(self.headers.get("Content-Length", "0") or "0")
                data = self.rfile.read(length)
                if not data:
                    return self.send_json(400, {"error": "Empty image"})
                dest.write_bytes(data)
                return self.send_json(
                    200, {"ok": True, "url": f"/images/posts/{slug}/{fname}"}
                )

            if path == "/api/publish":
                res = subprocess.run(
                    [
                        sys.executable,
                        str(REPO_DIR / "scripts" / "publish.py"),
                        "--no-pause",
                    ],
                    cwd=str(REPO_DIR),
                    text=True,
                    encoding="utf-8",
                    errors="replace",
                    capture_output=True,
                    timeout=120,
                )
                return self.send_json(
                    200 if res.returncode == 0 else 500,
                    {
                        "ok": res.returncode == 0,
                        "output": (res.stdout or "") + (res.stderr or ""),
                    },
                )

            self.send_error(404, "Unknown endpoint")
        except Exception as exc:  # noqa: BLE001
            self.send_json(500, {"ok": False, "error": str(exc)})


class ReusableThreadingServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def main() -> int:
    parser = argparse.ArgumentParser(description="Paper Studio local workbench")
    parser.add_argument("--port", type=int, default=4173)
    parser.add_argument("--no-open", action="store_true")
    args = parser.parse_args()

    url = f"http://127.0.0.1:{args.port}/"
    server = ReusableThreadingServer(("127.0.0.1", args.port), StudioHandler)
    print(f"Paper Studio running at {url} (Press Ctrl+C to stop)")

    if not args.no_open:
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down Paper Studio.")
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
