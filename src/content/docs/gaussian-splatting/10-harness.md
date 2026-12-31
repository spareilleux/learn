---
title: "A reproducible quality harness"
sidebar:
  order: 10
  label: "A reproducible quality harness"
---

## Idea

Compare identical camera paths, zooms, seeds, time and exposure across baseline, raster splats and hybrid. Keep unseen views; report frame-time percentiles, peak VRAM, disk bytes, temporal jitter and reference-image discrepancies separately. Accept only on predeclared criteria, including fallback parity and licenses. No visual score proves geology or collision.

## Example

```csharp
using System;

double frameMs = 20, budgetMs = 1000.0 / 60;
bool passes = double.IsFinite(frameMs) && frameMs <= budgetMs;
Console.WriteLine(passes);
```

**Expected mathematical result:** False (20 ms = 50 FPS; 60 FPS budget ≈16.67 ms).

**Observed C# output on Windows (invariant culture):** `False`

## Exercise 1

Use 12 ms. Does the simple budget pass?

<details>
<summary>Solution</summary>

True; 83.3 FPS equivalent, not a measured benchmark.

</details>

## Exercise 2

Should synthetic details be identified as measurements?

<details>
<summary>Solution</summary>

No; document origin, licenses and whether measured or invented.

</details>

## Primary sources

- [https://github.com/nvpro-samples/vk_gaussian_splatting](https://github.com/nvpro-samples/vk_gaussian_splatting)
- [https://learn.microsoft.com/dotnet/api/system.double.isfinite](https://learn.microsoft.com/dotnet/api/system.double.isfinite)
