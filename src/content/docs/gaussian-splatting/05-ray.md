---
title: "Ray tracing: VK3DGRT"
sidebar:
  order: 5
  label: "Ray tracing: VK3DGRT"
---

## Idea

RTX traversal uses acceleration structures and ray intersection work; rays query volumetric particle responses. It enables secondary visibility queries but can cost substantial build/update, traversal and memory. A ray hit alone does not imply a fully opaque surface.

## Example

```csharp
using System;

double near = 2, far = 7, opaqueDepth = 5;
Console.WriteLine($"{near < opaqueDepth}, {far < opaqueDepth}");
```

**Expected mathematical result:** True, False.

**Observed C# output on Windows (invariant culture):** `True, False`

## Exercise 1

Set opaqueDepth to 1. What passes?

<details>
<summary>Solution</summary>

Neither illustrative hit.

</details>

## Exercise 2

What costs should be measured beyond ray time?

<details>
<summary>Solution</summary>

Acceleration structure memory and build/update time.

</details>

## Primary sources

- [https://research.nvidia.com/labs/toronto-ai/3DGRT/](https://research.nvidia.com/labs/toronto-ai/3DGRT/)
