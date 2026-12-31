---
title: "Levels of detail and asset budgets"
sidebar:
  order: 9
---

## Concept

[Blender](https://docs.blender.org/manual/en/5.0/modeling/modifiers/generate/decimate.html) — A LOD is a different representation selected for the visible detail. Decimation reduces mesh complexity but may damage silhouette and joints. Screen footprint depends on camera field of view, not distance alone. Keep independent collision/terrain geometry authoritative.

<img src="../../blender-visuals/en-09-lod.svg" alt="Original teaching diagram, not a screenshot: Levels of detail and asset budgets" loading="lazy">

*Original teaching diagram, not a screenshot.*

## Step by step

1. Duplicate a static rock-like teaching mesh: start from an Icosphere, edit several vertices, then save LOD0.
2. Duplicate as LOD1, add Decimate Collapse ratio 0.5; duplicate again as LOD2 ratio 0.2 from LOD0 (not compounded).
3. Compare wireframe and silhouette from fixed near/far cameras, count evaluated triangles, export only after review.
4. Preserve UV and normals where appropriate.
5. Test zoom separately; a telescope can reveal the far mesh's seams.

## Worked example (expected, not measured)

At image height 1080 and vertical FOV 60°, f≈935 pixels. A 0.5 m detail at depth 20 m projects to approximately 935×0.5/20≈23.4 px near the optical axis. At 40 m ≈11.7 px. This is an illustrative pinhole approximation, not a performance measurement.

## Exercises

1. If a camera zooms, can a distant rock need high LOD?

<details>
<summary>Solution 1</summary>

Yes: smaller FOV increases projected footprint.

</details>

2. Why not decimate a measured terrain file in place?

<details>
<summary>Solution 2</summary>

Keep measured authoritative geometry; derive an independently checked display copy.

</details>

## Official reference

- [Levels of detail and asset budgets](https://docs.blender.org/manual/en/5.0/modeling/modifiers/generate/decimate.html)


[Back to mission](../) · [Previous lesson](../08-gltf/) · [Next lesson](../10-quality/)
