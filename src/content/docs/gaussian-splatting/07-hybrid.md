---
title: "Hybrid and billboard ray tracing"
sidebar:
  order: 7
  label: "Hybrid and billboard ray tracing"
---

## Idea

VK3DGHR combines raster primary visibility and selected ray-traced queries, such as secondary lighting. The sample billboard option evaluates a camera-facing primitive for primary rays to align raster and ray-traced appearance; secondary rays retain ellipsoid evaluation. Availability is specific to the NVIDIA sample.

### Billboard mode availability

| Geometry | All/pass | Stochastic pass | Stochastic any-hit |
|---|---|---|---|
| AABB | Yes | Yes | Yes |
| Icosahedron | No | No | Yes |
| Sphere | No | No | Yes |

## Example

```csharp
using System;

bool primary = true, billboardEnabled = true;
Console.WriteLine(primary && billboardEnabled ? "billboard" : "ellipsoid");
```

**Expected mathematical result:** billboard.

**Observed C# output on Windows (invariant culture):** `billboard`

## Exercise 1

Set primary=false. Which representation?

<details>
<summary>Solution</summary>

Ellipsoid.

</details>

## Exercise 2

Can the sphere use billboard evaluation with deterministic all/pass in this sample?

<details>
<summary>Solution</summary>

No; billboard evaluation for the sphere is available for stochastic any-hit only.

</details>

## Primary sources

- [https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/billboard_ray_tracing/#availability](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/billboard_ray_tracing/#availability)
- [https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/hybrid_rendering_3d_gaussians/](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/hybrid_rendering_3d_gaussians/)
