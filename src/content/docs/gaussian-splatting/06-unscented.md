---
title: "Nonlinear projection: VK3DGUT"
sidebar:
  order: 6
  label: "Nonlinear projection: VK3DGUT"
---

## Idea

The unscented transform evaluates selected sigma points through a nonlinear function, estimating transformed moments. VK3DGUT uses this approach for nonlinear camera projection; it is not an exact integral or a ray tracer. Sigma points below are a one-dimensional teaching example only.

## Example

```csharp
using System;

double Transform(double x) => x * x;
double estimate = (Transform(1) + Transform(3)) / 2;
Console.WriteLine(estimate);
```

**Expected mathematical result:** 5; transform of center 2 is 4.

**Observed C# output on Windows (invariant culture):** `5`

## Exercise 1

Use points 0 and 4. What estimate?

<details>
<summary>Solution</summary>

(0+16)/2=8.

</details>

## Exercise 2

Why is evaluating only the center misleading?

<details>
<summary>Solution</summary>

Nonlinear transforms generally do not commute with averaging.

</details>

## Primary sources

- [https://research.nvidia.com/labs/toronto-ai/3DGUT/](https://research.nvidia.com/labs/toronto-ai/3DGUT/)
