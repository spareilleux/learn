---
title: "Compute shaders, buffers and synchronization"
description: "A compute shader processes values in parallel; a correct result also depends on the host’s memory and ordering."
sidebar:
  order: 8
---

A compute shader processes values in parallel; a correct result also depends on the host’s memory and ordering.

<img src="../../glsl-lab/en/abi.svg" alt="Memory layout contract" loading="lazy">

*Illustrative diagram; no native GPU or physical measurement.*

[Open the interactive laboratory](../../glsl-lab/en/)

## Concept

gl_GlobalInvocationID.x uniquely indexes elements across workgroups. local_size_x=64 means each group has64 invocations subject to device limits. Group count=(N+63)/64 integer division for bounded N; final group still has64 invocations so guard i<N before buffers. std430 float arrays stride4. Host reserves both buffers for at least N floats and storage buffer descriptors. No atomics needed when each index owned by one invocation and source disjoint from destination. Shared memory and barrier() coordinate workgroup only; avoid divergent barriers.

After SSBO write another draw/dispatch cannot safely consume merely because commands recorded in order. Same queue: synchronization2 COMPUTE_SHADER/SHADER_STORAGE_WRITE to COMPUTE_SHADER/SHADER_STORAGE_READ for next compute read. CPU readback also requires completion, host visibility and invalidation if non-coherent. Queue-family ownership/sync where applicable. Fence not a replacement for every resource barrier.

## Worked example

N=130 gives3 groups=192 invocations,62 guard returns. CPU reference [0,-2,3,0.5] produces [0,4,9,0.25]. First dispatch only4 values, host group count1,60 guards. Readback after correct barrier/fence. Count0: invocations return if group dispatched; host may skip dispatch. Push constant4 bytes, COMPUTE stage.

### Source example `square.comp`

```glsl
#version 450
layout(local_size_x=64) in;
layout(std430,set=0,binding=0) readonly buffer Source { float values[]; } source;
layout(std430,set=0,binding=1) writeonly buffer Result { float values[]; } result;
layout(push_constant) uniform Count { uint n; } count;
void main(){
    uint i=gl_GlobalInvocationID.x;
    if(i>=count.n)return;
    result.values[i]=source.values[i]*source.values[i];
}
```

## Acceptance checklist

Pin counts/ranges, descriptor bytes, device limits, synchronization and noncoherent operations. Verify known vector, bounds negative, repeat. Compiler success is not memory safety.

## Exercises — predict before opening solutions

**1. N=65, group64: groups/out-of-range invocations?**

<details>
<summary>Show correction</summary>

2 groups,128 invocations,63 guard returns.

</details>

**2. Does barrier() synchronize all workgroups across dispatch?**

<details>
<summary>Show correction</summary>

No. Use inter-command API dependency or redesign; workgroup barrier scope local.

</details>

## Primary references

- [Vulkan Guide: Shader memory layout](https://docs.vulkan.org/guide/latest/shader_memory_layout.html)
- [Vulkan Guide: Synchronization examples](https://docs.vulkan.org/guide/latest/synchronization_examples.html)
- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)

[Mission](../) · [Previous](../07-shadow-maps-and-depth/) · [Next](../09-diagnosis-and-performance/)
