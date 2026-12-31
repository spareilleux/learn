---
title: "From world to Gaussian splats"
sidebar:
  order: 1
  label: "From world to Gaussian splats"
---

## Idea

One splat describes a center, covariance (shape and orientation), color and opacity. Photographic reconstruction optimizes many such parameters from calibrated training views, then evaluates on held-out images; procedural generation instead derives them from a seeded recipe. It is not measured geology.

## Example

```csharp
using System;

var s = new Splat(1, 2, 3, 0.5);
Console.WriteLine(s.Alpha);
record Splat(double X, double Y, double Z, double Alpha);
```

**Expected mathematical result:** Alpha = 0.5.

**Observed C# output on Windows (invariant culture):** `0.5`

## Exercise 1

Which values can be generated rather than measured?

<details>
<summary>Solution</summary>

Appearance fields, if labeled illustrative; measured terrain stays separate.

</details>

## Exercise 2

What does α=0 mean?

<details>
<summary>Solution</summary>

No contribution.

</details>

## Primary sources

- [https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/](https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/)
