---
title: "Composable geometry: Lego-style blocks"
sidebar:
  order: 3
---

## What you will learn

Think in reusable geometric recipes rather than monolithic assets. Each brick defines local bounds, material, attachment points, deterministic parameters and mesh identity. Compose parent and child transforms in a documented convention. Rotation and scale do not commute; our exercise is translation-only. Lego-style means a design pattern, not LEGO products or assets.

<img src="../../brutal-graphics-lab/en/03.svg" alt="Original diagram, not engine screenshot: Recipe → Local transform → Parent transform → Instance → Mesh / proxy" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principle and design

Separate placement from view-dependent geometry: instances share meshes, each carries transform and material variation. Stable semantic IDs across LODs; cache by recipe version and parameters, not filename. Mesh simplification is not collision authority. Distinguish measured object positions from procedural detail.

## Public project case

GA BRUTAL source evaluation describes F# Lego library/CLI referenced by HallSlice and Colossus. Source extraction is not fresh RTX proof or deployment. Planetary public renderer is adapted from HallSlice. No private source or excluded assets are copied.

## Original CPU miniature (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
var pieces=new[]{(localX:2,parentX:10),(localX:-1,parentX:10)};
foreach(var p in pieces) Console.WriteLine(p.localX+p.parentX);
```

Expected analytical output, not observed:

```text
12
9
```

## Exercise

Parent X=10, child offsets 2 and -1: world positions? With rotation, just add?

<details>
<summary>Solution</summary>

12 and 9. With rotation transform local child position using parent rotation before translation; test asymmetric reference point.

</details>

## Primary sources

- [GA BRUTAL source evaluation](https://github.com/GuitarAlchemist/ga-brutal)
- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)
- [BRUTAL upstream framework](https://github.com/ahwootech/BRUTAL)

[Course start](../) · [Next lesson](../04-camera-scope-telemetry/)
