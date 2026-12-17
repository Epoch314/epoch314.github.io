---
title: "Field numbers: the methodology gap is the story"
description: "Ericsson +13% in France and over +20% in Spain, KDDI -80% design time, Samsung expected gains. How to read AI-RAN numbers without being played."
pubDate: 2026-12-17
tags: [ai-ran, benchmarks, field-numbers, telco-ai]
---

AI-RAN numbers arrive as maxima, expectations and design-time savings wearing the same costume. Separate them.

Ericsson's AI scheduler: +13% average downlink under Bouygues commercial 5G NSA traffic in France; over +20% in Orange Spain 5G SA drive tests. Same vendor, different method. The gap is methodology, not magic. Sources: [Bouygues/Ericsson](https://www.ericsson.com/en/press-releases/3/2026/bouygues-telecom-and-ericsson-bring-ai-into-mobile-networks), [Orange Spain/Ericsson](https://www.ericsson.com/en/press-releases/3/2026/ericsson-and-orange-spain-advance-ai-in-ran-with-successful-live-network-trial-in-spain).

KDDI reports agentic AI cutting distributed-AI model design from about one month to about one week, -80%, on its commercial network in Japan: [KDDI Research](https://www.kddi-research.jp/english/newsrelease/2026/121601.html). Design time, operator-reported. Field gains still need their own numbers.

Samsung and KDDI expect +50% uplink and +30% downlink in phase one of CPU-based AI-RAN, commercial from 2027: [Samsung Newsroom](https://news.samsung.com/global/samsung-and-kddi-deepen-strategic-partnership-to-advance-ai-driven-network-evolution). Expected, not measured. Watts per cell will decide against GPU RAN.

<figure>
  <div class="fighead"><span class="figno">FIG.01</span><span>EVIDENCE LADDER</span><span>EVIDENCE, LABELLED</span></div>
  <svg viewBox="0 0 760 220" role="img" aria-label="EVIDENCE LADDER">
    <path class="fg" d="M0 60 h760 M0 120 h760 M0 180 h760"/>
    <rect class="fa" x="60" y="140" width="620" height="16" opacity="0.9"/>
    <rect class="fa" x="60" y="90" width="430" height="16" opacity="0.45"/>
    <rect class="fa" x="60" y="40" width="240" height="16" opacity="0.2"/>
    <text class="ft" x="60" y="132">DEPLOYED — COMMERCIAL TRAFFIC</text>
    <text class="ft" x="60" y="82">PILOTED — DRIVE TEST, DEMO</text>
    <text class="ft" x="60" y="32">PROMISED — EXPECTED, ROADMAP</text>
  </svg>
  <figcaption><span class="figno">FIG.01 //</span> The visible model is the smallest layer. The work that makes it safe to operate sits underneath.</figcaption>
</figure>


## The checklist

Average or maximum? Commercial traffic or drive test? Baseline defined? Energy counted? Who measured — operator, vendor, or independent lab? A number without its method is marketing with decimals.

More in [Benchmarks before belief](/articles/telco-ai-map-3-benchmarks/) and the [RAN map](https://github.com/Epoch314/awesome-telco-ai#ran-o-ran-and-ai-ran).
