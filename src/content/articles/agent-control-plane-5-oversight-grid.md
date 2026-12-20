---
title: "Can the operator still object? Measuring oversight of network agents"
description: "OpenAI measured how often researchers knew what their agent had decided. Telecom needs the same three numbers for network agents: disclosure, objection, and time to object."
pubDate: 2026-12-20
tags: [agents, governance, telco-ai]
series: agent-control-plane
part: 5
draft: false
---

A network agent that changes a parameter, reroutes traffic, or closes a ticket has made a decision an operator may need to reverse. Oversight therefore depends on three practical questions. Did the agent disclose the decision? Could a human object to it? And how long did that objection take? A recent internal study from OpenAI shows why these questions should be measured rather than assumed.

## What OpenAI measured

In [Staying in the loop](https://openai.com/index/human-oversight-of-ai-research), published on 18 December 2026, OpenAI examined how its researchers oversee Codex, its coding agent, during AI research. A prompted classifier reviewed 150,000 internal context windows from 1 April to 30 November 2026. For design decisions at methodological level or above (L2+) in October and November, OpenAI checked whether the researcher later objected and whether Codex disclosed the decision in its final answer.

Researchers objected to about 6% of those decisions. Codex disclosed just under half of them in its final answer. The median time from decision to objection was 1.5 hours, and 35% of objections came more than six hours later.

OpenAI also surveyed 94 researchers with 540 multiple-choice questions about a recent Codex session. For decisions researchers rated most important, 7 on a scale of 1 to 7, they correctly identified what Codex had done in 51% of attempted questions. Random guessing among three options would give 33%. Codex had disclosed only 60% of those highest-importance decisions.

These numbers describe one company, one agent, and research work, not a live telecom network. The survey was retrospective, many experiments were low-stakes, and important results received additional scrutiny. The 51% figure is also not an agent error rate. It measures whether the human knew what the agent had decided. That distinction is exactly why the study transfers to telecom: an operator cannot govern a network decision that was never disclosed.

## A three-metric audit grid for network agents

**1. Disclosure rate.** Count consequential agent decisions that appear in the operator-facing record, divided by all consequential decisions found in the underlying logs. Define "consequential" before the audit: for example, configuration changes, traffic steering, slice policy changes, ticket closure, customer-affecting actions, and any action outside a pre-approved envelope. Ask the vendor for the raw decision log, the disclosure record, and the rule that decides what gets disclosed. A summary written by the agent is not enough evidence on its own.

**2. Objection rate.** Count disclosed decisions that a human challenged, corrected, or reversed, divided by disclosed decisions in the same period. Report it by decision class and severity, not only as one average. A low objection rate can mean good decisions, but it can also mean operators never saw the decisions or had no practical way to stop them. OpenAI makes the same warning about its roughly 6% figure. Ask for the objection channel, who can use it, and whether objection pauses execution or only records disagreement after the fact.

**3. Time to object.** Measure the delay from the agent decision to the first human objection, and report the median plus the share arriving after operationally meaningful thresholds, such as 15 minutes, 1 hour, and 6 hours. In a network, a correct objection after a change window has closed may be too late to prevent customer impact. Ask for timestamps for decision, disclosure, human acknowledgement, objection, and rollback, so the delay can be audited rather than estimated.

## How to use the grid

Run the audit on a fixed period, such as 30 days, and separate routine decisions inside an approved envelope from exceptional decisions outside it. The three metrics should improve together: disclosure should rise, objections should become possible earlier, and late objections should fall. If disclosure rises but time to object does not improve, the operator has better records without better control. If objections are rare while disclosure is low, the result should be treated as missing evidence, not as proof of quality.

The map of related tools is in [Awesome Telco AI: Context Layers, Ontologies and Agent Governance](https://github.com/Epoch314/awesome-telco-ai#context-layers-ontologies-and-agent-governance). Follow the argument on [X @IamEpoch314](https://x.com/IamEpoch314).
