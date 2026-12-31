---
title: "Descriptors, std140/std430 and SPIR-V ABI"
description: "A working shader can read the wrong bytes without a compile error. Treat layout as an API contract."
sidebar:
  order: 4
---

A working shader can read the wrong bytes without a compile error. Treat layout as an API contract.

<img src="../../glsl-lab/en/abi.svg" alt="Memory layout contract" loading="lazy">

*Illustrative diagram; no native GPU or physical measurement.*

[Open the interactive laboratory](../../glsl-lab/en/)

## Concept

In Vulkan, set and binding identify descriptors within a pipeline layout; descriptor type, count, visibility and dimensionality must agree. A combined sampler2D is not a storage image or separate sampled image. UBOs commonly use std140; SSBOs and push constants can use std430; UBO std430 needs the appropriate uniformBufferStandardLayout feature. std140 arrays of scalars advance in 16-byte strides, std430 scalar arrays in 4-byte strides. vec3 base alignment is 16 bytes in both; avoid guessing struct size or padding. A mat4 has 4 columns of vec4, stride 16 under default column-major layout.

Slang and GLSL can compile to SPIR-V but identical source names do not guarantee identical layout, matrix convention, set/binding, image type, entry point or push range. Inspect the actual decorations (DescriptorSet, Binding, Offset, ArrayStride, MatrixStride, RowMajor/ColMajor) and host descriptor writes. A shader module compiling is not proof it matches native resources.

## Worked example

The sample Params block has transform offset 0, tint 64, exposure 80, weights offset 96, stride 16 (weights at 96,112,128). Allocate 144 bytes, padding 84–95 and 4-byte elements in 16-byte slots; use little-endian float bytes on the host as required by target representation. Use identity transform, tint=(1,2,3,1), exposure=2, weights[2]=0.5: output=(1,0,0,1). Note unused weights do not change declared interface layout. The SSBO result has one vec4 at 0; dispatch one workgroup of one invocation.

### Source example `abi.comp`

```glsl
#version 450
layout(local_size_x=1) in;
layout(std140,set=0,binding=0) uniform Params {
    mat4 transform;       // offset 0, 64 bytes
    vec4 tint;            // offset 64
    float exposure;       // offset 80
    float weights[3];     // offset 96, stride 16
} p;
layout(std430,set=0,binding=1) writeonly buffer Result { vec4 value; } r;
void main(){
    r.value=(p.transform*vec4(1,0,0,1))*p.tint*p.exposure*p.weights[2];
}
```

## Acceptance checklist

Compile and inspect binary offsets with spirv-dis, validate with spirv-val for selected target. Compare host buffer byte dumps, descriptor type/array count/set/binding and feature negotiation. Mutate binding or one array offset and require the independent host gate to refuse before dispatch.

## Exercises — predict before opening solutions

**1. What are the offsets of weights[1] and weights[2] in std140?**

<details>
<summary>Show correction</summary>

112 and 128 respectively, 16-byte stride from offset96.

</details>

**2. Would a Slang buffer with same names prove ABI equivalence?**

<details>
<summary>Show correction</summary>

No. Compare actual binary decorations, matrix convention, descriptor/push ranges and host bytes. A name match proves nothing about layout.

</details>

## Primary references

- [Vulkan Guide: Shader memory layout](https://docs.vulkan.org/guide/latest/shader_memory_layout.html)
- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Slang SPIR-V target specifics](https://docs.shader-slang.org/en/latest/external/slang/docs/user-guide/a2-01-spirv-target-specific.html)

[Mission](../) · [Previous](../03-spaces-matrices-and-depth/) · [Next](../05-textures-derivatives-and-lod/)
