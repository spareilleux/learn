---
title: "Rigging a simple articulated explorer"
sidebar:
  order: 6
---

## Concept

[Blender](https://docs.blender.org/manual/en/5.0/animation/armatures/index.html) — A rig is a hierarchy of controllable transforms. Bones can drive a deformable mesh through vertex weights; rigid mechanical parts can instead follow a single bone or parent transform. Forward kinematics propagates parent rotations to children; inverse kinematics solves joint movements from a desired endpoint.

<img src="../../blender-visuals/en-06-rig.svg" alt="Original teaching diagram, not a screenshot: Rigging a simple articulated explorer" loading="lazy">

*Original teaching diagram, not a screenshot.*

## Step by step

1. Create two new rigid blocks, upper and lower link, as an original tabletop demonstrator, not a robot blueprint.
2. Place origins on their shared hinge, parent the lower link to the upper using Object parenting.
3. Rotate the upper, then lower, and compare.
4. On a separate copy add an Armature, extrude a second bone in Edit Mode, switch to Pose Mode and rotate each.
5. For a deformable test mesh use Armature modifier and weights; inspect for accidental influences.
6. Keep mechanical parts rigid rather than blending across a hinge.

## Worked example (expected, not measured)

A vertex with normalized weights 0.75 and 0.25 follows a weighted blend of both transforms. A rigid link should use a single influence of 1 or suitable rigid parent relationship.

## Exercises

1. Which parts should deform smoothly?

<details>
<summary>Solution 1</summary>

A flexible skin, not two rigid pieces separated by a hinge.

</details>

2. What does a visual rig not prove?

<details>
<summary>Solution 2</summary>

Actual torque, balance, contact, feasibility or control safety.

</details>

## From our real workflow

The public [original fictional robot experiment](https://github.com/GuitarAlchemist/planetary-expeditions/blob/71c99e909db11be0bbab85086080ae379a1150c3/experiments/fictional-robots/README.md) documents Blender 5.2 procedural parts and export of evaluated triangles, normals and material information into the project's own engine format. It describes fictional assets, not a NASA robot. The classroom arm is unrelated and intentionally simple; animation in a DCC tool is not simulated or physical motion proof.

## Official reference

- [Rigging a simple articulated explorer](https://docs.blender.org/manual/en/5.0/animation/armatures/index.html)


[Back to mission](../) · [Previous lesson](../05-pbr/) · [Next lesson](../07-animation/)
