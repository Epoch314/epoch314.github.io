---
title: "Inference is placement"
description: "Telcos deploy on-premise. Core, edge, RAN and sovereign cloud are decided by latency, residency, energy, memory and failure domain — before tokens."
pubDate: 2026-12-17
tags: [inference, edge, telco-ai, ai-ran]
series: agent-control-plane
part: 3
---

Telcos do not just choose a model. They choose where it runs. That choice is constrained by physics and regulation before it is improved by benchmarks.

Engines such as vLLM and SGLang run the model. Orchestrators such as [llm-d](https://github.com/llm-d/llm-d) and Dynamo decide where each request goes; llm-d reports prefix-cache routing at 3x output throughput and 2x faster time-to-first-token versus round-robin on one Llama 3.1 70B workload across 4x MI300X. One workload, vendor-project numbers — useful, not universal. Prefill/decode disaggregation also needs RDMA-class interconnect, which is a site decision, not a software toggle.

<figure>
  <div class="fighead"><span class="figno">FIG.01</span><span>PLACEMENT</span><span>EVIDENCE, LABELLED</span></div>
  <svg viewBox="0 0 760 220" role="img" aria-label="PLACEMENT">
    <path class="fg" d="M0 60 h760 M0 120 h760 M0 180 h760"/>
    <rect class="fa" x="60" y="140" width="620" height="16" opacity="0.9"/>
    <rect class="fa" x="60" y="90" width="430" height="16" opacity="0.45"/>
    <rect class="fa" x="60" y="40" width="240" height="16" opacity="0.2"/>
    <text class="ft" x="60" y="132">CORE — SCALE, LATENCY COST</text>
    <text class="ft" x="60" y="82">EDGE — LOCALITY, SMALLER FAILURE DOMAIN</text>
    <text class="ft" x="60" y="32">RAN — HARDEST CONSTRAINTS</text>
  </svg>
  <figcaption><span class="figno">FIG.01 //</span> The visible model is the smallest layer. The work that makes it safe to operate sits underneath.</figcaption>
</figure>


## Memory decides first

Quantize the weights and the cache still grows. Qwen3 8B at 32K context, batch 1: roughly 3.73 GiB of 4-bit weights against 4.50 GiB of BF16 KV cache, estimate excluding overhead, via the [LLM Memory Calculator](https://sebastianraschka.com/llm-architecture-gallery/memory-calculator/). Context length and batch size are placement decisions.

Edge runtimes — llama.cpp, Ollama, ONNX Runtime, OpenVINO — matter where data cannot leave. Local is a constraint, not a feature. The map: [Inference and Deployment](https://github.com/Epoch314/awesome-telco-ai#inference-and-deployment).

Ask every inference claim four questions: where, at what memory budget, in which failure domain, measured how.
