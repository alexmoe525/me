"""Make a small, public list of essays from Aung's Substack RSS feed."""
from datetime import timezone
from email.utils import parsedate_to_datetime
from html.parser import HTMLParser
import json
import re
from textwrap import shorten
from urllib.request import Request, urlopen
from xml.etree import ElementTree

FEED = "https://akmoe.substack.com/feed"


class TextOnly(HTMLParser):
    def __init__(self):
        super().__init__()
        self.words = []

    def handle_data(self, text):
        self.words.append(text)


def summary(description):
    parser = TextOnly()
    parser.feed(description)
    parser.close()
    return shorten(" ".join(parser.words), width=210, placeholder="…")


def extract(xml):
    channel = ElementTree.fromstring(xml).find("channel")
    if channel is None:
        raise ValueError("Expected a Substack RSS channel")
    posts = {}
    for item in channel.findall("item"):
        title = (item.findtext("title") or "").strip()
        link = (item.findtext("link") or "").strip().split("?")[0].split("#")[0]
        if not title or not re.fullmatch(r"https://akmoe\.substack\.com/p/[\w-]+/?", link):
            continue
        try:
            date = parsedate_to_datetime(item.findtext("pubDate") or "")
        except (TypeError, ValueError, OverflowError):
            continue
        if not date.tzinfo:
            date = date.replace(tzinfo=timezone.utc)
        description = summary(item.findtext("description") or "")
        posts[link] = dict(title=title, url=link,
                           date=date.astimezone(timezone.utc).isoformat(),
                           summary=description if description != title else "")
    if not posts and channel.find("item") is not None:
        raise ValueError("Unrecognised post format. Keeping the previous list.")
    return sorted(posts.values(), key=lambda post: post["date"], reverse=True)[:20]


if __name__ == "__main__":
    request = Request(FEED, headers={"User-Agent": "AungKyawMoeWebsite/1.0 (+https://alexmoe525.github.io/me/)",
                                     "Accept": "application/rss+xml, application/xml, text/xml"})
    with urlopen(request, timeout=25) as response:
        posts = extract(response.read(8 * 1024 * 1024))
    print(json.dumps(posts, ensure_ascii=False, indent=2))
