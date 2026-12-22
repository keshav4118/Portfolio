"""Public crawl checks for Build With Keshav. No Google account or indexing API."""
from __future__ import annotations

import argparse
import datetime as dt
import fnmatch
import os
import re
import time
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from http.client import HTTPException
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urljoin, urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener
from xml.etree import ElementTree

ROOT = "https://buildwithkeshav.com"
# Deliberately independent of sitemap.xml: a removed URL still needs a check.
PATHS = (
    "/services/python-development", "/services/web-development",
    "/services/ecommerce", "/services/business-software", "/services/qa-automation",
    "/", "/services", "/engineering", "/faq", "/work/himandi",
    "/work/qa-automation", "/work/ai-development", "/work/auditready-hrms",
    "/work/devsecops",
    "/examples", "/examples/websites", "/agencies", "/guides", "/guides/inventory", "/guides/duplicate-payments",
    "/guides/when-to-use-a-crm", "/guides/excel-automation", "/guides/online-booking", "/guides/ai-or-automation",
)
LIMIT = 4_000_000


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def fetch(path):
    """Only GET known public URLs; never fetch a destination supplied by HTML/XML."""
    if path not in (*PATHS, "/robots.txt", "/sitemap.xml"):
        raise ValueError("unrecognized target")
    req = Request(ROOT + path, headers={"User-Agent": "BuildWithKeshav-PublicCheck/1.0"})
    try:
        with build_opener(NoRedirect).open(req, timeout=15) as response:
            data = response.read(LIMIT + 1)
            if len(data) > LIMIT:
                return "oversize", [], ""
            return response.status, response.headers.get_all("X-Robots-Tag", []), data.decode("utf-8-sig")
    except HTTPError as error:
        error.close()
        return error.code, [], ""
    except (HTTPException, OSError, UnicodeError, ValueError):
        return "unavailable", [], ""


def check_url(path):
    result = fetch(path)
    if result[0] in ("unavailable", 502, 503, 504):
        time.sleep(2)
        return fetch(path)
    return result


class Page(HTMLParser):
    def __init__(self, body):
        super().__init__()
        self.titles = []
        self.descriptions = []
        self.h1 = 0
        self.canonical = []
        self.directives = []
        self.links = set()
        self.in_title = False
        self.feed(body)
        self.close()

    def handle_starttag(self, tag, attrs):
        a = {key: value or "" for key, value in attrs}
        name = a.get("name", "").lower()
        if tag == "title":
            self.in_title = True
            self.titles.append("")
        elif tag == "meta" and name == "description":
            self.descriptions.append(a.get("content", "").strip())
        elif tag == "meta" and name in {"robots", "googlebot"}:
            self.directives.append(a.get("content", ""))
        elif tag == "h1":
            self.h1 += 1
        elif tag == "link" and "canonical" in a.get("rel", "").lower().split():
            self.canonical.append(a.get("href", ""))
        elif tag == "a" and a.get("href"):
            self.links.add(a["href"])

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.titles[-1] += data


def noindex(value):
    return bool(re.search(r"(?:^|[,\s])(?:noindex|none)(?=$|[,\s])", value, re.I))


def header_blocks(value):
    agent, colon, rest = value.partition(":")
    if colon and re.fullmatch(r"[\w*-]+", agent.strip()):
        return agent.strip().lower() in ("googlebot", "*") and noindex(rest)
    return noindex(value)


def robots_rules(text):
    """Collect Googlebot groups, falling back to wildcard groups for these ASCII paths."""
    groups = defaultdict(list)
    agents = []
    has_rules = False
    maps = set()
    for line in text.splitlines():
        key, sep, value = line.split("#", 1)[0].partition(":")
        key, value = key.strip().lower(), value.strip()
        if not sep:
            continue
        if key == "sitemap":
            maps.add(value)
        if key == "user-agent":
            if has_rules:
                agents = []
                has_rules = False
            agents.append(value.lower())
        elif key in ("allow", "disallow"):
            has_rules = True
            for agent in agents:
                groups[agent].append((value, key == "allow"))
    return groups.get("googlebot", groups.get("*", [])), maps


def blocked(path, rules):
    matches = []
    for pattern, allow in rules:
        if not pattern:
            continue
        # Only * and a terminal $ are special in the paths we check.
        expr = pattern.removesuffix("$").replace("[", "[[]").replace("?", "[?]")
        if fnmatch.fnmatchcase(path, expr if pattern.endswith("$") else expr + "*"):
            matches.append((len(pattern), allow))
    return not max(matches, default=(0, True))[1]


