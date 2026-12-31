---
title: "Journal and verification"
description: "CPU math and static content checks are included. Standalone glslang/spirv-val unavailable on the preparation machine PATH and not executed; native Vulkan, visual browser and device timing NOT_RUN. Lab is an illustrative browser/CPU calculation, not a native frame, measured geometry or benchmark."
sidebar:
  order: 11
---

2026-12-31 — First dedicated GLSL curriculum, independent of the existing Slang course. Built original stage examples and deterministic CPU models. Prior Planetary-style engineering lessons motivate exact descriptor ABI, derivative filtering and separating shadow/depth tests; no private assets, user screenshots, or engine source distributed. No claim that these samples reproduce an actual Planetary renderer.

Next milestone: compile all sample stages with pinned glslang + spirv-val, independently review reflected interfaces and build a minimal host fixture. Then capture fixed-view native A/B/A for material, shadows and zoom. Do not elevate analytical examples or browser simulation to native proof.

## Verification status

CPU math and static content checks are included. Standalone glslang/spirv-val unavailable on the preparation machine PATH and not executed; native Vulkan, visual browser and device timing NOT_RUN. Lab is an illustrative browser/CPU calculation, not a native frame, measured geometry or benchmark.

## Primary references

- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Khronos glslang](https://github.com/KhronosGroup/glslang)
- [SPIRV-Tools](https://github.com/KhronosGroup/SPIRV-Tools)
- [Vulkan Guide: Depth](https://docs.vulkan.org/guide/latest/depth.html)
- [Vulkan Guide: Shader memory layout](https://docs.vulkan.org/guide/latest/shader_memory_layout.html)
- [Vulkan Guide: Synchronization examples](https://docs.vulkan.org/guide/latest/synchronization_examples.html)
- [Slang SPIR-V target specifics](https://docs.shader-slang.org/en/latest/external/slang/docs/user-guide/a2-01-spirv-target-specific.html)
- [Slang matrix layout differences](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/a1-01-matrix-layout.html)

[Mission](../)
