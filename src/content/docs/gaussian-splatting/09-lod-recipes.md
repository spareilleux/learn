---
title: "Adaptive LOD and compact recipes"
sidebar:
  order: 9
  label: "Adaptive LOD and compact recipes"
---

## Idea

Choose detail using projected footprint, not only world distance. Zoom changes effective focal length; use hysteresis, budget, deterministic seeds and a bounded tile cache. A compact recipe may regenerate appearance locally; its size comparison must count dependencies, cache, cold load and decoder. Preserve measured terrain separately.

<img src="../../gaussian-splatting-lab/en-09.svg" alt="3. Mesh depth and detail budget" loading="lazy">

*Illustrative diagram only, not native GPU evidence.* [Open the interactive visual lab](../../gaussian-splatting-lab/en.html)

## Example

```csharp
using System;

double pixels = 800 * 4.0 / 20 * 0.1;
bool promote = pixels > 8;
Console.WriteLine($"{pixels}, {promote}");
```

**Expected mathematical result:** 16 px, True.

**Observed C# output on Windows (invariant culture):** `16, True`

## Exercise 1

Remove 4× zoom. Promote?

<details>
<summary>Solution</summary>

4 px, False.

</details>

## Exercise 2

Why keep separate enter/exit thresholds?

<details>
<summary>Solution</summary>

Prevent repeated LOD toggles near the boundary.

</details>

## Primary sources

- [https://nvpro-samples.github.io/vk_gaussian_splatting/](https://nvpro-samples.github.io/vk_gaussian_splatting/)
- [https://learn.microsoft.com/dotnet/csharp/fundamentals/types/records](https://learn.microsoft.com/dotnet/csharp/fundamentals/types/records)
