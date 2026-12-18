---
title: "The inference upgrade is a change window"
description: "SGLang 1.0.0 and vLLM 0.35.0, four days apart: what breaks on-premise, what fails fast, and what a telco operator checks before pulling either image."
pubDate: 2026-12-18
draft: false
tags: [inference, telco-ai, on-premise, agents]
series: agent-control-plane
---

Two inference engines shipped major releases four days apart. SGLang v1.0.0 on 4 December 2026. vLLM v0.35.0 on 8 December 2026. Neither is a routine pull.

That matters more in telecom than in a cloud account. On-premise inference sits in core, edge and RAN-adjacent sites where the driver branch, the Python extensions mounted into the container, the launch flags in a Helm chart and the admin endpoints behind a gateway are all part of the product. A release that changes any of them is a change window, not a dependency bump.

This is an audit of the two primary release notes, read as an operator. No benchmark was run for this article. Every performance figure below is project-reported, on the hardware named, and labelled as such.

## SGLang 1.0: silent overrides become bugs

SGLang 1.0 consolidates the 0.5 series — 1,835 PRs from 418 contributors — and opens the 1.x line with an explicit compatibility contract. Three rules define it.

First, a silent override is a bug. A setting SGLang cannot honor now stops the server, or fails the request with a 4xx naming the setting, where 0.5 adjusted or ignored it with a warning. Invalid requests in the cases fixed in this release are rejected at the entry point instead of failing later or crashing. Invalid environment-variable values stop startup instead of falling back to defaults.

Second, deprecation before removal. In 1.x, a documented flag, environment variable, HTTP route or `Engine` API is not removed or renamed unless an earlier 1.x release deprecated it with a warning. Experimental features are labelled and excluded — the new Rust frontend server is one, off by default behind `SGLANG_RUST_SERVER=1`. A written compatibility policy specifying stable versus experimental interfaces and deprecation lifetimes is still to come; the release notes say so plainly.

Third, the interface is cleaned once, now. Flags, choice values and environment variables deprecated during 0.5 are removed, and using one stops startup with an error naming its replacement. `--disable-cuda-graph` becomes `--disable-decode-cuda-graph --disable-prefill-cuda-graph`. `--dp-size <N> --enable-dp-attention` becomes `--attn-dp-size <N>`. Tool-call parser names `qwen25` and `glm45` become `qwen` and `glm`. The legacy `SGL_` environment prefix stops startup. PD multiplexing is removed with its flags. The `--moe-runner-backend triton_kernel` path is removed, so `auto` now resolves differently for some gpt-oss configurations — a behavior change hiding inside a removal.

<figure>
  <div class="fighead"><span class="figno">FIG.01</span><span>FAIL FAST VS SILENT</span><span>0.5 → 1.0</span></div>
  <svg viewBox="0 0 760 220" role="img" aria-label="Fail fast versus silent override">
    <path class="fg" d="M0 60 h760 M0 120 h760 M0 180 h760"/>
    <rect class="fa" x="60" y="140" width="620" height="16" opacity="0.9"/>
    <rect class="fa" x="60" y="90" width="430" height="16" opacity="0.45"/>
    <rect class="fa" x="60" y="40" width="240" height="16" opacity="0.2"/>
    <text class="ft" x="60" y="132">1.0 — REJECTED AT STARTUP, SETTING NAMED</text>
    <text class="ft" x="60" y="82">0.5 — ADJUSTED OR IGNORED, WARNING ONLY</text>
    <text class="ft" x="60" y="32">COST MOVES FROM PRODUCTION TO THE CHANGE WINDOW</text>
  </svg>
  <figcaption><span class="figno">FIG.01 //</span> Fail-fast is an operational feature. The failure still happens; it happens where you can see it.</figcaption>
</figure>

The security-relevant change is administrative. Weight updates, LoRA load/unload, profiling, `/set_internal_state`, `/configure_logging`, `/pause_generation`, `/pd_role_switch` and HiCache storage controls now return 403 unless the server starts with `--admin-api-key` (or `SGLANG_ADMIN_API_KEY`), and accept only that key. `--api-key` alone no longer unlocks them. `/flush_cache` and `/abort_request` are unchanged. For an operator, this is a credential split to plan: the key your applications hold and the key your platform team holds are now different objects, and any automation that profiled or hot-swapped LoRA adapters with the serving key breaks until it is re-credentialed. That is the correct direction. It is still a break.

The serving stack consolidates around one router. sgl-router 0.1.0, a Rust router covering prefill/decode-disaggregated deployments, replaces the legacy sgl-model-gateway, which is removed from the repository. The notes are honest about the gap: some gateway features are not yet available in sgl-router, and the deprecated `data_parallel_rank` request field is removed in favor of `routed_dp_rank`. If your routing layer was the gateway, 1.0 is a migration, not an upgrade. Kernel packaging also splits: FA3 and FlashMLA ship as separate wheels (`sgl-fa3`, `sgl-flash-mla`), `sglang-kernel` no longer bundles `triton_kernels`, and `flash-attn-4` is no longer installed by default. Air-gapped mirrors and pinned wheel sets need updating before the image pull, not after.

