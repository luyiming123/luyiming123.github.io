#!/usr/bin/env python3
"""Create a paper reading note + download PDF from an arXiv ID or URL."""

from __future__ import annotations

import datetime
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

REPO_DIR = Path(__file__).resolve().parent.parent
POSTS_DIR = REPO_DIR / "content" / "posts"
PAPERS_DIR = REPO_DIR / "static" / "papers"
ATOM_NS = {"atom": "http://www.w3.org/2005/Atom"}


def normalize_arxiv_id(raw: str) -> str:
    s = raw.strip()
    s = re.sub(r"^https?://arxiv\.org/(abs|pdf)/", "", s)
    s = re.sub(r"\.pdf$", "", s)
    return s.strip()


def slugify(title: str, fallback: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")
    slug = re.sub(r"-{2,}", "-", slug)
    return slug[:64].strip("-") or fallback.replace(".", "-")


def fetch_arxiv_metadata(arxiv_id: str) -> dict[str, str]:
    api_url = f"https://export.arxiv.org/api/query?id_list={arxiv_id}"
    req = urllib.request.Request(
        api_url, headers={"User-Agent": "luyiming123-blog-new-paper/1.0"}
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        xml_bytes = resp.read()

    root = ET.fromstring(xml_bytes)
    entry = root.find("atom:entry", ATOM_NS)
    if entry is None:
        raise ValueError(f"No arXiv entry found for {arxiv_id}")

    title_el = entry.find("atom:title", ATOM_NS)
    title = re.sub(r"\s+", " ", (title_el.text or "").strip()) if title_el is not None else arxiv_id
    if not title or title.lower() == "error":
        raise ValueError(f"Invalid arXiv ID: {arxiv_id}")

    authors = []
    for author_el in entry.findall("atom:author/atom:name", ATOM_NS):
        if author_el.text:
            authors.append(author_el.text.strip())

    published_el = entry.find("atom:published", ATOM_NS)
    year = (
        published_el.text[:4]
        if published_el is not None and published_el.text
        else str(datetime.date.today().year)
    )

    summary_el = entry.find("atom:summary", ATOM_NS)
    summary = (
        re.sub(r"\s+", " ", (summary_el.text or "").strip())
        if summary_el is not None
        else ""
    )

    return {
        "id": arxiv_id,
        "title": title,
        "authors": ", ".join(authors),
        "year": year,
        "summary": summary,
    }


def download_pdf(arxiv_id: str, dest: Path) -> None:
    pdf_url = f"https://arxiv.org/pdf/{arxiv_id}.pdf"
    req = urllib.request.Request(
        pdf_url, headers={"User-Agent": "luyiming123-blog-new-paper/1.0"}
    )
    with urllib.request.urlopen(req, timeout=45) as resp:
        data = resp.read()
    if not data.startswith(b"%PDF-"):
        raise ValueError(f"Downloaded content from {pdf_url} is not a valid PDF.")
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(data)


def yaml_escape(s: str) -> str:
    return s.replace("\\", "\\\\").replace('"', '\\"')


def main() -> int:
    args = sys.argv[1:]
    dry_run = "--dry-run" in args
    pos_args = [a for a in args if not a.startswith("--")]

    raw_id = pos_args[0] if pos_args else input("Enter arXiv ID or URL (e.g. 1706.03762): ")
    arxiv_id = normalize_arxiv_id(raw_id)
    if not arxiv_id:
        print("[ERROR] Empty arXiv ID.")
        return 1

    print(f"[1/3] Fetching metadata for arXiv:{arxiv_id}...")
    meta = fetch_arxiv_metadata(arxiv_id)
    slug = slugify(meta["title"], arxiv_id)

    print(f"      Title:   {meta['title']}")
    print(f"      Authors: {meta['authors']}")
    print(f"      Year:    {meta['year']}")
    print(f"      Slug:    {slug}")

    if dry_run:
        print("[DRY-RUN] Skipped downloading PDF and writing Markdown.")
        return 0

    pdf_path = PAPERS_DIR / f"{slug}.pdf"
    if pdf_path.exists():
        print(f"[2/3] PDF already exists: static/papers/{pdf_path.name}")
    else:
        print(f"[2/3] Downloading PDF -> static/papers/{pdf_path.name}...")
        download_pdf(arxiv_id, pdf_path)

    POSTS_DIR.mkdir(parents=True, exist_ok=True)
    md_path = POSTS_DIR / f"{slug}.md"
    if md_path.exists():
        print(f"[SKIP] Post already exists: content/posts/{md_path.name}")
        return 0

    today = datetime.date.today().isoformat()
    short_summary = (meta["summary"][:150] + "...") if len(meta["summary"]) > 150 else meta["summary"]
    content = (
        "---\n"
        f'title: "[Paper Notes] {yaml_escape(meta["title"])}"\n'
        f"date: {today}\n"
        "draft: true\n"
        "showOnHomepage: false\n"
        f'summary: "{yaml_escape(short_summary)}"\n'
        'tags: ["Paper Notes"]\n'
        'categories: ["Paper Notes"]\n'
        "ShowToc: true\n"
        "paper:\n"
        f'  title: "{yaml_escape(meta["title"])}"\n'
        f'  authors: "{yaml_escape(meta["authors"])}"\n'
        '  venue: "arXiv"\n'
        f'  year: {meta["year"]}\n'
        f'  arxiv: "https://arxiv.org/abs/{arxiv_id}"\n'
        f'  pdf: "/papers/{slug}.pdf"\n'
        "---\n\n"
        "## 1. Motivation & Problem\n\n"
        "- What problem does this paper address? [p.1](#p1)\n\n"
        "## 2. Core Method\n\n"
        "- Key architecture / formulation. [p.2](#p2)\n\n"
        "## 3. Experiments & Results\n\n"
        "- Main empirical takeaways.\n\n"
        "## 4. Personal Takeaways\n\n"
        "- Strengths, limitations, and open questions.\n"
    )
    md_path.write_text(content, encoding="utf-8")
    print(f"[3/3] Created draft note: content/posts/{md_path.name}")
    print('      Change "draft: true" to "draft: false" when ready, then run publish.cmd.')
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
