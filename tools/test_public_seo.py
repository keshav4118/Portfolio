import datetime as dt
import io
import os
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from unittest.mock import patch

import public_seo as seo


def sample():
    data = {
        "/robots.txt": (200, [], f"User-agent: *\nAllow: /\nSitemap: {seo.ROOT}/sitemap.xml"),
        "/sitemap.xml": (200, [], '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
                         + "".join(f"<url><loc>{seo.ROOT}{p}</loc></url>" for p in seo.PATHS)
                         + "</urlset>"),
    }
    for p in seo.PATHS:
        body = (f"<title>{p}</title><meta name='description' content='About {p}'>"
                f"<link rel='canonical' href='{seo.ROOT}{p}'><h1>Title</h1>")
        if p == "/":
            body += "".join(f'<a href="{link}">Go</a>' for link in seo.PATHS)
        data[p] = (200, [], body)
    return data


class PublicSeoTest(unittest.TestCase):
    def setUp(self):
        self.data = sample()
        self.path = "/services/python-development"

    def append(self, path, text):
        status, headers, old = self.data[path]
        self.data[path] = (status, headers, old + text)

    def test_clean_report(self):
        summary, issues = seo.report(self.data)
        self.assertEqual(len(set(seo.PATHS)), 14)
        self.assertEqual(issues, [])
        self.assertIn("14/14", summary)
        self.assertNotIn("Previous seven", summary)

    def test_noindex_header_or_html(self):
        self.append(self.path, "<meta name='GoogleBot' content='follow, NOINDEX'>")
        self.data["/faq"][1].append("googlebot: none")
        self.data["/engineering"][1].append("bingbot: noindex")
        _, pages = seo.audit(self.data)
        self.assertIn("noindex directive", pages[self.path])
        self.assertIn("noindex directive", pages["/faq"])
        self.assertFalse(pages["/engineering"])

    def test_robots_specific_and_longer_allow(self):
        self.append("/robots.txt", "\nUser-agent: Googlebot\nDisallow: /services/*"
                    "\nAllow: /services/python-development$")
        _, pages = seo.audit(self.data)
        self.assertFalse(pages[self.path])
        self.assertIn("blocked in robots.txt", pages["/services/ecommerce"])

    def test_sitemap_drift_does_not_change_targets(self):
        xml = self.data["/sitemap.xml"][2].replace(seo.ROOT + self.path, "https://example.org/")
        self.data["/sitemap.xml"] = 200, [], xml
        site, pages = seo.audit(self.data)
        self.assertIn("missing from sitemap", pages[self.path])
        self.assertTrue(site)
        with self.assertRaises(ValueError):
            seo.fetch("//example.org/")

    def test_bad_site_files(self):
        self.data["/robots.txt"] = 503, [], ""
        self.data["/sitemap.xml"] = 200, [], "<broken"
        self.assertEqual(len(seo.audit(self.data)[0]), 2)

    def test_wrong_canonical_and_bad_metadata(self):
        self.append(self.path, "<link rel='canonical' href='https://example.org/'>"
                    "<title>Second</title><h1>Second</h1>")
        self.assertEqual(len(seo.audit(self.data)[1][self.path]), 3)

    def test_failed_run_still_produces_summary(self):
        self.data[self.path] = 503, [], ""
        with tempfile.TemporaryDirectory() as folder:
            out = Path(folder) / "summary.md"
            with patch.object(seo, "check_url", self.data.__getitem__), \
                    patch("sys.argv", ["monitor"]), redirect_stdout(io.StringIO()), \
                    patch.dict(os.environ, {"GITHUB_STEP_SUMMARY": str(out)}):
                self.assertEqual(seo.main(), 1)
            self.assertIn("GET 503", out.read_text())

    def test_one_retry_for_temporary_errors_but_not_for_rate_limits(self):
        with patch.object(seo.time, "sleep"), patch.object(seo, "fetch", side_effect=[
            (503, [], ""), (200, [], ""), (429, [], "")
        ]) as fetch:
            self.assertEqual(seo.check_url(self.path)[0], 200)
            self.assertEqual(seo.check_url(self.path)[0], 429)
            self.assertEqual(fetch.call_count, 3)

    def test_weekly_history_distinguishes_absence(self):
        summary, _ = seo.report(self.data, True, "2026-12-19\t123\tfailure\n2026-12-18\t456\tsuccess",
                                dt.date(2026, 12, 20))
        self.assertIn("[failure]", summary)
        self.assertIn("[success]", summary)
        self.assertEqual(summary.count("No completed run found"), 5)