On NVIDIA, the PyPI package needs a CUDA 13 driver and a CUDA toolkit 13.0 or newer on the system; the Docker images need only the driver. That sentence decides upgrade order across a fleet: driver branch first, engine second, per site.

Performance, project-reported: up to 59% more throughput per GPU for DeepSeek-V4.1-Flash prefill/decode serving on GB300 under agentic multi-turn traffic; first token 36–49% sooner on 4x B300 with long shared prefixes; Qwen3-235B FP8 at TP4 on MI325X more than doubling low-concurrency output throughput; Gemma-4 on H200 holding twice as many KV tokens in opt-in FP8 cache for up to 25% more output throughput; multi-LoRA with pipeline parallelism at 5.6x output throughput on Llama-3.1-70B across 2x H200. Useful signals about where the work went — prefix reuse, agentic traces, cache density. None of them is a telco workload, and none transfers to your model, context length and batch shape without measurement. Paged Experts paging a 167 GB DeepSeek-V4-Flash checkpoint from disk at about 14 tok/s on one 16 GB consumer GPU with 62 GB of RAM is a capacity demonstration, not a serving configuration for a network function.

Reliability fixes worth noting for agent workloads: speculative decoding near the context length no longer writes into another request's entry; repeated memory release/resume requests no longer stop the scheduler; every tool-call parser is now tested at streaming chunk boundaries, with a few parsers still carrying known gaps. Tool calls are the agent control surface. A parser that drops or merges a call mid-stream is not a cosmetic bug.

## vLLM 0.35: the image is the breaking change

vLLM v0.35.0 — 1,709 commits from 571 contributors — breaks differently. The headline is not a flag. It is the container.

All release Docker images (CUDA, ROCm, XPU, CPU) move from Python 3.12 to Python 3.14 by default. The release notes state the consequence directly: rebuild or update any custom Python 3.12 extensions or site-packages mounted into release containers. The default CUDA build moves from 13.0 to 13.2.1 with FlashInfer 0.7.6.post1. ROCm images and wheels move to ROCm 10.1, the `rocm101` wheels target Python 3.14 only, and ROCm 10.1 removes `rocm-smi_lib` — check any host tooling that scraped it. Pinned dependencies move with it: `transformers >= 5.16.1, < 5.26.0`, `xgrammar==0.2.9`, `compressed-tensors==0.20.1`, `flashinfer-python==0.7.6.post1`.

For a telco platform team, this is the whole audit in one paragraph. Custom kernels, observability agents, tokenizer plugins and policy hooks compiled or vendored for 3.12 do not fail at pull time. They fail at import, in the change window, on the site with the oldest driver. Rebuild the layer stack against 3.14 in CI before any site sees the tag, and verify the CUDA driver branch per node pool against the 13.2 build.

Removals are explicit. Mamba1 models and kernels are gone (`MambaForCausalLM`, `FalconMambaForCausalLM`, `JambaForCausalLM`, the `MAMBA1` backend, `selective_scan_fwd`, the Jamba tool parser). DBRX, TeleChat2/3, TeleFLM, OpenPangu-VL and `JinaEmbeddingsV5Model` are removed. The `lm-format-enforcer` structured-outputs backend is removed — relevant if your agent guardrails depend on grammar-constrained output; multiple structured-output backends on one server under `backend=auto` is the replacement path, and it needs revalidation against your schemas. Flags `--mamba-cache-mode`, `--log-config-file`, `indexer_tp_shard_min_rows` and `--disable-cascade-attn` are removed. Embedding and `lm_head` LoRA wrapping is now opt-in via `--lora-enable-vocab-modules`; adapter serving that relied on the old default changes behavior silently unless the flag is added. Legacy `grpc_server`, `api_server` and `run_batch` entrypoints and the TorchAO quantization backend are deprecated for removal in v0.37.0 — two releases of runway, which at this cadence is weeks, not quarters.

Defaults flip without any command-line change. Copy-engine pipeline-parallel transport over NVLink is on by default. `flashinfer_nvlink_one_sided` all2all is on by default on Blackwell and Rubin. `--renderer-num-workers` defaults to 4 for online serving. GLM-5.3-Flash enables its `latency_specialized` decode by default on GB300. Each is individually reasonable; together they mean the same launch command is not the same system. Pin or explicitly set the defaults you depend on, or accept that your capacity model was measured on a different configuration.

The security item is the reason not to defer indefinitely. The release carries 24 security PRs, including a fix for an auth-middleware `--root-path` bypass. If you front vLLM with a path prefix — the normal pattern behind an API gateway or an ingress that strips a tenant or site prefix — and rely on the built-in `--api-key`, this fix is the upgrade justification. The same release adds `/health_generate`, a generation readiness endpoint in both Python and Rust frontends: readiness that proves the model generates, not merely that the process listens. For Kubernetes rollouts at edge sites, that is the difference between a pod that is up and a service that answers.

