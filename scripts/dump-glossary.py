#!/usr/bin/env python3
import argparse
import concurrent.futures
import datetime
import html.parser
import json
import os
import re
import stat
import tempfile
import time
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import urlparse

BASE = "https://povdb.wiki/en/glossary/"
SITEMAP = "https://povdb.wiki/en/sitemap.xml"
DEFAULT_OUTPUT = Path(__file__).resolve().parent.parent / "resources" / "glossary.json"


class WikiRedirectHandler(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        parsed = urlparse(newurl)
        if parsed.scheme != "https" or parsed.hostname != "povdb.wiki":
            raise ValueError("unexpected redirect: " + newurl)
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def fetch(url):
    opener = urllib.request.build_opener(WikiRedirectHandler())
    for attempt in range(3):
        try:
            request = urllib.request.Request(
                url, headers={"User-Agent": "vh-pov-path-glossary-snapshot/1.0"}
            )
            with opener.open(request, timeout=30) as response:
                return response.read().decode("utf-8")
        except (OSError, UnicodeError):
            if attempt == 2:
                raise
            time.sleep(2 * (attempt + 1))


class Article(html.parser.HTMLParser):
    blocks = {"h1", "h2", "h3", "h4", "p", "li", "tr", "pre", "br"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.active = False
        self.found = False
        self.skip = 0
        self.heading = False
        self.title = []
        self.parts = []

    def handle_starttag(self, tag, attrs):
        if tag == "article":
            self.active = self.found = True
        if not self.active:
            return
        if tag in {"script", "style"}:
            self.skip += 1
        if self.skip:
            return
        if tag == "h1":
            self.heading = True
        if tag in self.blocks:
            self.parts.append("\n")
        elif tag in {"td", "th"}:
            self.parts.append(" | ")

    def handle_endtag(self, tag):
        if not self.active:
            return
        if tag in {"script", "style"} and self.skip:
            self.skip -= 1
            return
        if self.skip:
            return
        if tag == "h1":
            self.heading = False
        if tag in self.blocks:
            self.parts.append("\n")
        if tag == "article":
            self.active = False

    def handle_data(self, data):
        if not self.active or self.skip:
            return
        self.parts.append(data)
        if self.heading:
            self.title.append(data)


def extract(url):
    article = Article()
    article.feed(fetch(url))
    title = re.sub(r"\s+", " ", "".join(article.title)).strip(" ¶")
    lines = [re.sub(r"\s+", " ", line).strip(" ¶") for line in "".join(article.parts).splitlines()]
    text = "\n".join(line for line in lines if line)
    if not article.found or not title or not text:
        raise ValueError("missing article text: " + url)
    return {"id": url[len(BASE):].strip("/"), "title": title, "url": url, "text": text}


def main():
    parser = argparse.ArgumentParser(description="Download the PoVDB English glossary as JSON.")
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    parser.add_argument("--force", action="store_true", help="replace an existing output file")
    args = parser.parse_args()
    if args.output.exists() and not args.force:
        parser.error("output already exists; use --force to replace it")

    sitemap = ET.fromstring(fetch(SITEMAP))
    urls = sorted(
        element.text for element in sitemap.iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")
        if element.text and element.text.startswith(BASE) and element.text != BASE
    )
    if not urls or len(urls) != len(set(urls)):
        raise ValueError("missing or duplicate glossary URLs")
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as executor:
        entries = list(executor.map(extract, urls))
    snapshot = {
        "source": BASE,
        "sitemap": SITEMAP,
        "retrieved_at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "entries": entries,
    }

    temporary = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="w", encoding="utf-8", dir=args.output.parent, prefix=".glossary-", delete=False
        ) as file:
            temporary = Path(file.name)
            json.dump(snapshot, file, ensure_ascii=False, indent=2)
            file.write("\n")
        permissions = stat.S_IMODE(args.output.stat().st_mode) if args.output.exists() else 0o644
        os.chmod(temporary, permissions)
        if args.force:
            os.replace(temporary, args.output)
        else:
            os.link(temporary, args.output)
    finally:
        if temporary is not None:
            temporary.unlink(missing_ok=True)
    print(f"Saved {len(entries)} glossary entries to {args.output}")


if __name__ == "__main__":
    main()
