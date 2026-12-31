---
title: "Debugging GLSL and measuring GPU work"
description: "A red triangle, stripes or frame-time increase is an observation, not a diagnosis. Change one variable at a time."
sidebar:
  order: 9
---

A red triangle, stripes or frame-time increase is an observation, not a diagnosis. Change one variable at a time.

<img src="../../glsl-lab/en/depth.svg" alt="Depth versus distance" loading="lazy">

*Illustrative diagram; no native GPU or physical measurement.*

[Open the interactive laboratory](../../glsl-lab/en/)

## Concept

Layer evidence: compiler/spirv-val, reflection/host ABI, native pipeline validation, debug visuals, image/temporal comparisons and GPU timestamps. Compiling does not establish device features, barriers or bindings. Debug shader normal RGB, UV and gl_FragCoord.z answer distinct questions. Unlit removing an artifact suggests lighting/material/shadow, not which mechanism. If geometry/depth triangle IDs change, inspect overlap/transforms/clipping/z precision. Do not blindly change near plane without clipping regression.

GPU timestamps need valid bits, period and supported stages; query overhead separate, not display scanout. Host cadence includes submit, waits, compositor and presentation. At60 FPS budget=1000/60≈16.67ms; p95/p99 and 1% low matter. Fewer triangles alone do not prove FPS. Fixed camera/light/scene, warm up, baseline/candidate/baseline, exclude capture/setup and diagnostic serialization from clean timing; preserve raw data.

## Worked example

An example p50 GPU19.75ms implies ~50.6 frames/s based on duration alone, not displayed FPS. Target16.67 requires ≥3.08ms reduction. Test passes before changing shader. DebugChoice mode1 normal RGB (N=(0,1,0)→(0.5,1,0.5)); mode2 UV; mode0 encoded depth. Same exact pose; different flags/viewport invalidate parity.

### Source example `debug.frag`

```glsl
#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
layout(push_constant) uniform DebugChoice { int mode; } debug;
void main(){
    vec3 n=worldNormal*inversesqrt(max(dot(worldNormal,worldNormal),1e-12));
    if(debug.mode==1)outColor=vec4(0.5+0.5*n,1.0);
    else if(debug.mode==2)outColor=vec4(fract(texCoord),0.0,1.0);
    else outColor=vec4(vec3(gl_FragCoord.z),1.0);
}
```

## Acceptance checklist

Name variant, source/binary/host SHA, device/extent, actual pass state and request receipt. Repeat A/C within predefined tolerance. Unknowns explicit; no public benchmark without native evidence.

## Exercises — predict before opening solutions

**1. Compiles and spirv-val passes, image black: next layer?**

<details>
<summary>Show correction</summary>

Inspect pipeline interface/resources, actual bindings/layout, transforms, viewport/depth/cull and validation logs; then unlit/debug.

</details>

**2. GPU22ms and host cadence25ms: 60 FPS?**

<details>
<summary>Show correction</summary>

No, both exceed16.67ms. GPU duration and displayed cadence differ; measure bottleneck and distributions.

</details>

## Primary references

- [SPIRV-Tools](https://github.com/KhronosGroup/SPIRV-Tools)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)
- [Vulkan Guide: Depth](https://docs.vulkan.org/guide/latest/depth.html)

[Mission](../) · [Previous](../08-compute-and-synchronization/) · [Next](../10-terrain-capstone-and-slang-migration/)
