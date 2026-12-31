---
title: "Coordinates, scale and origins"
sidebar:
  order: 2
---

## Concept

[Blender](https://docs.blender.org/manual/en/5.0/scene_layout/object/editing/apply.html) — Distinguish local mesh points from the object transform and world coordinates. An origin is the pivot. In a simple unparented object, x_world = translation + rotation × scale × x_local. A child inherits the parent's transform.

<img src="../../blender-visuals/en-02-transform.svg" alt="Original teaching diagram, not a screenshot: Coordinates, scale and origins" loading="lazy">

*Original teaching diagram, not a screenshot.*

## Step by step

1. Set scene unit system Metric and Unit Scale 1.
2. Set marker dimensions to 1 × 0.5 × 0.5 m in the Item panel (N).
3. Move it 2 m along X using G X 2.
4. Rotate 90° around Z with R Z 90.
5. Undo rotation; in Object Mode use Object → Apply → Scale on the unanimated marker only.
6. Inspect dimensions and scale factors before and after.
7. Keep the origin at its base for placement.

## Worked example (expected, not measured)

A local point (1,0,0) scaled by 2 and then translated +3 on X becomes (5,0,0), if rotation is identity and there is no parent.

## Exercises

1. What changes after applying scale to a static mesh?

<details>
<summary>Solution 1</summary>

The mesh stores the scaled positions; object scale resets to 1 while appearance remains.

</details>

2. Why not apply transforms blindly to animated rigs?

<details>
<summary>Solution 2</summary>

Animation, constraints, rest poses and parenting can change or fail to match.

</details>

## Official reference

- [Coordinates, scale and origins](https://docs.blender.org/manual/en/5.0/scene_layout/object/editing/apply.html)


[Back to mission](../) · [Previous lesson](../01-mesh/) · [Next lesson](../03-topology/)
