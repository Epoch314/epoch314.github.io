# epoch314.github.io

The Epoch314 publication — *The Telco AI & Cloud review*. Evidence-first writing
on AI and cloud in telecom networks. Signal, not vendor theatre.

The articles grow out of two curated maps maintained by the
[Epoch314](https://github.com/Epoch314) organization:

- [awesome-telco-ai](https://github.com/Epoch314/awesome-telco-ai)
- [awesome-telco-cloud](https://github.com/Epoch314/awesome-telco-cloud)

## Structure

- `src/content/articles/` — articles (Markdown, Astro content collection)
- `src/content/series/` — series definitions
- `src/pages/` — home, article, series, tag and about pages, RSS
- `src/styles/global.css` — the whole design system, one file
- `.github/workflows/deploy.yml` — build and deploy to GitHub Pages

## Writing

Add a Markdown file to `src/content/articles/` with frontmatter:

```yaml
---
title: ...
description: ...        # used as standfirst, RSS and meta description
pubDate: 2026-12-20
tags: [ran, agents]     # topic pages are generated from these
series: telco-ai-map    # optional; slug of a series file
part: 4                 # optional; ordering inside the series
draft: true             # optional; excludes from build while writing
---
```

## Develop

```bash
npm install
npm run dev      # local server
npm run build    # static build to dist/
```

## License

Content: CC BY 4.0. Code: MIT.
