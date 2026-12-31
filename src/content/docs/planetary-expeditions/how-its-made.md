---
title: "How Planetary Expeditions is made"
description: "The engineering and collaborative AI methods behind Planetary Expeditions, with clear evidence boundaries."
sidebar:
  order: 1
---


[Project journal](../journal/)

[Back to the project vision](../) · [Watch the historical demonstration](../../demos/#planetary-expeditions)

Earth Expeditions explores how techniques from planetary terrain can transfer to landscapes on Earth. [See the historical Gavarnie nine-view study](../../demos/) · [Public source repository](https://github.com/GuitarAlchemist/earth-expeditions).

## Engineering stack and scientific terrain

The public repository describes a native C#/.NET 11 Vulkan application derived from a BRUTAL experiment. Its initial terrain importer converts orbital elevation products into local coordinates, while the renderer loads small terrain tiles rather than bundling raw missions. The first milestone documents checks for coordinate orientation, missing data, tile joins, shadows and camera behavior. There is also an offline GLSL shader check. A migration toward [Slang](https://docs.shader-slang.org/en/stable/) is a research direction, not a claim of a fully migrated public renderer.

## Hybrid graphics and compact deployment

A possible hybrid approach uses conventional mesh rendering as the source for geometry and visibility, Gaussian splatting to enrich local appearance, and selective ray tracing for additional light interactions. NVIDIA's [Vulkan hybrid Gaussian research sample](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/hybrid_rendering_3d_gaussians/) illustrates why these techniques can complement each other. This is a technology direction to evaluate, not a claim that the public application implements that pipeline or achieves the sample's performance.

The historical two-site video demonstrates a camera-only visual study. It shows a reconstruction of Pangboche and Candor, not photographs, interactive gameplay, a performance benchmark or an observed physical event. Illustrative details such as rocks, soil grain, lighting and sky should not be interpreted as measured geology.

The second research question is deployment size. Rather than distribute vast amounts of handcrafted detail, investigate compact tile recipes, compressed textures and deterministic seeds, material generation on demand, and small learned models that might restore plausible fine detail. The rendering geometry and scientific data remain separate. Measure cold-start cost, disk size, memory, temporal stability, image quality and frame-time percentiles against an analytic baseline. These are proposed or experimental techniques; no final compression ratio or speedup is asserted.

## Collaborative AI and experimental tools

[IX](https://github.com/GuitarAlchemist/ix) provides an algorithmic and governance ecosystem with a pipeline/DAG executor. An experimental use is to orchestrate comparable micro-model trials: freeze the input hashes and held-out views, run baseline and candidate separately, compare their receipts under predeclared thresholds, and produce an explicit human-review verdict. This is an orchestration proposal, not proof that IX-Pipelines is integrated with the published renderer. Blood and Rattle are separate research tracks for bounded calculations or rule/contract experiments. Execution of those tracks in the public Planetary renderer is NOT_RUN; no language interop or formal certification is claimed.

Development conversations use ChatGPT Dots (Gaia) and Claude/Duet as collaborators: clarify a goal, propose a small change, review it independently and examine the evidence before accepting it. Human judgement remains the final authority over scope and release. Conversational voice can be useful during that collaboration; controlling robots through speech, mapping intent safely and recognizing commands in both English and French are additional simulation research goals, not published gameplay capabilities.

BRUTAL is the native graphics foundation. Delta is a complementary, human-centered conversational-interaction direction: make questions, explanations, visual exploration and test evidence accessible in one experience. A shipped BRUTAL/Delta integration is not established.

## Learn and Streeling University

Learn connects these strands: mathematics for graphics, shader programming, Gaussian splatting, software architecture, data provenance, collaborative AI and reproducible testing. A good beginner experiment explains one principle visually, implements a small example, measures it independently and records the limitations. That process matters more than an unverified impressive screenshot.

[Streeling University](../../streeling/) is the knowledge layer of Demerzel, organized into AI-authored research departments. Its curriculum is a valuable map of concepts, but the university labels its generated modules as not yet independently reviewed or machine-tested. Pair a theory module with a small practical test; do not treat its presence as an execution receipt.

| Topic | Practical course in Learn | Streeling theory |
|---|---|---|
| Rendering and visual intuition | [Three.js](../../threejs/) and [C# for beginners](../../csharp-beginner/) | [Visual Computing](../../streeling/visual-computing/) |
| Geometric modelling and motion | [Advanced C#](../../csharp-advanced/) | [Physics](../../streeling/physics/) and [Computer Science](../../streeling/computer-science/) |
| Compact representations and micro-models | [Rust for C# and Java developers](../../rust-for-csharp-java/) | [Information Theory](../../streeling/information-theory/) and [IX Research](../../streeling/ix-research/) |
| Orchestration, feedback and resource coordination | [Petri nets](../../petri-nets/) and [GitHub Actions](../../github-actions/) | [Cybernetics](../../streeling/cybernetics/) and [Network Science](../../streeling/network-science/) |
| Collaborative development and independent review | [Agentic coding](../../agentic-coding/) and [Claude Duet & ChatGPT Dots](../../duet-dots/) | [Computer Science](../../streeling/computer-science/) |

## What is actually demonstrated

The same historical demonstration, with its attribution and rights limits, is linked from the vision page. [Read the product and vision](../)
