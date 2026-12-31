---
title: "GPU profiling and reproducible diagnostics"
sidebar:
  order: 7
---

## What you will learn

Frame time is not GPU time. Measure CPU update/record/submit, queue waits, acquisition, GPU passes and display pacing separately. Vulkan timestamps need queue-family valid bits, period, availability, valid placement and wrap handling. Never read unavailable timing as zero. Pass timestamps do not prove screen scanout or end-to-end latency.

<img src="../../brutal-graphics-lab/en/07.svg" alt="Original diagram, not engine screenshot: Pinned scene → CPU time → GPU timestamps → A / B / A → Receipt" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principle and design

Freeze build, driver, resolution, camera, seed, settings, source/scene hashes. Same workload, warmups, randomized A/B/A and median/p95/drop distributions instead of peak FPS. Inspect validation layers and documented RenderDoc captures. Bind frame identity; compare OFF→ON→OFF. Differences outside expected region, stale evidence or unknown data mean HOLD.

## Public project case

Planetary public scripts cover hot reload, resize, shadow, walk, join and terrain-shadow; shader check is offline. Report whether compile, CPU, actual GPU frame, timing or mathematical model. Colossus README also distinguishes historical results from fresh native evidence.

## Original CPU miniature (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
using System.Globalization;
long start=1000,end=7000;double nsPerTick=2;
Console.WriteLine(((end-start)*nsPerTick/1e6).ToString("F3",CultureInfo.InvariantCulture)+" ms");
var ms=new[]{10,11,11,12,50};
Console.WriteLine($"median={ms[2]}, p95={ms[(int)Math.Ceiling(.95*ms.Length)-1]}");
```

Expected analytical output, not observed:

```text
0.012 ms
median=11, p95=50
```

## Exercise

6000 ticks at 2 ns? Why p95=50 for 10,11,11,12,50 with nearest rank?

<details>
<summary>Solution</summary>

12,000 ns = 0.012 ms. Rank ceil(0.95×5)=5 yields 50; median hides spike. Use larger samples and report validity.

</details>

## Primary sources

- [Khronos Vulkan timestamp tutorial](https://docs.vulkan.org/samples/latest/samples/api/timestamp_queries/README.html)
- [Vulkan query specification](https://docs.vulkan.org/spec/latest/chapters/queries.html)
- [BRUTAL samples](https://github.com/ahwootech/BRUTAL/blob/main/samples/README.md)
- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)

[Course start](../) · [Next lesson](../08-hybrid-capstone/)