def audit(responses):
    site = []
    issues = {path: [] for path in PATHS}
    status, _, robots = responses["/robots.txt"]
    rules, maps = robots_rules(robots)
    if status != 200:
        site.append(f"robots.txt: {status}; rules unverified")
    elif ROOT + "/sitemap.xml" not in maps:
        site.append("robots.txt does not list the expected sitemap")

    status, _, xml = responses["/sitemap.xml"]
    if status != 200:
        site.append(f"sitemap.xml: {status}; membership unverified")
    else:
        try:
            root = ElementTree.fromstring(xml)
            urls = [e.text for e in root.findall("{*}url/{*}loc")]
            if not urls or not all(urls):
                raise ValueError
        except (ElementTree.ParseError, ValueError):
            site.append("Unreadable or empty sitemap; membership unverified")
        else:
            if len(urls) != len(set(urls)):
                site.append("Duplicate entries in sitemap")
            known = {ROOT + p for p in PATHS} | {ROOT}
            if set(urls) - known:
                site.append("Sitemap has unmonitored URLs; review the watch list")
            for path in PATHS:
                if ROOT + path not in urls and not (path == "/" and ROOT in urls):
                    issues[path].append("missing from sitemap")

    incoming = defaultdict(set)
    fields = defaultdict(list)
    for path in PATHS:
        status, headers, body = responses[path]
        add = issues[path].append
        if blocked(path, rules):
            add("blocked in robots.txt")
        if status != 200:
            add(f"GET {status}")
            continue
        page = Page(body)
        if any(map(header_blocks, headers)) or any(map(noindex, page.directives)):
            add("noindex directive")
        allowed = {ROOT, ROOT + "/"} if path == "/" else {ROOT + path}
        if len(page.canonical) != 1 or page.canonical[0] not in allowed:
            add("missing, conflicting or incorrect canonical")
        if page.h1 != 1:
            add(f"{page.h1} H1 headings")
        for label, values in (("title", page.titles), ("description", page.descriptions)):
            if len(values) != 1 or not values[0].strip():
                add(f"missing or multiple {label} tags")
            else:
                fields[label, values[0].strip().lower()].append(path)
        for href in page.links:
            try:
                link = urlsplit(urljoin(ROOT + path, href))
            except ValueError:
                continue
            if link.scheme == "https" and link.netloc == "buildwithkeshav.com" and link.path in PATHS:
                incoming[path].add(link.path)
    for (label, _), paths in fields.items():
        if len(paths) > 1:
            for path in paths:
                issues[path].append(f"duplicate {label}")
    if all(responses[p][0] == 200 for p in PATHS):
        seen, todo = {"/"}, ["/"]
        while todo:
            new = incoming[todo.pop()] - seen
            todo.extend(new)
            seen.update(new)
        for path in set(PATHS) - seen:
            issues[path].append("no HTML path from homepage within watched pages")
    return site, issues


def weekly_history(rows, today):
    """Prior seven UTC dates; do not mistake a missing run for a successful check."""
    by_day = {}
    for row in rows.splitlines():
        date, run_id, result = row.split()
        if run_id.isdecimal() and result in {"success", "failure", "cancelled", "timed_out", "skipped", "other"}:
            by_day.setdefault(date, (run_id, result))
    lines = ["### Previous seven scheduled runs by date (UTC)", "",
             "Date | Workflow result", "---|---"]
    for offset in range(1, 8):
        day = (today - dt.timedelta(days=offset)).isoformat()
        run_id, result = by_day.get(day, (None, None))
        link = (f"[{result}](https://github.com/keshav4118/Portfolio/actions/runs/{run_id})"
                if result else "No completed run found")
        lines.append(f"{day} | {link}")
    return lines


def report(responses, weekly=False, history="", today=None):
    today = today or dt.datetime.now(dt.timezone.utc).date()
    site, issues = audit(responses)
    bad = [path for path in PATHS if issues[path]]
    heading = "Weekly SEO report" if weekly else "Daily SEO check"
    lines = [f"# {heading} · {today} UTC", "",
             f"**{len(PATHS)-len(bad)}/{len(PATHS)} pages passed** · {len(site)} site-wide issues.",
             "", "Public checks only. A pass does not mean Google has indexed the page.",
             "", "[Sitemap](https://buildwithkeshav.com/sitemap.xml) · "
             "[Robots rules](https://buildwithkeshav.com/robots.txt)", ""]
    lines += [f"- {message}" for message in site]
    lines += ["", "Page | HTTP | Findings", "---|---|---"]
    for path in PATHS:
        lines.append(f"[{path}]({ROOT}{path}) | {responses[path][0]} | "
                     + ("; ".join(issues[path]) or "Pass"))
    if weekly:
        lines += [""] + weekly_history(history, today)
        lines += ["", "### Priorities", ""]
        if bad or site:
            lines.append("Check access errors, noindex and canonical changes first. "
                         "Then address sitemap, link and metadata issues. Rerun after corrections.")
        else:
            lines.append("No technical blockers detected. Review the service pages in "
                         "Search Console for actual indexing and search performance.")
        lines += ["", "A failed workflow can also mean a network or runner error. "
                  "Open the linked run to see the reason. No clicks, queries or rankings are collected."]
    return "\n".join(lines) + "\n", site + [f"{p}: " + "; ".join(issues[p]) for p in bad]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--weekly", action="store_true")
    args = parser.parse_args()
    paths = ("/robots.txt", "/sitemap.xml", *PATHS)
    with ThreadPoolExecutor(max_workers=3) as pool:
        results = dict(zip(paths, pool.map(check_url, paths)))
    summary, problems = report(results, args.weekly, os.getenv("SEO_HISTORY", ""))
    print(summary)
    if "GITHUB_STEP_SUMMARY" in os.environ:
        with Path(os.environ["GITHUB_STEP_SUMMARY"]).open("a", encoding="utf-8") as out:
            out.write(summary)
    for problem in problems:
        print(f"::error title=Public SEO check::{problem}")
    return int(bool(problems))


if __name__ == "__main__":
    raise SystemExit(main())
