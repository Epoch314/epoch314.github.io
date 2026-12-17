---
title: "Models that read the radio, models that rehearse the network"
description: "RFGPT-S1 at 14.9 ms best case and telecom world models at 45% SLA margin versus 0% for an LLM alone — in simulation. Perception, rehearsal, then autonomy."
pubDate: 2026-12-17
tags: [ran, world-models, foundation-models, 6g]
---

Telecom AI's next models will not only read the spec. Two research tracks say they will read the radio and rehearse the network before acting.

[RFGPT-S1](https://arxiv.org/abs/2612.14949) identifies signals and answers questions about spectrum; 14.9 ms is a best-case ablation configuration, with other configurations at 22–23 ms, and speedups measured against autoregressive baselines on an H200. Fast perception, still evaluation — not deployment, no field performance published.

[Telecom World Models](https://arxiv.org/abs/2604.06882) rehearse slicing decisions in simulation: 45% average SLA margin for the full pipeline versus 0% for an LLM alone, across 10 simulated cells and four scenarios. A proof of concept with a margin metric, not a live-network result. Error tails, drift and transfer to deployment are the open proof.

<figure>
  <div class="fighead"><span class="figno">FIG.01</span><span>PERCEPTION REHEARSAL</span><span>EVIDENCE, LABELLED</span></div>
  <svg viewBox="0 0 760 220" role="img" aria-label="PERCEPTION REHEARSAL">
    <path class="fg" d="M0 60 h760 M0 120 h760 M0 180 h760"/>
    <rect class="fa" x="60" y="140" width="620" height="16" opacity="0.9"/>
    <rect class="fa" x="60" y="90" width="430" height="16" opacity="0.45"/>
    <rect class="fa" x="60" y="40" width="240" height="16" opacity="0.2"/>
    <text class="ft" x="60" y="132">AUTONOMY — LAST</text>
    <text class="ft" x="60" y="82">REHEARSAL — WORLD MODEL, TWIN</text>
    <text class="ft" x="60" y="32">PERCEPTION — RADIO FOUNDATION MODEL</text>
  </svg>
  <figcaption><span class="figno">FIG.01 //</span> The visible model is the smallest layer. The work that makes it safe to operate sits underneath.</figcaption>
</figure>


Nokia, SK Telecom and NVIDIA matching a RAN digital twin to field measurements at 92% average RSRP accuracy is the deployment-side counterpart: one metric, vendor-reported, methodology thin. Twins and world models converge on the same requirement — a drift budget.

Perception. Rehearsal. Then autonomy. In that order, with the caveats attached. Map: [Awesome Telco AI](https://github.com/Epoch314/awesome-telco-ai), signal on [X](https://x.com/IamEpoch314).
