---
title: "Export glTF and validate"
sidebar:
  order: 8
---

## Concept

[Blender](https://docs.blender.org/manual/en/5.0/addons/import_export/scene_gltf2.html) — glTF is a runtime interchange format: a .gltf JSON document can refer to external binary buffers/images, while .glb packages JSON and binary data together. It uses metres, right-handed coordinates, +Y up and +Z forward; Blender is Z up. Let its exporter handle conversion, then verify axes in your target.

<img src="../../blender-visuals/en-08-gltf.svg" alt="Original teaching diagram, not a screenshot: Export glTF and validate" loading="lazy">

*Original teaching diagram, not a screenshot.*

## Step by step

1. Save a new copy.
2. Select marker and demonstrator, choose File → Export → glTF 2.0.
3. Select GLB, selected objects only, export materials and intended animations.
4. Preserve the .blend source.
5. Open a fresh Blender file and import the GLB; inspect scale, orientation, normals, materials, and clip name/duration.
6. Run the Khronos validator when available; validation is different from engine compatibility.
7. Retain notices and record file hashes.

## Worked example (expected, not measured)

A smooth model can require more exported vertices because UV seams, normal splits or material boundaries may require distinct attributes. A Blender editor count is not necessarily the glTF accessor count.

## Exercises

1. Does glTF export every procedural node and constraint?

<details>
<summary>Solution 1</summary>

No; bake compatible maps/actions and inspect round-trip results.

</details>

2. A 1 m marker imports at 100 m; what do you do?

<details>
<summary>Solution 2</summary>

Reject the candidate, check unit settings and conversions; do not compensate twice.

</details>

## Official reference

- [Export glTF and validate](https://docs.blender.org/manual/en/5.0/addons/import_export/scene_gltf2.html)

- [Khronos glTF Validator](https://github.com/KhronosGroup/glTF-Validator)
- [glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)


[Back to mission](../) · [Previous lesson](../07-animation/) · [Next lesson](../09-lod/)
