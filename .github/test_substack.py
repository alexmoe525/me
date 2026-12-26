"""Run from the repository root with python3 -B .github/test_substack.py."""
import unittest
from substack import extract


def essay(number):
    return {"title": f"Essay {number}",
            "link": f"https://akmoe.substack.com/p/essay-{number}?utm_medium=email",
            "description": "<p>Writing &amp; <b>flying</b>.</p>",
            "pubDate": f"2026-12-0{number} 02:00:00"}


class SubstackTests(unittest.TestCase):
    def test_before_first_post(self):
        self.assertEqual(extract({"status": "ok", "items": []}), [])

    def test_sorted_summaries_and_unique_links(self):
        posts = extract({"status": "ok", "items": [essay(1), essay(3), essay(1), essay(2)]})
        self.assertEqual([post["title"] for post in posts], ["Essay 3", "Essay 2", "Essay 1"])
        self.assertEqual(posts[0]["url"], "https://akmoe.substack.com/p/essay-3")
        self.assertEqual(posts[0]["date"], "2026-12-03T02:00:00+00:00")
        self.assertEqual(posts[0]["summary"], "Writing & flying.")

    def test_reject_unrelated_or_invalid_items(self):
        other = dict(essay(2), link="https://another.substack.com/p/unrelated")
        bad = dict(essay(3), pubDate="unknown")
        posts = extract({"status": "ok", "items": [essay(1), other, bad]})
        self.assertEqual(len(posts), 1)
        self.assertEqual(posts[0]["title"], "Essay 1")

    def test_bad_response_cannot_replace_an_archive(self):
        for feed in [{"status": "error"}, {"status": "ok", "items": [{}]}]:
            with self.assertRaises(ValueError):
                extract(feed)


if __name__ == "__main__":
    unittest.main()
