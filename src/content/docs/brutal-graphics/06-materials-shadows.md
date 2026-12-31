---
title: "Materials, shadows and atmospheric depth"
sidebar:
  order: 6
---

## What you will learn

Convincing surfaces require consistent linear lighting, appropriate albedo, normals, roughness and metal response. Geometry contributes silhouette/occlusion; material roughness shapes highlights. Fine terrain grain from world-space noise or triplanar mapping requires filtering at distance; contrast does not replace measured geometry.

<img src="../../brutal-graphics-lab/en/06.svg" alt="Original diagram, not engine screenshot: Albedo / normal → Light direction → Shadow depth → Direct + indirect → Exposure" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principle and design

Shadow mapping renders depth from light, compares receiver depth. Bias trades self-shadow artifacts against detached shadows; cascades/resolution tune near/far detail. Contact shadow, mesh occlusion and shading are separate. Match camera, light, exposure before comparing; a palette is illustrative, not astronomical observation. The miniature omits specular, π normalization, indirect lighting and tone mapping.

## Public project case

Planetary public scaffold tests shadows and terrain joins. Gavarnie distinguishes measured relief, calculated sun/shadows, illustrative limestone tint, water and detail. Improve visibility without changing terrain.

## Original CPU miniature (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
using System.Globalization;
double albedo=0.6,ndotl=0.5;
foreach(int visibility in new[]{1,0})
 Console.WriteLine((albedo*Math.Max(0,ndotl)*visibility).ToString("F2",CultureInfo.InvariantCulture));
```

Expected analytical output, not observed:

```text
0.30
0.00
```

## Exercise

Albedo 0.6, cosine 0.5, visibility 1 then 0: direct contribution? What remains under shadow?

<details>
<summary>Solution</summary>

0.30 and 0.00 toy direct term. Indirect/ambient light can remain. A dark pixel alone does not prove shadow ownership.

</details>

## Primary sources

- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)
- [Earth Expeditions public source](https://github.com/GuitarAlchemist/earth-expeditions)
- [Khronos glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
- [NVIDIA hybrid lighting/shadows](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/lighting_and_shadows/)

[Course start](../) · [Next lesson](../07-gpu-diagnostics/)
