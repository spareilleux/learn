---
title: "Rasterization: VK3DGSR"
sidebar:
  order: 4
  label: "Rasterization: VK3DGSR"
---

## Idea

NVIDIA's raster path projects splats to screen-space footprints and blends them with a suitable ordering. A tile or scissor can restrict work; sorting and overdraw cost grow with visible overlap. Mesh depth, camera, exposure and color conventions must agree.

## Example

```csharp
using System;

var depths = new[] { 12.0, 3.0, 20.0 };
Array.Sort(depths);
Console.WriteLine(string.Join(", ", depths));
```

**Expected mathematical result:** 3, 12, 20 (illustrative center sort; not per-ray correctness).

**Observed C# output on Windows (invariant culture):** `3, 12, 20`

## Exercise 1

Insert depth 1. What is the new order?

<details>
<summary>Solution</summary>

1,3,12,20.

</details>

## Exercise 2

Why is center sorting insufficient for overlapping large splats?

<details>
<summary>Solution</summary>

Their ray-local ordering can differ across pixels.

</details>

## Primary sources

- [https://nvpro-samples.github.io/vk_gaussian_splatting/](https://nvpro-samples.github.io/vk_gaussian_splatting/)
