---
title: "BRUTAL for graphics developers"
description: "Build your own C# Vulkan rendering stack"
sidebar:
  order: 0
---

Mission: build a terrain-rendering application conceptually, from resource ownership to reproducible graphics research. Each lesson starts from a real public project technique, explains the boundary, shows an original diagram and a small synthetic C# program, then asks you to solve a problem. The final project designs a hybrid renderer test, not a delivered feature.

<img src="../brutal-graphics-lab/en/01.svg" alt="BRUTAL for graphics developers" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## What the evidence taught us

Planetary’s public importer uses a small terrain tile and its southern neighbor, while the public Gavarnie project separates measured relief from illustrative surface details. This matters because beautiful rendering, valid geometry, collision authority and actual GPU timing are different kinds of evidence. Learn resource lifetimes, provenance, LOD, optics, lighting and the A/B/A diagnostic before any hybrid research.

:::note[Verification status]
This course is SOURCE_READ / NOT_RUN: all eight C# examples are original CPU miniatures with manually calculated expected output; no BRUTAL app, Vulkan device, shader compiler, native GPU, AI model, Blood/Rattle or benchmark was run. Diagrams are illustrations and not screenshots. Upstream public documentation is linked and distinguished from implementation.
:::

## Prerequisites

C# fundamentals, vectors, matrices, elementary graphics. Start with the C# course if these are new; Slang/GLSL and Gaussian splatting have dedicated visual courses. The official BRUTAL README describes .NET 10 and Vulkan 1.3; Planetary/Earth public apps use .NET 11. Use a reviewed compatible SDK and sample/package version, do not assume private builds match upstream.

Related courses: [C# for beginners](../csharp-beginner/), [Shader programming](../shader-programming/), [Gaussian splatting](../gaussian-splatting/).

## Course plan

| # | Course plan |
| --- | --- |
| 1 | [Framework, engine and frame ownership](01-framework-and-frame/) |
| 2 | [Asset import and mesh conventions](02-meshes-and-assets/) |
| 3 | [Composable geometry: Lego-style blocks](03-lego-composition/) |
| 4 | [Camera, optical scope and telemetry](04-camera-scope-telemetry/) |
| 5 | [Terrain tiles, LOD and streaming](05-terrain-lod-streaming/) |
| 6 | [Materials, shadows and atmospheric depth](06-materials-shadows/) |
| 7 | [GPU profiling and reproducible diagnostics](07-gpu-diagnostics/) |
| 8 | [Hybrid meshes, Gaussian splats and research capstone](08-hybrid-capstone/) |

[Progress journal](journal/)

## Source and rights

BRUTAL is copyright (c) 2024 Ahwoo Limited. Link to its MIT-based BRUTAL License v1.0, not a claim of MIT-only or OSI approval. Distributed products must inspect the exact licence, logo, notices and third-party obligations. This course contains original text, diagrams and C# exercises only, no BRUTAL SDK, binary, logo, imported code, models or maps. Public repository visibility is not asset redistribution permission; Earth Expeditions states no licence was chosen for its own code.

- [BRUTAL upstream source](https://github.com/ahwootech/BRUTAL) · [License](https://github.com/ahwootech/BRUTAL/blob/main/LICENSE.txt) · [NOTICE](https://github.com/ahwootech/BRUTAL/blob/main/NOTICE.txt)
- [Planetary third-party notices](https://github.com/GuitarAlchemist/planetary-expeditions/blob/main/THIRD_PARTY.md) · [Earth third-party notices](https://github.com/GuitarAlchemist/earth-expeditions/blob/main/THIRD_PARTY.md)
- [Original course source](https://github.com/spareilleux/learn/tree/main/code/brutal-graphics) (once published).

- [Planetary project journal](../planetary-expeditions/journal/)
