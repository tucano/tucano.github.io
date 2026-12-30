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

- Add projects under `content/projects/`, papers under `content/papers/`, and documentation under `content/docs/`.
- **Search** matches titles, tags, descriptions, and page text across published entries in those sections. Hugo generates the search index at `dist/index.json`. Set `searchHidden: true` in a page’s front matter to exclude it from search.
- **Projects** shows all projects on one page. Its filter options come from project `tags` in front matter. The selected tag is shareable, for example `/projects/?tag=art`.

## GitHub Pages

GitHub Pages uses **GitHub Actions** as its publishing source. The workflow builds pull requests targeting `main` and publishes `dist/` on pushes to `main`. You can also run the workflow manually from `main`. [Pages settings](https://github.com/tucano/tucano.github.io/settings/pages)
