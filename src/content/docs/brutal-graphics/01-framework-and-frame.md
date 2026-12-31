---
title: "Framework, engine and frame ownership"
sidebar:
  order: 1
---

## What you will learn

BRUTAL supplies native interop, math, memory, concurrency and Vulkan bindings. It does not supply a general renderer, scene graph or editor. The application chooses simulation state, pipeline structure and resource lifetimes. Vulkan requires explicit surface/device, queue, swapchain, image views, depth attachments and pipelines. Choose capabilities first.

<img src="../../brutal-graphics-lab/en/01.svg" alt="Original diagram, not engine screenshot: Input → Snapshot → Acquire / wait → Record → Submit / present" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principle and design

Snapshot state, acquire an image, wait for the frame slot if still in use, prepare resources, record commands, submit, present. Swapchain image index and frame-slot index are different. A fence allows recycling only after submitted work completes; acquire/present semaphores and barriers are separate dependencies. The miniature models slot retirement, not real synchronization.

## Public project case

The official samples provide window and triangle examples. Planetary’s public synthetic hot-reload scene changes the sun/marker without moving the camera; invalid edits retain the last valid state. Compilation is not runtime proof.

## Original CPU miniature (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
var submitted = new[]{10,11};
var completed = new[]{10,9};
for(int i=0;i<submitted.Length;i++)
    Console.WriteLine(completed[i]>=submitted[i]?"reuse":"wait");
```

Expected analytical output, not observed:

```text
reuse
wait
```

## Exercise

Which slot can be reused? If both complete, is that sufficient to present?

<details>
<summary>Solution</summary>

Only slot 0. Both can retire after completion, but actual semaphores, image acquisition and validation remain necessary.

</details>

## Primary sources

- [BRUTAL upstream framework](https://github.com/ahwootech/BRUTAL)
- [BRUTAL samples](https://github.com/ahwootech/BRUTAL/blob/main/samples/README.md)
- [Khronos Vulkan swapchain tutorial](https://docs.vulkan.org/tutorial/latest/03_Drawing_a_triangle/01_Presentation/01_Swap_chain.html)

[BRUTAL upstream licence](https://github.com/ahwootech/BRUTAL/blob/main/LICENSE.txt) · [NOTICE](https://github.com/ahwootech/BRUTAL/blob/main/NOTICE.txt).

[Course start](../) · [Next lesson](../02-meshes-and-assets/)
