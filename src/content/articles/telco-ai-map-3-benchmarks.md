---
title: Benchmarks before belief
description: TeleQnA, ORAN-Bench-13K, NetConfEval and the GSMA leaderboard — the tests that decide whether a telecom LLM is a tool or a toy, and the limits of what a score can license.
pubDate: 2026-12-16
tags: [benchmarks, llm, telco-ai]
series: telco-ai-map
part: 3
---

Every "our model understands telecom" claim has a cheap test waiting for it, and
the surprise of the last two years is how standardized the tests have become.
The [Benchmarks and Leaderboards](https://github.com/Epoch314/awesome-telco-ai)
region of the map is short — a dozen entries — but it does more work than any
other.

<figure>
  <div class="fighead"><span class="figno">FIG.01</span><span>EVIDENCE LADDER</span><span>SCAN: COMPLETE</span></div>
  <svg viewBox="0 0 760 220" role="img" aria-label="Evidence ladder with three rungs: promised, piloted, deployed">
    <path class="fg" d="M0 55 h760 M0 110 h760 M0 165 h760"/>
    <rect class="fa" x="60" y="150" width="640" height="18" opacity="0.9"/>
    <rect class="fa" x="60" y="95" width="380" height="18" opacity="0.4"/>
    <rect class="fa" x="60" y="40" width="170" height="18" opacity="0.18"/>
    <text class="fta" x="60" y="142">████ DEPLOYED — production KPIs, named operators</text>
    <text class="ft" x="60" y="87">▓▓▓▓ PILOTED — field trial numbers, named testbed</text>
    <text class="ft" x="60" y="32">▒▒ PROMISED — roadmap slides, vendor decks</text>
    <text class="ft" x="700" y="200" text-anchor="end" font-size="9">EVIDENCE SCALE ↑</text>
  </svg>
  <figcaption><span class="figno">FIG.01 //</span> The evidence ladder. Most AI-RAN claims live on the bottom rung; the map's admission policy is to label which rung every claim sits on.</figcaption>
</figure>

## The knowledge tests

[TeleQnA](https://github.com/netop-team/TeleQnA) asks ten thousand questions
about telecom; it is the de facto screening suite for telecom LLMs.
[ORAN-Bench-13K](https://github.com/prnshv/ORAN-Bench-13K) compresses 116 O-RAN
specifications into 13,952 multiple-choice questions — less a quiz than a
compression of a standards body's output. Both are multiple-choice, both are
contaminable in principle, and both still kill most marketing claims on
contact.

## The competence tests

Knowledge is table stakes; the interesting benchmarks measure whether a model
can *do network work*. [NetConfEval](https://github.com/NetConfEval/NetConfEval)
(CoNEXT 2024) evaluates LLM-driven network configuration — intent to actual
config, where being wrong is expensive. The GSMA family rounds it out:
TeleMath for quantitative engineering reasoning, TeleLogs for root-cause
analysis on 5G data, TeleYAML for intent-to-configuration. And
[TeleCom-Bench](https://arxiv.org/abs/2605.18025) asks the uncomfortable
question directly: how far are LLMs from *industrial* telecom applications, as
opposed to lab ones?

## The scoreboard

The [GSMA Open Telecom LLM Leaderboard](https://huggingface.co/spaces/otellm/open-telecom-llm-leaderboard)
ranks open models on this stack, which changes the conversation: claims move
from "trained for telecom" to "ranked N on suite X," which is progress of a
genuinely boring and useful kind.

## What a score licenses — and what it doesn't

Three limits worth keeping in view:

1. **Benchmarks age.** Questions leak into pretraining corpora; a score on
   TeleQnA says less in 2026 than it did in 2024. Fresh suites keep arriving
   because old ones saturate.
2. **Multiple-choice is not operation.** A model that knows O-RAN cold and
   hallucinates a config is a liability with a leaderboard entry.
3. **Teaching to the test is a business model.** The defense is the same as
   everywhere in this series: primary sources, published suites, and scores
   that name their benchmark.

The rule this publication uses, borrowed wholesale from the map: no benchmark,
no belief. Demanding a named benchmark is the cheapest form of skepticism
available, and it is free.

Next in the series: datasets — what a model can possibly learn about a network
before it ever sees one.
