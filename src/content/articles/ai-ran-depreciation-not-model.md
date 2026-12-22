---
title: "AI-RAN's binding constraint is depreciation, not the model"
description: "SoftBank plans wider AI-RAN deployment around 2028-2029, not 2027, because replacing radios early accelerates depreciation. A field trial can prove the technology while the balance sheet sets the rollout date."
pubDate: 2026-12-22
tags: [ai-ran, telco-ai, deployment]
draft: false
---

SoftBank is one of the operators most publicly committed to AI-RAN. It has built AITRAS, its AI-RAN platform, plans a commercial field trial with Nokia in Japan in 2027, and has just created AI INNOVENDOR to sell its AI-native stack to other operators.

Its chief technology officer, Ryuji Wakikawa, has now put a date on the part that matters most for deployment forecasts. Wider AI-RAN deployment at SoftBank is planned for around 2028 or 2029, not 2027. The reason he gave TelecomTV was not model quality, standards maturity, or GPU availability. It was accounting.

> "Even if we want to go AI-RAN massively today, it's going to accelerate the depreciation, which hurts our P&L."

That sentence deserves more attention than another throughput percentage. It explains why a technically credible AI-RAN programme can still move slowly across a real network.

<figure>
  <div class="fighead"><span class="figno">FIG.01</span><span>AI-RAN TIMELINE</span><span>SOFTBANK, STATED DATES</span></div>
  <svg viewBox="0 0 760 220" role="img" aria-label="2027 field trial, 2028 to 2029 wider deployment as radios near end of depreciation cycle">
    <path class="fg" d="M0 60 h760 M0 120 h760 M0 180 h760"/>
    <rect class="fa" x="60" y="140" width="180" height="16" opacity="0.9"/>
    <rect class="fa" x="300" y="90" width="380" height="16" opacity="0.45"/>
    <text class="ft" x="60" y="132">2027 — NOKIA FIELD TRIAL, COMMERCIAL TRAFFIC</text>
    <text class="ft" x="300" y="82">2028-2029 — WIDER DEPLOYMENT</text>
    <text class="ft" x="300" y="32">AS RADIOS NEAR END OF DEPRECIATION CYCLE</text>
  </svg>
  <figcaption><span class="figno">FIG.01 //</span> A field trial proves the technology on limited sites. The depreciation cycle of the installed radios sets the date for wider deployment.</figcaption>
</figure>

## A field trial is not a rollout

The 2027 Nokia trial is a genuine step. Nokia's anyRAN software will run on SoftBank's AITRAS platform, using NVIDIA's Aerial RAN Computer, in a commercial network environment under commercial traffic conditions. The trial should show whether AI and RAN workloads can be coordinated on common infrastructure while preserving the quality and reliability radio operations require.

But a field trial touches a limited number of sites. A nationwide rollout replaces or substantially rebuilds equipment across thousands of sites, with construction, power, cooling, transport, integration, and spares attached. If the existing radios still have useful accounting life, replacing them early brings forward depreciation charges. The operator pays twice in the profit-and-loss account: once for the accelerated write-down of the old asset, and again for the new platform.

This is why "the technology works" and "the operator will deploy it at scale next year" are different claims. The first is an engineering result. The second depends on the age of the installed base.

## Why selling the stack can come before deploying it everywhere

Read beside AI INNOVENDOR, the timetable is not a contradiction. SoftBank can productise AITRAS and its Large Telecom Model for other operators while its own wide deployment waits for the radio depreciation cycle. Other operators have different installed bases, refresh dates, spectrum plans, and competitive pressures. A stack that is early for SoftBank's nationwide balance sheet may be on time for a greenfield site, a private network, a venue, or an operator already replacing radios.

That distinction matters when vendors announce "commercial" AI-RAN. Ask commercial where, on how many sites, replacing what, and at which point in the customer's equipment cycle. A paid trial, a first cluster, and a nationwide programme are three different economic events.

## The questions to ask of every AI-RAN claim

Four questions separate a deployment plan from a demonstration:

1. **What is being replaced?** Software on existing radios, new baseband, new radio units, or a full site rebuild have very different costs.
2. **How old is the installed base?** Equipment near the end of its depreciation cycle is far easier to replace than equipment installed for the current 5G wave.
3. **Where does the GPU earn its keep?** If the same infrastructure also runs inference or other AI workloads, utilisation can improve the case. If it only improves radio performance, the gain must carry the whole platform cost.
4. **What is measured in the field?** Throughput at the cell edge matters, but so do energy per bit, site power, failure modes, upgrade cadence, and the cost of keeping GPU hardware current on a radio timetable.

SoftBank's own sequencing follows from those questions. GPUs go into centralised data centres first, where they can support an AI cloud business without waiting for a nationwide radio upgrade. AI-RAN integration remains in testing and development, with the Nokia field trial in 2027 and wider deployment around 2028-2029.

## What this changes

For 2027, the useful AI-RAN evidence will come from field trials under commercial traffic, software-led improvements on existing hardware, and targeted deployments where the site economics already work. Claims of rapid nationwide conversion should be read against the customer's depreciation schedule, not only against benchmark results.

The model may be ready before the balance sheet is. SoftBank has now said so plainly, and that makes its 2028-2029 date one of the most useful AI-RAN data points of the quarter.

## Sources

- [TelecomTV, "SoftBank Corp. CTO reveals AI transformation plans"](https://www.telecomtv.com/content/ai/softbank-corp-cto-reveals-ai-transformation-plans-56914/), 21 December 2026. Interview with Ryuji Wakikawa; depreciation quote and 2028-2029 wider-deployment plan.
- [Nokia, "Nokia and SoftBank Corp. agree to conduct commercial AI-RAN field trial in Japan"](https://www.nokia.com/newsroom/nokia-and-softbank-corp-agree-to-conduct-commercial-ai-ran-field-trial-in-japan/), 20 October 2026. 2027 trial, anyRAN on AITRAS with NVIDIA Aerial RAN Computer, commercial traffic conditions.
- [SoftBank, "SoftBank Corp. and Nokia agree to conduct AI-RAN field trial on SoftBank's commercial network"](https://www.softbank.jp/en/corp/news/press/sbkk/2026/20261020_01/), 20 October 2026. AITRAS Orchestrator integration with Nokia MantaRay.
