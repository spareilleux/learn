---
title: "Stochastic transparency and lighting"
sidebar:
  order: 8
  label: "Stochastic transparency and lighting"
---

## Idea

Stochastic transparency samples visibility rather than explicitly summing all layers; alpha 0.25 means an expected quarter of independent Bernoulli decisions. Variance must be measured, especially motion and zoom. Shadows require visibility/transmittance consistent with lighting; baked appearance may not relight correctly.

## Example

```csharp
using System;

double a = 0.25;
int n = 100;
Console.WriteLine($"{n * a}, {Math.Sqrt(n * a * (1 - a)):F2}");
```

**Expected mathematical result:** Expected count 25; standard deviation ≈4.33.

**Observed C# output on Windows (invariant culture):** `25, 4.33`

## Exercise 1

Change n to 400. Expected count and deviation?

<details>
<summary>Solution</summary>

100, √75≈8.66.

</details>

## Exercise 2

Does identical mean imply identical visual stability?

<details>
<summary>Solution</summary>

No; variance and temporal correlation matter.

</details>

## Primary sources

- [https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/stochastic_transparency/](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/stochastic_transparency/)
- [https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/lighting_and_shadows/](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/lighting_and_shadows/)
