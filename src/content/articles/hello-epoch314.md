---
title: Why Epoch314 exists
description: A publication about AI and cloud in telecom networks — and the case for more skepticism, better sources, and fewer adjectives.
pubDate: 2026-12-10
tags: [meta]
featured: true
---

Telco AI has a noise problem. Not a hype problem — hype is normal, and engineers
are good at discounting it. A noise problem: the field produces genuinely
important work (telecom-specific foundation models, real benchmarks, deployed
automation) at the same volume as press releases that dress a roadmap as a product.
Both sound identical from the outside. From the inside, only one of them will
still matter in two years.

Epoch314 exists to keep those two apart.

## What we cover

Everything between the radio and the cloud, in either direction:

- **Foundation models for telecom** — the LLMs fine-tuned on 3GPP corpora, the
  channel and RF models trained on ray-traced data, the emerging family of
  network world models.
- **Benchmarks and evidence** — TeleQnA, ORAN-Bench, the GSMA leaderboard, and
  the harder question of what a passing score actually licenses.
- **The RAN** — AI-RAN, O-RAN controllers, xApps, and the difference between a
  paper's KPIs and a field deployment's.
- **Agents and context** — RAG over specifications, MCP, ontologies, and why
  provenance is a control-plane concern.
- **The telco cloud stack** — open source cores, NFV's successors, cloud-native
  network functions, and the orchestration glue holding it together.
- **AIOps and automation** — what has actually shipped into operations, with
  field numbers attached.

## How we decide what to write

Every article grows out of the two curated maps this organization maintains:
[awesome-telco-ai](https://github.com/Epoch314/awesome-telco-ai) and
[awesome-telco-cloud](https://github.com/Epoch314/awesome-telco-cloud). Those
lists have an admission policy — telecom-specific, backed by a primary source,
honest about evidence and limits — and this publication inherits it:

- **Primary sources only.** A press release is a lead, not evidence. Papers,
  specifications, datasets and repositories get linked in full.
- **Deployed ≠ piloted ≠ promised.** We label field evidence for what it is.
  The difference is often the whole story.
- **No undefined adjectives.** "AI-native" and "autonomous" must be defined
  before they are used, and then they usually stop being needed.

## Why now

Because the field crossed a threshold quietly. Telecom foundation models are no
longer a workshop curiosity; there are open-weight families from major
operators, standardized evaluation suites, and world models driving RAN control
decisions on testbeds. The map is getting dense enough that somebody needs to
walk it in prose — not to summarize abstracts, but to say which parts are load-
bearing.

That is the job. We hope you will follow along — the
[RSS feed](/rss.xml) is the reliable way.

— *Epoch314, December 2026*
