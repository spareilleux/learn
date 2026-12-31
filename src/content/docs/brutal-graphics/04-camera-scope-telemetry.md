---
title: "Camera, optical scope and telemetry"
sidebar:
  order: 4
---

## What you will learn

A camera has world pose, projection, aspect, near/far policy and input owner. A local floating origin improves large-world precision but should not move the player. Zoom narrows field of view or uses a stated optical model, not teleportation. Save and exactly restore the prior camera pose.

<img src="../../brutal-graphics-lab/en/04.svg" alt="Original diagram, not engine screenshot: Input owner → Camera pose → World ray → Hit / miss → Same-frame HUD" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principle and design

Cast one world ray through the view direction. Bearing, elevation and range must belong to the same ray and world revision; a sky-only ray has unknown range. Scope, map, modal and vehicle may compete for keyboard/wheel: route each event once to its owner, and block input on lost focus. Record pose, mode, frame and time source.

## Public project case

Earth Gavarnie’s public README describes scope wheel zoom, exact previous camera restoration, common-ray azimuth/elevation/range and unknown sky range. Planetary public walking view stops at tile edges/no-data; sun edits/resize preserve position. These are descriptions, not new course runtime tests.

## Original CPU miniature (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
foreach(bool scope in new[]{false,true}) Console.WriteLine(scope?"scope":"map");
double? range=null;
Console.WriteLine(range.HasValue?"surface":"unknown range");
```

Expected analytical output, not observed:

```text
map
scope
unknown range
```

## Exercise

Scope active, map visible: who gets the wheel? No terrain hit, what range?

<details>
<summary>Solution</summary>

Scope only in this example; never also zoom map. Range unknown, not zero or far clip. A stale pose or unbound hit cannot prove telemetry.

</details>

## Primary sources

- [Earth Expeditions public source](https://github.com/GuitarAlchemist/earth-expeditions)
- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)
- [Khronos Vulkan swapchain tutorial](https://docs.vulkan.org/tutorial/latest/03_Drawing_a_triangle/01_Presentation/01_Swap_chain.html)

[Course start](../) · [Next lesson](../05-terrain-lod-streaming/)
