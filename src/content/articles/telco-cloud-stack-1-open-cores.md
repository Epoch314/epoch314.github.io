---
title: Open source cores — the state of free 4G/5G network functions
description: "Open5GS, free5GC, OAI, srsRAN, OCUDU and ellacore: what you can actually run today, and what \"open\" buys you."
pubDate: 2026-12-17
tags: [telco-cloud, open-source, 5g]
series: telco-cloud-stack
part: 1
---

The telco cloud story usually starts with orchestration, but the honest starting
point is lower in the stack: you can now assemble a complete mobile network —
RAN and core, user plane and control plane — from free, open source components.
The [awesome-telco-cloud](https://github.com/Epoch314/awesome-telco-cloud) map
tracks them by generation, and the 5G column is no longer thin.

<figure>
  <div class="fighead"><span class="figno">FIG.01</span><span>OPEN STACK</span><span>ALL FOSS</span></div>
  <svg viewBox="0 0 760 200" role="img" aria-label="Horizontal chain from radio to RAN to core to cloud, all open source">
    <path class="fg" d="M0 60 h760 M0 130 h760"/>
    <g class="fa">
      <circle class="fp" cx="75" cy="100" r="6"/>
      <path d="M75 100 L75 70 M75 78 L58 70 M75 78 L92 70"/>
      <rect x="160" y="70" width="150" height="60"/>
      <rect x="360" y="70" width="150" height="60"/>
      <rect x="560" y="70" width="150" height="60"/>
      <path d="M92 100 H160 M310 100 H360 M510 100 H560"/>
    </g>
    <text class="fti" x="235" y="95" text-anchor="middle">gNB CU/DU</text>
    <text class="ft" x="235" y="112" text-anchor="middle" font-size="9">srsRAN · OAI · OCUDU</text>
    <text class="fti" x="435" y="95" text-anchor="middle">5G CORE</text>
    <text class="ft" x="435" y="112" text-anchor="middle" font-size="9">Open5GS · free5GC · ellacore</text>
    <text class="fti" x="635" y="95" text-anchor="middle">CLOUD</text>
    <text class="ft" x="635" y="112" text-anchor="middle" font-size="9">k8s · CNFs · eBPF UP</text>
    <text class="fta" x="75" y="140" text-anchor="middle" font-size="9">SDR</text>
    <text class="ft" x="75" y="175" text-anchor="middle">spectrum</text>
    <text class="ft" x="435" y="175" text-anchor="middle">the open boundary ends where SIMs and spectrum begin</text>
  </svg>
  <figcaption><span class="figno">FIG.01 //</span> A complete mobile network from free components. What "open" buys you is audit, a lab and education — not spectrum, SIMs, or an integration budget.</figcaption>
</figure>

## Cores

Two projects anchor the space.
[Open5GS](https://open5gs.org/) is a C implementation of the 5G core
(Release-16) with a long production-adjacent history;
[free5GC](https://free5gc.org/) targets Release-15 and has become the
foundation other things are built on. [OpenAirInterface](https://openairinterface.org/)
maintains an open 5GC alongside its RAN, and smaller functions fill specific
gaps — SigScale's CHF for charging, for instance.

The interesting recent arrival is
[ellacore](https://github.com/ellanetworks/core): a free5GC-based core with an
eBPF user plane, shipped as a single binary. That is a very cloud-native
sentence, and it says where the layer is going — network functions shrinking
toward the shape of ordinary software.

## The radio

The RAN side has consolidated around three names:
[OpenAirInterface 5G](https://openairinterface.org/oai-5g-ran-project/)
(SA and NSA), [srsRAN Project](https://github.com/srsran/srsran_project) with an
O-RAN-native CU/DU, and OCUDU — a full L1/2/3 stack compliant with 3GPP and
O-RAN Alliance specifications, governed under the Linux Foundation. The
foundation governance matters: RAN software is where "open" is most fragile,
and where institutional backing does the most work.

Below 5G, the map keeps the full genealogy: srsLTE's successors for 4G, OMEC
from the ONF for the EPC, and the Osmocom family holding the 2G/3G end of the
hallway. Running a modern network and *understanding* one are different
projects; the second still needs the older floors.

## What "open" buys you

Three things, and it is worth being precise about them:

1. **Auditability.** You can read the implementation of an AMF or a gNB before
   you trust it with traffic.
2. **A lab.** Every serious AI-for-RAN experiment needs a network to misbehave
   on; open stacks are where testbeds come from.
3. **Education.** The distance between "knows 5G" and "has run a 5G core" has
   collapsed to a laptop and an afternoon.

What it does not buy you is spectrum, SIMs, or an integration budget — running
a core is not running a network. The map is honest about that boundary too.

Next in this series: orchestration and the cloud-native plumbing — what runs
these functions once they exist.
