---
title: "Animation and timing"
sidebar:
  order: 7
---

## Concept

[Blender](https://docs.blender.org/manual/en/5.0/animation/introduction.html) — A keyframe records a property at a time; interpolation supplies intermediate values. An Action groups animated channels. A looping clip must agree in pose and, where needed, velocity at the seam. Root motion is movement of an object or designated root, not proof of foot contact.

<img src="../../blender-visuals/en-07-animation.svg" alt="Original teaching diagram, not a screenshot: Animation and timing" loading="lazy">

*Original teaching diagram, not a screenshot.*

## Step by step

1. Animate the simple demonstrator from lesson 6 at 24 fps.
2. At frame 1 set a neutral rotation and insert a keyframe for Rotation using the property context menu.
3. At frame 13 pose a modest bend, insert Rotation; at frame 25 repeat the initial pose.
4. Use Dope Sheet to inspect keys and Graph Editor to compare Linear and Bezier interpolation.
5. Play the clip and leave frame 25 as the duplicate seam; for an exactly one-second loop sampled at 24 fps export/use frames 1–24 if the pipeline allows.

## Worked example (expected, not measured)

Time between frames 1 and 25 is (25−1)/24 = 1 s. With Linear interpolation the halfway key can be calculated, but Bézier curves need not have constant speed.

## Exercises

1. Why can a clip jerk at the repeat point even with matched endpoints?

<details>
<summary>Solution 1</summary>

Endpoint derivatives may differ; check tangents and seam.

</details>

2. Is a looped gait animation evidence of locomotion?

<details>
<summary>Solution 2</summary>

No; engine contacts, stability and displacement require separate simulated evidence.

</details>

## Official reference

- [Animation and timing](https://docs.blender.org/manual/en/5.0/animation/introduction.html)


[Back to mission](../) · [Previous lesson](../06-rig/) · [Next lesson](../08-gltf/)
