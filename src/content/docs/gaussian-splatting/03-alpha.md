---
title: "Opacity and compositing"
sidebar:
  order: 3
  label: "Opacity and compositing"
---

## Idea

A Gaussian footprint has alpha = a exp(-q/2) where q is squared Mahalanobis distance. Front-to-back composition uses C += T α c and T *= (1-α). Order matters; premultiplied color is already αc. Opaque depth must occlude contributions behind it.

<img src="../../gaussian-splatting-lab/en-03.svg" alt="2. Layer translucent colors in depth order" loading="lazy">

*Illustrative diagram only, not native GPU evidence.* [Open the interactive visual lab](../../gaussian-splatting-lab/en.html)

## Example

```csharp
using System;

double red = 0.5, blue = (1 - 0.5) * 0.5;
double transmittance = (1 - 0.5) * (1 - 0.5);
Console.WriteLine($"{red}, {blue}, {transmittance}");
```

**Expected mathematical result:** (0.5, 0.25, 0.25).

**Observed C# output on Windows (invariant culture):** `0.5, 0.25, 0.25`

## Exercise 1

Reverse red and blue. What changes?

<details>
<summary>Solution</summary>

Red 0.25, blue 0.5; T unchanged at 0.25.

</details>

## Exercise 2

If q=0, what is alpha?

<details>
<summary>Solution</summary>

a.

</details>

## Primary sources

- [https://docs.vulkan.org/spec/latest/chapters/framebuffer.html](https://docs.vulkan.org/spec/latest/chapters/framebuffer.html)
