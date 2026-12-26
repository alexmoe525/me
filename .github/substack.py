"""Turn the public Substack feed into a short list, without republishing posts."""
from datetime import datetime, timezone
from html.parser import HTMLParser
import json
import re
from textwrap import shorten
from urllib.parse import urlencode
from urllib.request import urlopen

FEED = "https://akmoe.substack.com/feed"
READER = "https://api.rss2json.com/v1/api.json?" + urlencode({"rss_url": FEED})


class PlainText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []

    def handle_starttag(self, tag, attrs):
        if tag in ("p", "br", "li", "div", "blockquote", "h1", "h2", "h3"):
            self.parts.append(" ")

    def handle_data(self, text):
        self.parts.append(text)


def plain(html):
    parser = PlainText()
    parser.feed(html or "")
    parser.close()
    return " ".join("".join(parser.parts).split())


def extract(feed):
    if feed.get("status") != "ok" or not isinstance(feed.get("items"), list):
        raise ValueError("RSS reader did not return a feed. Keeping the previous list.")
    posts = {}
    for item in feed["items"]:
        title = plain(item.get("title"))
        link = (item.get("link") or "").strip().split("?")[0].split("#")[0].rstrip("/")
        if not title or not re.fullmatch(r"https://akmoe\.substack\.com/p/[\w-]+", link):
            continue
        try:
            date = datetime.fromisoformat(item.get("pubDate") or "")
        except (TypeError, ValueError):
            continue
        if not date.tzinfo:
            date = date.replace(tzinfo=timezone.utc)
        description = shorten(plain(item.get("description")), width=210, placeholder="…")
        posts[link] = dict(title=title, url=link,
                           date=date.astimezone(timezone.utc).isoformat(),
                           summary=description if description != title else "")
    if not posts and feed["items"]:
        raise ValueError("Unrecognised post format. Keeping the previous list.")
    return sorted(posts.values(), key=lambda post: post["date"], reverse=True)


if __name__ == "__main__":
    with urlopen(READER, timeout=30) as response:
        posts = extract(json.loads(response.read(8 * 1024 * 1024)))
    print(json.dumps(posts, ensure_ascii=False, indent=2))
