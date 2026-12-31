# Tucano personal website

Hugo source for [tucano.github.io](https://tucano.github.io/), a portfolio of projects, papers, and documentation.

## Local development

Use Hugo 0.169.0, the version pinned in CI. Start a local preview with `hugo server` and open [localhost:1313](http://localhost:1313/).

Run the same production build as CI with warnings treated as errors.

```sh
hugo --panicOnWarning --printI18nWarnings --printPathWarnings
```

Hugo writes the generated site to `dist/`, which Git ignores.

PaperMod is included under `themes/PaperMod` from [upstream commit `2ede2cd`](https://github.com/adityatelange/hugo-PaperMod/tree/2ede2cdb9cdbfffdf2419a40d238bc80dd87c227).

Keep site customizations in the top-level `layouts/` and `assets/` directories. The Projects section uses `layouts/projects/section.html` for cards and `layouts/_partials/project-filters.html` for the tag selector. When updating PaperMod, check the section template against the new upstream `layouts/list.html` for relevant changes.

## Content, search, and filters

- Add projects under `content/projects/` and documentation under `content/docs/`.
- **Search** matches titles, tags, descriptions, and page text across published regular pages. Hugo generates the search index at `dist/index.json`. Set `searchHidden: true` in a page’s front matter to exclude it from search.
- **Projects** shows all projects on one page. Its filter options come from project `tags` in front matter. The selected tag is shareable, for example `/projects/?tag=art`.

## Publications

Hugo renders the publication cards directly in `/papers/`. Production builds fetch public works for the ORCID iD in `content/papers/_index.md` and use the first summary in each ORCID group. Hugo caches the response for 24 hours. Run `hugo --ignoreCache` to refresh it immediately.

Local previews and builds with an unavailable or empty ORCID response use `data/orcid/<id>.json`. Each publication has a search result linking to its card on `/papers/`. Search by title, journal, year, author, URL, topic, DOI, PMID, PMCID or the tag `ORCID`. Cards do not create individual RSS entries.

Production also queries [Europe PMC](https://europepmc.org/RestfulWebService) by DOI
in batches of 20 for authors, issue, volume, pages and first publication date.
The ORCID date stays on the card. The expanded author list links to the Europe PMC
record and its separate first publication date. A missing match uses the previous
citation for the same DOI if available. A new unmatched work exports only known fields.

Filter by year, journal and topic, e.g. `/papers/?year=2007&topic=alternative-splicing`.
The site generates individual BibTeX files and `/papers/publications.bib`.
For a new topic, add the lowercased DOI to `data/paper_topics.yaml`. The optional
`project` path creates a two-way thematic link using the first topic as its label.
These editorial links do not indicate that a project was used in the paper.

The local `layouts/index.json` extends PaperMod's search index. Review it against the upstream template when updating PaperMod. Both the index and the Papers page use `layouts/_partials/publications.html` for publication data and anchor IDs.

The Pages workflow refreshes the site daily at 05:17 UTC, on pushes to `main`, and on manual runs from `main`. Only a successful build with fresh ORCID data can update the snapshot. The sync job commits changes to `main` using the GitHub Actions token, so branch rules must allow that push. Pull requests never write to the repository.

Pull the latest changes to get the snapshot locally. To refresh it immediately on your machine, run `./scripts/update-orcid.sh` with Hugo and jq installed. The script bypasses the cache and leaves the existing file intact if the export is missing, invalid or empty.

## GitHub Pages

GitHub Pages uses **GitHub Actions** as its publishing source. The workflow builds pull requests targeting `main` and publishes `dist/` on pushes to `main`. You can also run the workflow manually from `main`. [Pages settings](https://github.com/tucano/tucano.github.io/settings/pages)

## Privacy and media

Set `params.privacyEmail` in `config.yml` to a **public** address for privacy requests.
The build fails if the privacy contact address is empty.
The site stores the visitor's theme choice locally. The PaperMod footer override
omits menu position storage. Review it and the JSON-LD override when upgrading PaperMod.

For project videos use a local cover image in the page bundle and a link in front matter:

```yaml
cover:
  image: cover.png
  relative: true
video:
  title: Project demo
  url: https://vimeo.com/123456
```

Hugo generates responsive WebP previews. The browser only contacts the video host
after following the link. Keep project bodies in plain Markdown with absolute links.

## Machine-readable portfolio

The [GetHugoThemes llms-txt module](https://github.com/gethugothemes/hugo-modules/tree/e96bf861b271/llms-txt)
is pinned in go.mod and included under `_vendor`. Normal builds require no module
download. If regenerating the vendor directory, retain the upstream MIT license.

- `/llms.txt` indexes Markdown pages. Search and privacy are HTML-only.
- `/llms-full.txt` combines docs, projects, video links and ORCID publications.
- `/index.md` and section indexes link to the individual Markdown exports.
- `/api/knowledge.json` combines `/api/profile.json`, `/api/projects.json` and
  `/api/publications.json`. The latter uses the same ORCID records and IDs as Papers.
- `searchHidden` controls the search index only. All published projects and docs
  are public, including in the full export. Never put private data in front matter.

Local templates override the default Markdown and full export to include attribution
and dynamic publications. The copy button uses the browser Clipboard API on HTTPS
or localhost. The Markdown link works without JavaScript.

Use Hugo Extended 0.169.0 for parity with CI. Test in an empty output directory
to avoid files from previous builds or a running preview:

```sh
out=$(mktemp -d)
hugo --destination "$out" --panicOnWarning --printI18nWarnings --printPathWarnings
python3 scripts/check-site.py "$out"
```
