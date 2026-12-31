---
title: "GLSL for Vulkan — from pixels to terrain"
description: "A focused ten-lesson GLSL course, with an illustrated laboratory, original shader files and 20 corrected exercises."
sidebar:
  order: 0
---

You know a little programming (C#, Rust, Go, Java or similar) and want to understand what a shader actually does. No graphics experience assumed. First read the visual story, then predict values, then inspect code. The final mission is a bounded reusable terrain material for a Vulkan pipeline and a disciplined GLSL-to-Slang migration comparison. This course complements the general shader and Slang course; it specializes in GLSL semantics, native host ABI, textures, shadows, depth and validation.

<img src="../glsl-lab/en/pipeline.svg" alt="Clip to color" loading="lazy">

[Open the interactive laboratory](../glsl-lab/en/)

## Verification status

CPU math and static content checks are included. Standalone glslang/spirv-val unavailable on the preparation machine PATH and not executed; native Vulkan, visual browser and device timing NOT_RUN. Lab is an illustrative browser/CPU calculation, not a native frame, measured geometry or benchmark.

Use a text editor and terminal. Optional: Vulkan SDK or installed standalone glslang/spirv-val, a compatible driver and a Vulkan host application for actual drawing. No installer is run here. The sample source is original, not a complete host program. CPU numeric fixtures and browser lab are independent of GPU, actual compiler and native rendering remain NOT_RUN in this delivery.

Suggested offline compiler workflow (only if already installed):

```sh
glslangValidator -V --target-env vulkan1.0 triangle.vert -o triangle.vert.spv
spirv-val --target-env vulkan1.0 triangle.vert.spv
spirv-dis triangle.vert.spv -o triangle.vert.spvasm
```

Code contracts: each listing matches an original standalone stage in code/glsl-programming. Link vertex/fragment stages only through matching interfaces. The material, footprint, shadow, debug and terrain fragments pair with surface.vert; triangle stages pair together. Compute stages run separately. Actual host setup and pipeline validation are required.

## Ten lessons

1. [GLSL and the Vulkan toolchain](01-language-and-toolchain/)
2. [Vertex-to-fragment interfaces and interpolation](02-interpolation-and-rasterization/)
3. [Spaces, matrix layout and depth precision](03-spaces-matrices-and-depth/)
4. [Descriptors, std140/std430 and SPIR-V ABI](04-descriptors-and-memory-layout/)
5. [Textures, derivatives and projected detail](05-textures-derivatives-and-lod/)
6. [Linear light, normals and materials](06-linear-light-and-materials/)
7. [Shadow maps, bias and contact](07-shadow-maps-and-depth/)
8. [Compute shaders, buffers and synchronization](08-compute-and-synchronization/)
9. [Debugging GLSL and measuring GPU work](09-diagnosis-and-performance/)
10. [Capstone: terrain material and migration to Slang](10-terrain-capstone-and-slang-migration/)

[Companion course: Slang, GLSL and Vulkan](../shader-programming/)

[Dated journal and scope](journal/)

## Primary references

- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Khronos glslang](https://github.com/KhronosGroup/glslang)
- [SPIRV-Tools](https://github.com/KhronosGroup/SPIRV-Tools)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)
- [Slang SPIR-V target specifics](https://docs.shader-slang.org/en/latest/external/slang/docs/user-guide/a2-01-spirv-target-specific.html)

- [Planetary project journal](../planetary-expeditions/journal/)
