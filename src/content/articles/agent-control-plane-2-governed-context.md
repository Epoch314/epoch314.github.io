---
title: "Context is infrastructure, or every agent invents the network"
description: "NVIDIA Auto Ontology, AWS Context, Databricks Unity Ontology and OpenShell point one way: governed meaning, provenance and permission before autonomy."
pubDate: 2026-12-17
tags: [agents, context, ontology, governance, telco-ai]
series: agent-control-plane
part: 2
---

An agent that cannot say what a cell, slice, service or customer means across OSS, BSS and the live network will improvise. At scale, improvisation is risk with good latency.

The chain is becoming explicit. [NVIDIA Auto Ontology](https://github.com/NVIDIA/auto-ontology) drafts the semantic map from schemas and query history. The [AWS Context Ontology Accelerator](https://aws.github.io/context-ontology-accelerator/) formalises it with OWL, RDF, SHACL and human review. [AWS Context](https://aws.amazon.com/fr/data/context/) shares governed context across agents with provenance. Databricks Unity Ontology adds MCP access from Unity Catalog. [OpenShell](https://github.com/ai-openshell/openshell) bounds execution outside the agent: isolation, credentials the agent never sees, policy checks on network access.

<figure>
  <div class="fighead"><span class="figno">FIG.01</span><span>GOVERNED CONTEXT</span><span>EVIDENCE, LABELLED</span></div>
  <svg viewBox="0 0 760 220" role="img" aria-label="GOVERNED CONTEXT">
    <path class="fg" d="M0 60 h760 M0 120 h760 M0 180 h760"/>
    <rect class="fa" x="60" y="140" width="620" height="16" opacity="0.9"/>
    <rect class="fa" x="60" y="90" width="430" height="16" opacity="0.45"/>
    <rect class="fa" x="60" y="40" width="240" height="16" opacity="0.2"/>
    <text class="ft" x="60" y="132">MEANING — ONTOLOGY</text>
    <text class="ft" x="60" y="82">PROVENANCE — LINEAGE</text>
    <text class="ft" x="60" y="32">PERMISSION — POLICY</text>
  </svg>
  <figcaption><span class="figno">FIG.01 //</span> The visible model is the smallest layer. The work that makes it safe to operate sits underneath.</figcaption>
</figure>


## Draft, certify, share, enforce

Auto-generated meaning is a draft, not a governed model. Experts and standards — 3GPP, TM Forum, O-RAN, CAMARA — certify. Lineage says where a fact came from. Policy says who may act on it. Enforcement sits below the agent, because an agent with write access to RAN or core cannot be its own guardrail.

The tools are mapped in [Context Layers, Ontologies and Agent Governance](https://github.com/Epoch314/awesome-telco-ai#context-layers-ontologies-and-agent-governance). Swisscom's split makes the same point from operations: building the agent is roughly 15% of the work; state, APIs, process and data are the rest.

Demand provenance when an agent acts. If it cannot cite the governed object it changed, it is not autonomous. It is unaccountable.
