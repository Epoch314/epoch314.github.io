---
title: "Agents need a decision layer, not another paragraph"
description: "Nemotron, Jev, Perplexity, OpenAI and Cloudflare now sell bounded decisions with probabilities. For telcos, that is routing, triage and escalation infrastructure."
pubDate: 2026-12-17
tags: [agents, decision-models, telco-ai]
series: agent-control-plane
part: 1
---

Most agent steps are not essays. Route this ticket. Is this alarm real? May this tool run? Escalate or continue? A generative model can answer, slowly, in prose that software then has to parse. Decision models remove the prose: state in, caller-defined options, probability per option out.

NVIDIA's [Nemotron 3.5 Decision](https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents) is the open-weight signal: an 8B model, fast and accurate modes, built for security checks, routing, triage and reranking. TypeSafe's Jev opened the category as a hosted System One API. Perplexity Decider and Cloudflare Clef publish weights; OpenAI, Google and Microsoft sell hosted Decisions APIs. The full map is in [Awesome Telco AI: Decision Models](https://github.com/Epoch314/awesome-telco-ai#decision-models).

<figure>
  <div class="fighead"><span class="figno">FIG.01</span><span>DECISION LAYER</span><span>EVIDENCE, LABELLED</span></div>
  <svg viewBox="0 0 760 220" role="img" aria-label="DECISION LAYER">
    <path class="fg" d="M0 60 h760 M0 120 h760 M0 180 h760"/>
    <rect class="fa" x="60" y="140" width="620" height="16" opacity="0.9"/>
    <rect class="fa" x="60" y="90" width="430" height="16" opacity="0.45"/>
    <rect class="fa" x="60" y="40" width="240" height="16" opacity="0.2"/>
    <text class="ft" x="60" y="132">GENERATION — EXPENSIVE, UNBOUNDED</text>
    <text class="ft" x="60" y="82">DECISION — BOUNDED, SCORED</text>
    <text class="ft" x="60" y="32">POLICY — DETERMINISTIC GATE</text>
  </svg>
  <figcaption><span class="figno">FIG.01 //</span> The visible model is the smallest layer. The work that makes it safe to operate sits underneath.</figcaption>
</figure>


## The telco bridge

A network agent makes bounded calls constantly: which domain owns this fault, is this change inside its blast radius, does this customer case need a human. Those calls need latency, calibration and an audit trail, not eloquence. Low confidence should escalate to a larger model or a person; high confidence still passes deterministic policy. A probability is not permission.

## What to demand

Calibrated thresholds on labelled operator data, version pinning, data-residency terms for hosted APIs, and failure behaviour when the decision layer is down. Benchmarks such as the Decision Index rank models; they do not certify your alarm queue.

Follow the argument on [X @IamEpoch314](https://x.com/IamEpoch314). Next: the context those decisions read.
