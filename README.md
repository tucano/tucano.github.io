# Tucano personal website

[tucano.github.io](https://tucano.github.io/)

## Local development

Use Hugo 0.169.0, the version pinned in CI.

```sh
hugo server
```

Build the production site into `dist/` with `hugo`. The output is ignored by Git.

PaperMod is included under `themes/PaperMod` from [upstream commit `2ede2cd`](https://github.com/adityatelange/hugo-PaperMod/tree/2ede2cdb9cdbfffdf2419a40d238bc80dd87c227).

## GitHub Pages

In [Settings → Pages](https://github.com/tucano/tucano.github.io/settings/pages), set **Build and deployment → Source** to **GitHub Actions**. The workflow builds pull requests and publishes `dist/` on pushes to `main`. It can also be run manually from `main`.
