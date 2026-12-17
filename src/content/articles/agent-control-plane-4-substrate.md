---
title: "The substrate before the agent"
description: "Nokia core on OpenShift, Red Hat AI 3.6, OpenShell, MCP Gateway and multi-cluster MaaS: governance first, autonomy second."
pubDate: 2026-12-17
tags: [agents, telco-cloud, governance, maas]
series: agent-control-plane
part: 4
---

Nokia's cloud-native core already runs on Red Hat OpenShift; the [partnership](https://www.redhat.com/en/blog/red-hat-and-nokia-strategic-partnership-faq) made Red Hat the reference platform for Nokia core development and delivery. [Red Hat AI 3.6](https://www.redhat.com/en/about/press-releases/red-hat-brings-autonomous-ai-agents-under-enterprise-control-red-hat-ai-36) adds the agent layer on that same ground: OpenShell isolation in technology preview, MCP Gateway screening tool traffic, and multi-cluster Models-as-a-Service for telecom and sovereign providers — publish models to a fleet, geo-fence them, meter usage by organisation and model.

<figure>
  <div class="fighead"><span class="figno">FIG.01</span><span>SUBSTRATE</span><span>EVIDENCE, LABELLED</span></div>
  <svg viewBox="0 0 760 220" role="img" aria-label="SUBSTRATE">
    <path class="fg" d="M0 60 h760 M0 120 h760 M0 180 h760"/>
    <rect class="fa" x="60" y="140" width="620" height="16" opacity="0.9"/>
    <rect class="fa" x="60" y="90" width="430" height="16" opacity="0.45"/>
    <rect class="fa" x="60" y="40" width="240" height="16" opacity="0.2"/>
    <text class="ft" x="60" y="132">AGENT — VISIBLE</text>
    <text class="ft" x="60" y="82">CONTROL PLANE — POLICY, MCP, MAAS</text>
    <text class="ft" x="60" y="32">CORE PLATFORM — OPENSHIFT, NETWORK FUNCTIONS</text>
  </svg>
  <figcaption><span class="figno">FIG.01 //</span> The visible model is the smallest layer. The work that makes it safe to operate sits underneath.</figcaption>
</figure>


## Why MaaS is a telco topic

A CSP that can serve governed models from distributed sites sells more than connectivity: locality, residency and policy attached to inference. Amdocs integrating OpenShell into aOS, and BT extending Nokia for IP routing, optics and automation, are the same dated signal from two sides — substrate contracts first, autonomy claims second.

## Reality check

Technology preview is not generally available, and generally available is not field-proven in a live core. Label each layer. The long version ran as an X Article; the map lives in [Awesome Telco AI](https://github.com/Epoch314/awesome-telco-ai).

Governance first. Autonomy second.
