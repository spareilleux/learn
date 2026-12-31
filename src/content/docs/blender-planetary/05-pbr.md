---
title: "Materials and PBR"
sidebar:
  order: 5
---

## Concept

[Blender](https://docs.blender.org/manual/en/5.0/render/shader_nodes/shader/principled.html) — Physically based rendering models how light interacts with surfaces. Base Color is not baked lighting; Metallic separates dielectric and metallic responses; Roughness controls the breadth of reflected highlights. A tangent-space normal map changes the apparent orientation, not the silhouette.

<img src="../../blender-visuals/en-05-pbr.svg" alt="Original teaching diagram, not a screenshot: Materials and PBR" loading="lazy">

*Original teaching diagram, not a screenshot.*

## Step by step

1. In Shading, create two materials using Principled BSDF.
2. For dusty paint set Metallic 0, Roughness 0.8; for bare metal set Metallic 1, Roughness 0.25.
3. Keep lighting fixed and compare highlights.
4. Add Image Texture into Base Color, using sRGB for color; set roughness/metallic/normal data to Non-Color.
5. Connect a normal texture through a Normal Map node.
6. Procedural nodes may require baking for glTF; do not assume every Blender shader travels.

## Worked example (expected, not measured)

These values are teaching choices, not measured materials. In glTF's core metallic-roughness texture, G is roughness and B metallic, with data interpreted linearly.

## Exercises

1. Which material should have the wider highlight under the same light?

<details>
<summary>Solution 1</summary>

The higher roughness material (all else equal).

</details>

2. Does a normal map replace geometry for silhouette and collisions?

<details>
<summary>Solution 2</summary>

No; it alters the shading normal only.

</details>

## From our real workflow

Planetary's public [Jezero soil-bake source](https://github.com/GuitarAlchemist/planetary-expeditions/blob/71c99e909db11be0bbab85086080ae379a1150c3/experiments/jezero-pilot/bake/bake-jezero-soil.py) uses Blender noise, a fixed seed, mip levels and distinct color/data outputs. The [body-PBR notes](https://github.com/GuitarAlchemist/planetary-expeditions/blob/71c99e909db11be0bbab85086080ae379a1150c3/experiments/body-pbr/README.md) document an offline bake and checks against exact GLB source, with scope HOLD and raw assets kept local. Blender authoring and the eventual Vulkan shader are separate stages. Do not fetch NASA models for this classroom exercise.

## Official reference

- [Materials and PBR](https://docs.blender.org/manual/en/5.0/render/shader_nodes/shader/principled.html)


[Back to mission](../) · [Previous lesson](../04-uv/) · [Next lesson](../06-rig/)
