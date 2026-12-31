---
title: "Hybrid meshes, Gaussian splats and research capstone"
sidebar:
  order: 8
---

## What you will learn

Meshes provide topology, surfaces, depth, stable geometry and collision proxy. Gaussian splats are soft view-dependent radiance primitives from observations or synthesis. Hybrid variants can rasterize primary splats and mesh depth then trace secondary rays. NVIDIA Vulkan sample documents these approaches; this is research reference, not delivered BRUTAL/Planetary implementation.

<img src="../../brutal-graphics-lab/en/08.svg" alt="Original diagram, not engine screenshot: Mesh / depth → Splat / microdetail → Composite → A / B / A → Size + quality + time" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principle and design

Decide ownership of depth, transparency, ordering, lighting, motion vectors and temporal stability. Keep mesh-only baseline, never use AI-generated detail as collision authority. A learned micro-material model needs calibrated paired data, physical footprint, held-out viewpoints and rights; compare analytical baseline with frozen train/test split. Track bytes, VRAM, GPU time, image error, flicker and locality separately.

## Public project case

Capstone proposal: synthetic mesh with three blocks, fixed camera/light and optional Gaussian/material coupon. Pin source/recipe hashes; OFF0/OFF1/A then one B and C; verify pose, restored baseline, localized meaningful delta. Require actual RTX evidence before native claim. Jezero transfer to Gavarnie, Colossus source architecture only; no private assets or actual runs.

## Original CPU miniature (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
int baselineBytes=1000,candidateBytes=500;
int outside=0,insideMeaningful=7;bool restored=true;
Console.WriteLine($"size reduction={(baselineBytes-candidateBytes)*100/baselineBytes}%");
Console.WriteLine(restored&&outside==0&&insideMeaningful>=8?"coupon PASS":"coupon HOLD");
```

Expected analytical output, not observed:

```text
size reduction=50%
coupon HOLD
```

## Exercise

1000→500 bytes, exact restoration, outside changes zero, seven meaningful inside changes (synthetic minimum eight); success?

<details>
<summary>Solution</summary>

50% reduction of toy payload only; coupon HOLD. Neither size nor CPU logic proves quality or GPU speed. Separate rights, evidence and deployment.

</details>

## Primary sources

- [NVIDIA Vulkan hybrid Gaussian renderer](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/hybrid_rendering_3d_gaussians/)
- [NVIDIA hybrid lighting/shadows](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/lighting_and_shadows/)
- [NVIDIA renderer pipeline guide](https://nvpro-samples.github.io/vk_gaussian_splatting/user-guides/renderer-pipelines/)
- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)
- [Earth Expeditions public source](https://github.com/GuitarAlchemist/earth-expeditions)
- [GA BRUTAL source evaluation](https://github.com/GuitarAlchemist/ga-brutal)

[Course start](../)
