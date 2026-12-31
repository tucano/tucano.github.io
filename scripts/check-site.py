"""Smoke tests for the rendered production site, using only the standard library."""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit

root = Path(sys.argv[1])
origin = "https://tucano.github.io/"


class Resources(HTMLParser):
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        assert tag != "iframe", f"Embedded frame in {page}"
        urls = [attrs.get("src"), attrs.get("poster")]
        if tag == "link":
            urls.append(attrs.get("href"))
        for candidate in attrs.get("srcset", "").split(","):
            if candidate.strip():
                urls.append(candidate.split()[0])
        for url in filter(None, urls):
            parsed = urlsplit(urljoin(origin + page.relative_to(root).as_posix(), url))
            assert parsed.netloc == urlsplit(origin).netloc, (page, url)
            path = root / parsed.path.lstrip("/")
            assert path.exists(), (page, path)


for page in root.rglob("*.html"):
    html = page.read_text()
    Resources().feed(html)
    if "<main" in html:
        assert 'href=/privacy/' in html or 'href="/privacy/"' in html, page
        assert "document.cookie" not in html and "menu-scroll-position" not in html
        if page.name != "404.html":
            schema = re.search(r'<script type="?application/ld\+json"?>(.*?)</script>', html, re.S)
            assert schema and json.loads(schema[1])["@graph"], page

index = (root / "llms.txt").read_text()
full = (root / "llms-full.txt").read_text()
assert "{{<" not in full and "asciiart" not in full
for link in re.findall(r'\]\((https://[^)]+)\)', index):
    assert (root / urlsplit(link).path.lstrip("/")).is_file(), link
data = json.loads((root / "api/knowledge.json").read_text())
for key in ("profile", "projects", "publications"):
    assert data[key] and data[key] == json.loads((root / f"api/{key}.json").read_text())
assert data["profile"]["bio"] in full
for project in data["projects"]:
    assert project["markdown"] in index and project["url"] in full
    if "video" in project:
        assert project["video"]["url"] in full
papers = (root / "papers/index.md").read_text()
collection = (root / "papers/publications.bib").read_text()
search = {entry["permalink"]: entry for entry in json.loads((root / "index.json").read_text())}
projects = {project["url"]: project for project in data["projects"]}
for paper in data["publications"]:
    assert paper["permalink"] in papers and paper["permalink"] in full
    bib = (root / urlsplit(paper["bibtex"]).path.lstrip("/")).read_text()
    assert bib in collection and collection.count("{" + paper["id"] + ",") == 1
    entry = search["/papers/#" + paper["id"]]
    if doi := paper.get("doi"):
        assert doi in entry["content"] and f"https://doi.org/{doi}" in papers
        assert "doi = {" in bib
    if citation := paper.get("citation"):
        assert "author = {" in bib and citation["authors"][-1] in entry["content"]
    if related := paper.get("relatedProject"):
        project = projects[related["url"]]
        assert any(p["url"] == paper["permalink"] for p in project["relatedPapers"])
        assert related["url"] in papers
print(f"Verified {len(data['projects'])} projects and {len(data['publications'])} publications.")
