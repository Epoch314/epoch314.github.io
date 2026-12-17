# epoch314.github.io

The Epoch314 publication — *The Telco AI & Cloud review*. Evidence-first writing
on AI and cloud in telecom networks. Signal, not vendor theatre.

The articles grow out of two curated maps maintained by the
[Epoch314](https://github.com/Epoch314) organization:

- [awesome-telco-ai](https://github.com/Epoch314/awesome-telco-ai)
- [awesome-telco-cloud](https://github.com/Epoch314/awesome-telco-cloud)

## Publish an article from GitHub (no local setup)

The site is built by GitHub Actions on every push to `main`, so you can publish
entirely from github.com:

1. Open `src/content/articles/` and click **Add file → Create new file**.
2. Name it `my-article-slug.md` (the slug is the URL: `/articles/my-article-slug/`).
3. Start from [`docs/template-article.md`](docs/template-article.md) — copy its
   frontmatter, or write minimal frontmatter:

   ```yaml
   ---
   title: Your title
   description: One-line standfirst.
   pubDate: 2026-12-20
   tags: [telco-ai]
   ---
   ```

   Everything else (`tags`, `series`, `part`, `draft`, `featured`) is optional;
   see the template for the full vocabulary and the figure block to include
   illustrations.
4. Commit to `main`. GitHub Actions builds the site (~1 min) and publishes it to
   Pages. The RSS feed, sitemap, `llms.txt` and topic/series pages update
   automatically — nothing else to touch.

`draft: true` keeps an article out of the build while you iterate. The build must
pass (title, description, pubDate are required; dates are `YYYY-MM-DD`); a broken
frontmatter fails the Action visibly instead of publishing something wrong.

## Writing conventions

- Primary sources only — papers, specs, datasets, repos, field trials.
- Deployed ≠ piloted ≠ promised: label evidence for what it is.
- Figures are inline SVG panels using the site's classes; see the template.
  They inherit the reader's theme automatically.

## Structure

- `src/content/articles/` — articles (Markdown)
- `src/content/series/` — series definitions
- `src/pages/` — home, articles, series, tags, about, contact, subscribe,
  RSS (`/rss.xml`), `llms.txt` and `llms-full.txt` for LLM discovery
- `src/styles/global.css` — the design system, one file
- `worker/subscribe/` — optional Cloudflare Worker (free plan) that stores
  email-list registrations from `/subscribe` in KV
- `.github/workflows/deploy.yml` — build + deploy to GitHub Pages

## Email list (optional, server-free until you want it)

The `/subscribe` page renders a topic-checkboxed registration form. It is inert
until you deploy the included worker:

```bash
cd worker/subscribe
wrangler login
wrangler kv namespace create SUBS     # put the id in wrangler.toml
wrangler deploy
```

Then set `ENDPOINT` in `src/pages/subscribe.astro` to the worker's
`/subscribe` URL and commit. Addresses live in KV (keyed by a SHA-256 of the
email); export them into Buttondown/Mailchimp/listmonk when you start sending,
or extend the worker to forward directly.

## Develop

```bash
npm install
npm run dev      # local server
npm run build    # static build to dist/
```

## License

Content: CC BY 4.0. Code: MIT.
