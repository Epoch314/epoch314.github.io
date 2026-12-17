---
title: Telecom foundation models — who is actually training them
description: AT&T's OTel family, Yale's Tele-LLMs, ORANSight for O-RAN, and the quiet rise of wireless world models — the state of telecom-native models beyond the general-purpose frontier.
pubDate: 2026-12-14
tags: [foundation-models, telco-ai]
series: telco-ai-map
part: 2
---

There is no "telco GPT." What exists instead is a family of specialists, and the
interesting story of the last two years is how quickly that family grew. The
[Telecom Foundation Models](https://github.com/Epoch314/awesome-telco-ai)
region of the map splits into three branches worth telling apart.

<figure>
  <div class="fighead"><span class="figno">FIG.01</span><span>AI STACK OVERLAY</span><span>3 BRANCHES</span></div>
  <svg viewBox="0 0 760 290" role="img" aria-label="Schematic of AI models layered over the RAN, the 5G core and cloud operations">
    <path class="fg" d="M0 55 h760 M0 110 h760 M0 165 h760 M0 220 h760 M95 0 v290 M190 0 v290 M285 0 v290 M380 0 v290 M475 0 v290 M570 0 v290 M665 0 v290" stroke-width="1"/>
    <g class="fa">
      <circle class="fp" cx="95" cy="225" r="5"/>
      <path d="M95 225 L95 195 M95 205 L75 195 M95 205 L115 195 M95 190 L75 205 M95 190 L115 205"/>
      <rect x="285" y="195" width="95" height="36"/>
      <rect x="285" y="240" width="95" height="30" stroke-dasharray="3 3"/>
      <rect x="570" y="195" width="95" height="75"/>
      <rect x="140" y="35" width="475" height="60"/>
      <path class="fd" d="M190 95 L100 190 M380 95 L330 195 M570 95 L615 195"/>
    </g>
    <text class="ft" x="95" y="275" text-anchor="middle">RAN</text>
    <text class="ft" x="332" y="275" text-anchor="middle">5G CORE</text>
    <text class="ft" x="617" y="275" text-anchor="middle">CLOUD/OPS</text>
    <text class="ft" x="332" y="220" text-anchor="middle">AMF · SMF</text>
    <text class="ft" x="332" y="260" text-anchor="middle">UPF</text>
    <text class="fta" x="377" y="68" text-anchor="middle">AI MODELS · AGENTS · WORLD MODELS</text>
    <text class="ft" x="377" y="84" text-anchor="middle" font-size="9">telemetry → training → control</text>
  </svg>
  <figcaption><span class="figno">FIG.01 //</span> Where telecom AI actually sits: a family of specialists layered over the RAN, the core and operations. Each branch has its own data, its own benchmarks, and its own ceiling.</figcaption>
</figure>

## Telecom-native LLMs

The openly licensed corner is small but real.
[AT&T's OTel](https://huggingface.co/att) family puts open-weight telecom LLMs,
embeddings and rerankers on the table — a carrier shipping weights, not just
APIs. [Tele-LLMs](https://github.com/Ali-maatouk/Tele-LLMs) (Yale) are
open-source 1B–8B models specialized for telecommunications;
[ORANSight-2.0](https://arxiv.org/abs/2503.05200) does the same for O-RAN.
[TelecomGPT](https://arxiv.org/abs/2407.09424) matters for a different reason:
it is a *framework* for building telecom-specific LLMs, which tells you the
community expects more of these, not fewer.

## Channel and RF models

A different lineage entirely: models trained on the physics rather than the
paperwork. [LWM](https://huggingface.co/wi-lab/lwm), the Large Wireless Model,
is a foundation model for wireless channels pretrained on DeepMIMO's
ray-traced data. Beyond it, the field is splitting by modality — spectrogram
models with per-protocol experts, IQ-level models pretrained across radio
datasets, and multimodal signal-language models that answer questions about
what a receiver sees. If telecom LLMs are the clerical branch, these are the
perceptual one, and their benchmarks are younger and harsher.

## World models

The third branch is the least settled and, we suspect, the most consequential.
A world model learns what happens *if*: forecast cell traffic under an action,
predict KPIs under PRB changes, estimate energy savings from a sleep decision.
The entries are specific and encouragingly sober — a JEPA world model for cell
sleep control tested on a four-cell 5G testbed, a Tsinghua model trained on
31,900 cells, an uncertainty-aware Ericsson model that flags when it does not
know.

And there is pushback on the record, which is healthy: a TUM and IBM Research
counter-view argues against the *monolithic* wireless world model in favor of
composable, agentic stacks. When researchers disagree in public about
architecture rather than merely publishing, a field is alive.

## What to demand from any of them

Three questions, borrowed from the map's admission policy:

1. **What data?** DeepMIMO ray traces, 3GPP corpora, or a production network's
   KPIs — the provenance decides the ceiling.
2. **Which benchmark?** TeleQnA and ORAN-Bench scores are the entry ticket;
   the next part of this series covers why.
3. **Where was it run?** A testbed result is not a field result, and neither is
   a roadmap.

None of this is a verdict against any model. It is the reading order the map
imposes: artifacts first, adjectives last.
