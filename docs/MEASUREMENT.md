# Measurement — Epoch314 blog

Principle: aggregate, privacy-respecting, disclosed. No behavioural tracking, no fingerprinting, no ad pixels.

## Ready in code (needs Epoch accounts/tokens)
1. Google Search Console: create property for https://epoch314.github.io/ , choose HTML tag verification, paste token into `GOOGLE_SITE_VERIFICATION` in `src/layouts/Base.astro`, commit, click Verify, submit `https://epoch314.github.io/sitemap-index.xml`.
2. Analytics (choose one): Cloudflare Web Analytics (free, aggregate) or Plausible. Create site, paste token/domain into `ANALYTICS` config in Base.astro, commit. Until then no analytics script is emitted.
3. Weekly check (15 min): Search Console impressions/queries, top articles, referrers to Awesome Telco AI, repo stars/forks, subscribers. Log in docs/CADENCE.md dashboard table.

## Not done by agent
No account creation, no tokens invented, no custom domain purchase.
