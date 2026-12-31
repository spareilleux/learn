---
title: "Gaussian splatting with C# - Mission"
sidebar:
  order: 0
  label: "Mission"
---

## Mission

Build a small renderer laboratory: explain the math, then compare raster, ray and hybrid techniques on an identical scene. Only basic C# and algebra are required; GPU programming is optional.

Try the exercises before opening the solutions. Examples are original C# sources. Ten exact programs compiled and ran on Windows (.NET SDK 10.0.116, runtime 10.0.16); GPU and other OS execution remain NOT_RUN. Each source file is independent.

## Prerequisites

Basic C# and algebra; no GPU needed.

## Outline

- [From world to Gaussian splats](./01-world-to-splats/)
- [Covariance and projected ellipses](./02-covariance/)
- [Opacity and compositing](./03-alpha/)
- [Rasterization: VK3DGSR](./04-raster/)
- [Ray tracing: VK3DGRT](./05-ray/)
- [Nonlinear projection: VK3DGUT](./06-unscented/)
- [Hybrid and billboard ray tracing](./07-hybrid/)
- [Stochastic transparency and lighting](./08-stochastic-lighting/)
- [Adaptive LOD and compact recipes](./09-lod-recipes/)
- [A reproducible quality harness](./10-harness/)

## Resources

- [Journal](./journal/)
- [NVIDIA Vulkan Gaussian Splatting](https://nvpro-samples.github.io/vk_gaussian_splatting/)
- [3D Gaussian Splatting](https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/)

## Open the interactive visual lab

This visual laboratory is a simplified explanation, not a Vulkan renderer, RTX capture, terrain measurement, or benchmark. Change one value at a time and predict what will happen.

[Open the interactive visual lab](../gaussian-splatting-lab/en.html)
