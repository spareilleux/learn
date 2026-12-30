---
title: "5 - Rendering, levels of detail and compression"
description: "Rendering, levels of detail and compression"
sidebar:
  order: 5
---

## Concept

Geometry provides measurable structure; rasterisation, ray tracing and Gaussian splats address different visual costs. Mipmaps and LOD choose appropriate sampling and detail. Lossless compression preserves bytes but does not guarantee lower GPU memory use.

## Example

A tile has 64 MB of raw data, 12 MB compressed, or a 1 MB recipe that regenerates a different 64 MB tile. See [hybrid Gaussian rendering](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/hybrid_rendering_3d_gaussians/) and [Zstandard](https://meta.github.io/zstd/).

## Exercise

Which size matters for download, loading and rendering? Identify one LOD artifact and its test.

<details>
<summary>Solution</summary>

Record package bytes, decompression time, peak residency and visual error separately. A recipe is not lossless unless reconstructed bytes match; a visible transition seam needs fixed-camera near/far comparison. Keep geometry/contact separate from a visual approximation.

</details>

## Further reading

- [three.js](../../threejs/)

[Learning journal](../journal/)
