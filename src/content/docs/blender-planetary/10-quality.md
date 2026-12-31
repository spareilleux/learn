---
title: "A reproducible asset-review workflow"
sidebar:
  order: 10
---

## Concept

[Blender](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) — The aim is quality, not a pretty screenshot alone. Asset authority includes source, rights and version; visual appearance, collision/physics, and performance are different gates. Planetary's historical Mars clip shows actual camera-only Vulkan rendering; it does not prove Blender made every asset, current gameplay or physical motion. Gavarnie's nine-view study was a historical software render, not native RTX. The lessons teach an analogous original workflow, not extraction of project models.

<img src="../../blender-visuals/en-10-quality.svg" alt="Original teaching diagram, not a screenshot: A reproducible asset-review workflow" loading="lazy">

*Original teaching diagram, not a screenshot.*

## Step by step

1. Create a one-page handoff with source (.blend), export (.glb), version of Blender, author/license, exact units and axes, intended LOD, clip names, and a checksum.
2. Freeze camera/light/resolution, compare A and B from near, far and zoom views.
3. Record measured file size, triangles, load memory and frame timing only when actually observed.
4. Mark missing proof NOT_RUN; independent reviewer can accept or refuse within scope.
5. Keep original and rollback copy.
6. For the project next step compare Blender-built geometry with BRUTAL's Slang/Vulkan procedural materials; do not infer native compatibility merely from Blender.

## Worked example (expected, not measured)

A candidate going from 12 MiB to 6 MiB is a 50% file-size reduction, but not proof of VRAM savings or appearance parity. Record evidence separately.

## Exercises

1. One prettier frame but broken zoom and animation: accept?

<details>
<summary>Solution 1</summary>

No, if zoom and animation are required; preserve prior asset.

</details>

2. Which claims may a camera-only historical render support?

<details>
<summary>Solution 2</summary>

Only rendered appearance and camera-observed scene for that exact configuration, not live performance, locomotion or science.

</details>

## From our real workflow

The public [terrain-reconstruction Blender experiment](https://github.com/GuitarAlchemist/planetary-expeditions/blob/71c99e909db11be0bbab85086080ae379a1150c3/experiments/photo-decomposition/proto-sol3-render-blender.py) makes an editable mesh from sampled data and sets up an approximate calibrated camera with illustrative light and neutral material. Inspect the source: it distinguishes camera/mesh inputs from assumed lighting. The [fictional robot experiment](https://github.com/GuitarAlchemist/planetary-expeditions/blob/71c99e909db11be0bbab85086080ae379a1150c3/experiments/fictional-robots/README.md) instead documents authoring and conversion of evaluated parts to an engine format. Two different authoring pipelines, one need for provenance and independent validation. These pinned public sources were read, not executed during this course.

## Official reference

- [A reproducible asset-review workflow](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)


[See actual project demos (historical captures with their own credits and scope)](../../demos/)

[Back to mission](../) · [Previous lesson](../09-lod/) · [Journal](../journal/)
