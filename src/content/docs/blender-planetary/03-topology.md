---
title: "Topology and modeling"
sidebar:
  order: 3
---

## Concept

[Blender](https://docs.blender.org/manual/en/5.0/modeling/meshes/structure.html) — Topology is the arrangement of connections, separate from the overall shape. Good edge loops help deformation and editing; long thin triangles and inconsistent normals can cause trouble. Hard-surface objects often use controlled bevels rather than smooth shading everywhere.

<img src="../../blender-visuals/en-03-topology.svg" alt="Original teaching diagram, not a screenshot: Topology and modeling" loading="lazy">

*Original teaching diagram, not a screenshot.*

## Step by step

1. Make a duplicate marker for a housing.
2. In Edit Mode select outer edges and bevel with Ctrl+B, use a modest width and 2 or 3 segments, then inspect the outline.
3. Try one extra loop cut (Ctrl+R) only where the shape needs it.
4. Compare shade flat/smooth and inspect face orientation; recalculate outward (Shift+N) on the closed housing.
5. Keep a separate collision-proxy concept: no physical test implied.

## Worked example (expected, not measured)

For a closed cube, V−E+F = 8−12+6 = 2. This Euler characteristic is a useful sanity check for a sphere-like closed surface; not a complete mesh validator.

## Exercises

1. Would increasing bevel segments always be a good idea?

<details>
<summary>Solution 1</summary>

No: more geometry can cost memory and frame time; compare projected edges.

</details>

2. Why check face orientation?

<details>
<summary>Solution 2</summary>

Reversed normals can cause wrong lighting or backface culling.

</details>

## Official reference

- [Topology and modeling](https://docs.blender.org/manual/en/5.0/modeling/meshes/structure.html)


[Back to mission](../) · [Previous lesson](../02-transform/) · [Next lesson](../04-uv/)
