#!/usr/bin/env python3
"""
Crawl public assets from a site and mirror them locally.

Default target is https://www.bvonoppell.com/.
This script intentionally skips font files.

Usage:
  python crawl_public_assets.py --out mirrored_site
  python crawl_public_assets.py --base-url https://www.bvonoppell.com/ --out mirrored_site
"""
from __future__ import annotations

import argparse
import csv
import hashlib
import json
import re
from collections import deque
from pathlib import Path
from urllib.parse import urljoin, urlparse, urldefrag

import requests
from bs4 import BeautifulSoup

ASSET_TAGS = {
    "img": ["src", "data-src"],
    "script": ["src"],
    "source": ["src", "srcset"],
    "video": ["src", "poster"],
    "audio": ["src"],
    "link": ["href"],
    "a": ["href"],
}

SKIP_EXTENSIONS = {
    ".woff", ".woff2", ".ttf", ".otf", ".eot",
}

PAGE_EXTENSIONS = {"", ".html", ".htm"}
CSS_URL_RE = re.compile(r"url\((?:[\"']?)(.*?)(?:[\"']?)\)", re.IGNORECASE)


def normalize_url(base_url: str, value: str) -> str | None:
    if not value or value.startswith("data:") or value.startswith("mailto:") or value.startswith("tel:"):
        return None
    if value.startswith("//"):
        value = "https:" + value
    url = urljoin(base_url, value)
    url, _frag = urldefrag(url)
    return url


def safe_relpath_for_url(url: str) -> Path:
    parsed = urlparse(url)
    host = parsed.netloc.replace(":", "_")
    path = parsed.path.lstrip("/") or "index.html"
    rel = Path(host) / path
    if url.endswith("/"):
        rel = Path(host) / path / "index.html"
    if parsed.query:
        qhash = hashlib.sha1(parsed.query.encode("utf-8")).hexdigest()[:10]
        rel = rel.with_name(rel.stem + f"__q_{qhash}" + rel.suffix)
    return rel


def should_skip_asset(url: str) -> bool:
    suffix = Path(urlparse(url).path).suffix.lower()
    return suffix in SKIP_EXTENSIONS


def is_same_host(base_netloc: str, url: str) -> bool:
    return urlparse(url).netloc == base_netloc


def extract_asset_urls(base_url: str, html: str) -> tuple[set[str], set[str]]:
    soup = BeautifulSoup(html, "html.parser")
    asset_urls: set[str] = set()
    page_urls: set[str] = set()

    for tag_name, attrs in ASSET_TAGS.items():
        for tag in soup.find_all(tag_name):
            for attr in attrs:
                value = tag.get(attr)
                if not value:
                    continue
                if attr == "srcset":
                    candidates = [chunk.strip().split()[0] for chunk in value.split(",") if chunk.strip()]
                else:
                    candidates = [value]
                for candidate in candidates:
                    url = normalize_url(base_url, candidate)
                    if not url:
                        continue
                    suffix = Path(urlparse(url).path).suffix.lower()
                    if tag_name == "a" and suffix in PAGE_EXTENSIONS:
                        page_urls.add(url)
                    else:
                        asset_urls.add(url)

    for tag in soup.find_all(style=True):
        for match in CSS_URL_RE.findall(tag["style"]):
            url = normalize_url(base_url, match)
            if url:
                asset_urls.add(url)

    for style in soup.find_all("style"):
        css = style.string or style.get_text(" ", strip=False)
        for match in CSS_URL_RE.findall(css):
            url = normalize_url(base_url, match)
            if url:
                asset_urls.add(url)

    return asset_urls, page_urls


def extract_css_urls(base_url: str, css_text: str) -> set[str]:
    urls = set()
    for match in CSS_URL_RE.findall(css_text):
        url = normalize_url(base_url, match)
        if url:
            urls.add(url)
    return urls


def download(session: requests.Session, url: str, out_dir: Path, timeout: int = 30) -> dict:
    rel = safe_relpath_for_url(url)
    dest = out_dir / rel
    dest.parent.mkdir(parents=True, exist_ok=True)
    result = {
        "url": url,
        "local_path": str(rel),
        "status": None,
        "content_type": None,
        "bytes": None,
        "sha256": None,
        "error": None,
    }
    try:
        resp = session.get(url, timeout=timeout)
        result["status"] = resp.status_code
        result["content_type"] = resp.headers.get("content-type")
        if resp.ok:
            content = resp.content
            dest.write_bytes(content)
            result["bytes"] = len(content)
            result["sha256"] = hashlib.sha256(content).hexdigest()
        else:
            result["error"] = f"HTTP {resp.status_code}"
    except Exception as exc:
        result["error"] = str(exc)
    return result


def crawl(base_url: str, out_dir: Path, max_pages: int = 50) -> None:
    base_url = base_url.rstrip("/") + "/"
    base_netloc = urlparse(base_url).netloc
    session = requests.Session()
    session.headers.update({
        "User-Agent": "Mozilla/5.0 (compatible; public-asset-crawler/1.0)"
    })

    queue = deque([base_url])
    seen_pages: set[str] = set()
    seen_assets: set[str] = set()
    manifest: list[dict] = []

    while queue and len(seen_pages) < max_pages:
        page_url = queue.popleft()
        if page_url in seen_pages:
            continue
        seen_pages.add(page_url)
        page_result = download(session, page_url, out_dir)
        page_result["kind"] = "page"
        manifest.append(page_result)
        if page_result.get("error") or page_result.get("status") != 200:
            continue

        html = (out_dir / page_result["local_path"]).read_text("utf-8", errors="replace")
        asset_urls, page_urls = extract_asset_urls(page_url, html)

        for next_page in sorted(page_urls):
            if is_same_host(base_netloc, next_page) and next_page not in seen_pages:
                queue.append(next_page)

        for asset_url in sorted(asset_urls):
            if asset_url in seen_assets or should_skip_asset(asset_url):
                continue
            seen_assets.add(asset_url)
            asset_result = download(session, asset_url, out_dir)
            asset_result["kind"] = "asset"
            manifest.append(asset_result)

            ct = asset_result.get("content_type") or ""
            if "text/css" in ct and asset_result.get("status") == 200:
                css_text = (out_dir / asset_result["local_path"]).read_text("utf-8", errors="replace")
                for nested_url in sorted(extract_css_urls(asset_url, css_text)):
                    if nested_url in seen_assets or should_skip_asset(nested_url):
                        continue
                    seen_assets.add(nested_url)
                    nested_result = download(session, nested_url, out_dir)
                    nested_result["kind"] = "asset-from-css"
                    manifest.append(nested_result)

    with (out_dir / "manifest.json").open("w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)

    fields = ["kind", "url", "local_path", "status", "content_type", "bytes", "sha256", "error"]
    with (out_dir / "manifest.csv").open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fields)
        writer.writeheader()
        for row in manifest:
            writer.writerow({k: row.get(k) for k in fields})

    print(f"Crawled {len(seen_pages)} page(s) and {len(seen_assets)} asset(s). Output: {out_dir}")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--base-url", default="https://www.bvonoppell.com/")
    parser.add_argument("--out", default="mirrored_site")
    parser.add_argument("--max-pages", type=int, default=50)
    args = parser.parse_args()

    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    crawl(args.base_url, out_dir, max_pages=args.max_pages)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
