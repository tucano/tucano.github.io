# Tucano

[Davide Rambaldi’s portfolio](https://tucano.github.io/) of projects, publications and documentation. Built with Hugo and PaperMod, hosted on GitHub Pages.

## Local development

Run `hugo server` with **Hugo Extended 0.169.0** and open [localhost:1313](http://localhost:1313/). PaperMod and the llms-txt module are included in the repository.

Validate a clean production build with Python 3:

```sh
out=$(mktemp -d)
hugo --destination "$out" --panicOnWarning --printI18nWarnings --printPathWarnings
python3 scripts/check-site.py "$out"
```

## Content

- Add projects in `content/projects/<slug>/index.md` and docs in `content/docs/`. Project tags drive the filters.
- Customize PaperMod in `layouts/` and `assets/`.
- Manage publication topics and related projects by lowercase DOI in [data/paper_topics.yaml](data/paper_topics.yaml).

## Publications

Production builds fetch works from ORCID and citation details from Europe PMC. Previews and offline builds use the snapshot in `data/orcid/`. Refresh it with `./scripts/update-orcid.sh` (requires `jq`).

[Papers](https://tucano.github.io/papers/) supports filtering by year, journal and topic. Download individual BibTeX entries or the [full bibliography](https://tucano.github.io/papers/publications.bib).

## Privacy and media

Set the required public contact in `params.privacyEmail` in [config.yml](config.yml). Use a local cover and an external video link in project front matter so the browser contacts the video host only on click.

```yaml
cover:
  image: cover.png
  relative: true
video:
  title: Project demo
  url: https://vimeo.com/123456
```

## Exports

Hugo generates Markdown pages, `/llms.txt`, `/llms-full.txt` and `/api/knowledge.json` (profile, projects and publications). Setting `searchHidden: true` only excludes a page from site search. Published content remains public.

## Deployment

[GitHub Actions](.github/workflows/pages.yml) checks pull requests and publishes `dist/` on pushes to `main`, manual runs from `main` and daily at 05:17 UTC. The workflow commits updated ORCID snapshots to `main`.
