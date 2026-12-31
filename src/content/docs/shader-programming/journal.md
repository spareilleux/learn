---
title: "Journal"
description: "Dated experiments and learning notes."
sidebar:
  order: 99
---

## Progress

- [x] [Your first shader](../01-first-shader/)
- [x] [Vertices, fragments and interpolation](../02-triangle-pipeline/)
- [x] [Coordinate spaces, matrices and normals](../03-spaces-and-transforms/)
- [x] [Textures, samplers and descriptor ABI](../04-resources-and-abi/)
- [x] [Lighting, color and physically based materials](../05-light-and-materials/)
- [x] [Procedural materials, LOD and antialiasing](../06-procedural-terrain/)
- [x] [Compute shaders and synchronization](../07-compute-and-synchronization/)
- [x] [Wire shaders into Vulkan safely](../08-vulkan-integration/)
- [x] [Migrate GLSL to Slang by proving parity](../09-migration-and-validation/)
- [x] [Capstone: a reproducible terrain material](../10-terrain-capstone/)
- [x] Offline examples compiled and limited structural reflection
- [ ] Standalone GLSL/SPIR-V validators and native GPU execution

## Experiments

| Question | Hypothesis before check | Result | Verdict |
|---|---|---|---|
| Can both source languages compile offline? | Every chosen equivalent stage should compile. | 24 positive stages/ABI checks, 1 negative; see code receipt. | Confirmed for tested files. |
| Can equivalent sampling require different layouts? | Separate and combined samplers differ. | Slang (1,0),(1,1); GLSL combined (1,0). | Confirmed structurally. |
| Do migration fixes guarantee 60 FPS? | Compilation is insufficient. | No GPU timestamps. | Unmeasured. |

## 2026-12-30 - Offline shader lab and limits of a green compiler

Created ten lessons and code examples. Existing Windows slangc 2026.24.2 compiled 24 positive cases; intentionally undefined identifier was rejected with E30015. The first experiment exposed a GLSL-frontend limitation: separate sampler spelling was rejected. We retained the source as an optional independent glslang test and added the combined case to demonstrate a real descriptor difference. For a 2D array the reflected dimensionality signaled an array unlike the 2D example. Matrix listing differed in multiplication operation, so cross-language vertex result tests remain required. All are offline source and binary structure evidence, not real pixels. See [original code and receipt](https://github.com/spareilleux/learn/tree/main/code/shader-programming).

A separate terrain-rendering migration inspired by landscapes such as the Cirque de Gavarnie motivated small shader families with pinned interfaces before judging images. This course uses synthetic colors and geometry; no place imagery, private engine asset, benchmark or unpublished project operation is reproduced. The next entry should record independent A/B/A and actual timing only after they exist.

## To verify

- Standalone glslangValidator and spirv-val; separate sampler source; multiple OS replay.
- Native Vulkan shader modules, matrix result, descriptors, synchronization, actual frame/timing.
- A/B/A on matched deterministic settings; image quality and performance.

## Open questions

- Which common host sample can exercise all resource layouts without inventing a second renderer?
- Which image difference threshold is meaningful for each family?


## 2026-12-30 — Visual laboratory

Added six illustrated steps and an offline browser lab. The illustrations are generated from simple numerical shapes, not from Vulkan captures or measured terrain.

[Interactive visual lab (no install)](/learn/shader-lab/en/)