Performance, project-reported: GLM-5.3-Flash `latency_specialized` on GB300 at +27.0% end-to-end throughput, with further +4.2% and +8.7% items on GB300 and Hopper; Qwen4Exp Blackwell FP8 at 2.63x decode/verify; DeepSeek-V4.1 support extended to A100 (SM80) and H100 (SM90) — the last one matters for telco fleets, where H100/A100 estates are the installed base, not GB300. New model support (Kimi K3.1 Pro, Tencent HY4, Inkling 2, Nemotron Shortcut, LFM3-Omni) is a menu, not a mandate. Model churn is not a reason to move a production pin.

## What this means on-premise

Read together, the two releases describe the same maturation from opposite ends. SGLang is formalizing its contract: fail fast, deprecate before removal, split admin credentials, label experimental surfaces. vLLM is moving its substrate: Python, CUDA, ROCm, pinned dependencies, default transports. One breaks your launch command loudly. The other breaks your container quietly. Loud is better.

<figure>
  <div class="fighead"><span class="figno">FIG.02</span><span>UPGRADE BLAST RADIUS</span><span>CHECK BEFORE PULL</span></div>
  <svg viewBox="0 0 760 260" role="img" aria-label="Upgrade blast radius">
    <path class="fg" d="M0 52 h760 M0 104 h760 M0 156 h760 M0 208 h760"/>
    <text class="ft" x="60" y="40">DRIVER BRANCH — CUDA 13 / 13.2, ROCm 10.1, PER SITE</text>
    <text class="ft" x="60" y="92">CONTAINER — PYTHON 3.14, CUSTOM EXTENSIONS REBUILT</text>
    <text class="ft" x="60" y="144">LAUNCH — REMOVED FLAGS, RENAMED PARSERS, NEW DEFAULTS</text>
    <text class="ft" x="60" y="196">CREDENTIALS — ADMIN KEY SPLIT, ROOT-PATH AUTH FIX</text>
    <text class="ft" x="60" y="248">ROUTING — GATEWAY REMOVED, STRUCTURED-OUTPUT BACKEND GONE</text>
  </svg>
  <figcaption><span class="figno">FIG.02 //</span> Five layers, two releases, four days. Audit in this order; the engine is the last thing that changes.</figcaption>
</figure>

The operator checklist, in order:

1. **Drivers first.** CUDA 13 for SGLang 1.0 PyPI installs, CUDA 13.2.1 build for vLLM 0.35 images, ROCm 10.1 on AMD. Inventory per site; edge and RAN-adjacent pools lag core.
2. **Rebuild the container stack.** Python 3.14 extensions, split kernel wheels (`sgl-fa3`, `sgl-flash-mla`), no default `flash-attn-4`. Test imports in CI, not on site.
3. **Diff the launch command.** Removed flags fail SGLang startup with the replacement named — use that. vLLM removals and flipped defaults need a manual diff against your Helm values.
4. **Split credentials.** SGLang admin routes need `--admin-api-key`; serving keys no longer unlock them. vLLM `--root-path` deployments get the auth bypass fix — prioritize those sites.
5. **Migrate routing and guardrails.** sgl-model-gateway is removed; some features are not yet in sgl-router. `lm-format-enforcer` is removed; revalidate structured outputs on the replacement backend with your actual schemas.
6. **Re-measure, do not inherit.** Every throughput figure in both notes is model-, hardware- and workload-specific. Your prefix-sharing pattern, context length and concurrency decide what you get. Long shared prefixes and agentic multi-turn traces are where SGLang reports its gains; if your traffic is short single-turn classification, expect a different number.

Against the [Inference and Deployment](https://github.com/Epoch314/awesome-telco-ai#inference-and-deployment) map: the entries stand. vLLM and SGLang remain the inference engines; llm-d and Dynamo remain the orchestration layer above them. What changes is the operating note attached to each entry — version pins are now load-bearing, and an unpinned `latest` tag in a telco deployment is an unreviewed change window. The map lists tools. This article is the dated evidence layer under two of them.

Inference is placement. Upgrades are placement too: which site, which driver, which failure domain absorbs the break first. Pull deliberately.

## Sources

- SGLang v1.0.0 release notes, 4 December 2026: https://github.com/sgl-project/sglang/releases/tag/v1.0.0
- vLLM v0.35.0 release notes, 8 December 2026: https://github.com/vllm-project/vllm/releases/tag/v0.35.0
- Awesome Telco AI, Inference and Deployment: https://github.com/Epoch314/awesome-telco-ai#inference-and-deployment
- Inference is placement (Agent Control Plane, part 3): https://epoch314.github.io/articles/agent-control-plane-3-inference-placement
