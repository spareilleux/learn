---
title: "Covariance and projected ellipses"
sidebar:
  order: 2
  label: "Covariance and projected ellipses"
---

## Idea

For a rotated ellipsoid, Σ = R diag(sx²,sy²,sz²)Rᵀ. For a pinhole camera in a small neighborhood, project with the Jacobian J: Σ₂ = JΣJᵀ. At the optical axis, focal length f and depth z give screen scale f/z. This is local linearization, not an exact projection everywhere.

<img src="../../gaussian-splatting-lab/en-02.svg" alt="1. A 3D particle becomes a soft ellipse" loading="lazy">

*Illustrative diagram only, not native GPU evidence.* [Open the interactive visual lab](../../gaussian-splatting-lab/en.html)

## Example

```csharp
using System;

double f = 800, z = 20, sx = 0.1, sy = 0.2;
double px = f / z * sx, py = f / z * sy;
Console.WriteLine($"{px}, {py}");
```

**Expected mathematical result:** 4 px, 8 px.

**Observed C# output on Windows (invariant culture):** `4, 8`

## Exercise 1

Double z. What are the axes?

<details>
<summary>Solution</summary>

2 and 4 px.

</details>

## Exercise 2

What is the screen variance along x originally?

<details>
<summary>Solution</summary>

4²=16 px².

</details>

## Primary sources

- [https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/](https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/)
