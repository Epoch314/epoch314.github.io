---
title: Read the Telco AI map like a skeptic
description: The awesome list behind this publication covers some twenty-five regions of Telco AI. Here is how to navigate it — depending on whether you research, operate, build agents, or all three.
pubDate: 2026-12-12
tags: [telco-ai, commentary]
series: telco-ai-map
part: 1
---

[awesome-telco-ai](https://github.com/Epoch314/awesome-telco-ai) describes itself
as "the open map of AI for telecom networks" and warns, in its first paragraph,
that it is "curated for people who need signal, not vendor theatre." That is not
sour grapes; it is an admission policy. Entries must be specific to telecom,
backed by a primary source, and clear about evidence or limits. Generic ML
tooling stays out.

The result is a map with roughly twenty-five regions — from foundation models
and benchmarks to agents, context governance, AIOps and testbeds. This series
walks the map in prose, one region per part. But first: how to read it, because
the map has different entry points depending on who you are.

## If you research Telco AI

Start with **Telecom Foundation Models**, compare claims in **Benchmarks and
Leaderboards**, then check what data actually exists in **Datasets**. Read the
large-language-models-for-telecom overview, compare models on the
[GSMA Open Telecom LLM Leaderboard](https://huggingface.co/spaces/otellm/open-telecom-llm-leaderboard),
and evaluate with [TeleQnA](https://github.com/netop-team/TeleQnA) — ten thousand
questions assessing telecom knowledge — *before* believing a demo. The order
matters: a model claim that cannot name its benchmark is marketing, not science.

## If you build or operate networks

Start with **RAN, O-RAN and AI-RAN**, then **AIOps and Network Automation** and
**Testbeds and Research Programs**. Experiment with
[Sionna](https://nvlabs.github.io/sionna/) for the radio and OpenRAN Gym for
O-RAN control — and look for field numbers before accepting an AI-RAN claim. A
KPI measured on a simulation is a hypothesis; a KPI measured on a production
cell is a result. The map treats them differently, and so should you.

## If you build agents for telecom

Start with **Agents, RAG and MCP**, then **Context Layers, Ontologies and Agent
Governance**. Build a 3GPP assistant with
[Telco-RAG](https://github.com/netop-team/Telco-RAG), validate generated
configuration before action, and treat meaning, provenance and permissions as
part of the control plane. This is the region of the map where the most is being
promised right now — which makes the governance section, unglamorous as it
sounds, the one worth reading twice.

## If you work on 6G or private 5G

Start with **6G**, **Industrial and Private 5G** and **Standards and Industry
Bodies** — and keep one rule in view: separate deployed systems, field trials
and roadmap language. The difference matters, and it is the difference the rest
of the map is organized around.

## What the map is for

Not exhaustiveness — judgment. Every region pairs the artifacts with the
questions a skeptic should ask of them. In the next part: who is actually
training telecom foundation models, and what they have to show for it.
