---
title: "Shader programming with Slang, GLSL and Vulkan - Mission"
description: "The course is for developers who know basic programming (C#, Java, Rust, Go or similar) but have never written a shader. Build a small material study in ten lessons: learn what a GPU runs, how parameters map to the host, and how to prove migration and rendering correctness. No paid services or full game engine are needed for offline work. Read the idea, work out the example, then solve two exercises before revealing their answers."
sidebar:
  label: Mission
  order: 0
---


## Open the picture lab before writing code

<img src="../shader-lab/en/step-3.svg" alt="The same sphere is rendered flat, in normal colors, with diffuse light and a gloss lobe." loading="lazy">

[Interactive visual lab (no install)](../shader-lab/en/)

Try it: compare the constant shape, normals and diffuse light; rotate light; then move roughness between 0.1 and 0.9. The same outline must remain. Texture changes only color.

*Illustrative CPU/browser demonstration. Not a native Vulkan frame, NASA measurement, or benchmark.*

:::note[Verification]
Verified on Windows with existing Slang 2026.24.2: 24 positive stage/binding/selected-image/local-size checks, one intentional compiler failure. GLSL source was compiled by Slang’s GLSL frontend, not standalone glslangValidator. Standalone SPIR-V validation, native Vulkan draws, timing, Linux/macOS replay and complete host integration are **to verify**. Numeric exercises are analytical expected results, not measured images. [Code and receipt](https://github.com/spareilleux/learn/tree/main/code/shader-programming).
:::

The course is for developers who know basic programming (C#, Java, Rust, Go or similar) but have never written a shader. Build a small material study in ten lessons: learn what a GPU runs, how parameters map to the host, and how to prove migration and rendering correctness. No paid services or full game engine are needed for offline work. Read the idea, work out the example, then solve two exercises before revealing their answers.

## Prerequisites

Use a terminal and text editor on Windows, Linux/WSL, or macOS; install an appropriate Slang compiler from its official release, Python 3 for the check script, and optionally the Vulkan SDK/standalone glslangValidator and spirv-val. Check device capabilities for native work. A compatible driver and host app are needed to render; on macOS consult MoltenVK. Nothing here installs anything automatically.

- [Slang GitHub releases](https://github.com/shader-slang/slang/releases)
- [Vulkan SDK](https://vulkan.lunarg.com/)
- [Python](https://www.python.org/downloads/)
- [MoltenVK](https://github.com/KhronosGroup/MoltenVK)

```sh
slangc -version
python check.py --slangc slangc
```

Use python3 on Linux/macOS or py -3 on Windows if python is not the command name. Optional --glslang and --spirv-val arguments select separate tools already installed.

## What you will learn

- Explain a graphics pipeline: vertex, rasterizer, fragment, attachment and compute.
- Compile GLSL/Slang to SPIR-V and inspect stages, interfaces and descriptor types.
- Apply transforms, linear lighting, sampling and derivative-aware procedural detail.
- Integrate descriptors, pipelines, barriers and lifetimes in a Vulkan host.
- Design a reversible migration with independent compile, ABI, native visual and timing gates.

## Plan

| # | Lesson | Goal |
|---|---|---|
| 1 | [Your first shader](01-first-shader/) | Compile a fragment shader without a graphics card. |
| 2 | [Vertices, fragments and interpolation](02-triangle-pipeline/) | Draw one triangle conceptually: three vertex invocations produce positions and colors; the rasterizer creates fragments; a fragment invocation consumes interpolated values. |
| 3 | [Coordinate spaces, matrices and normals](03-spaces-and-transforms/) | A mesh starts in object space. The host supplies a model/view/projection transform and the shader sends clip coordinates to the rasterizer. |
| 4 | [Textures, samplers and descriptor ABI](04-resources-and-abi/) | An application binds data rather than copying every texture pixel into shader code. The shader describes how to find the resource; Vulkan describes which memory object and descriptor type actually occupy the slot. |
| 5 | [Lighting, color and physically based materials](05-light-and-materials/) | The same stone looks different at dawn and noon. Geometry describes the surface, albedo describes diffuse reflectance, and illumination decides what arrives at the camera. |
| 6 | [Procedural materials, LOD and antialiasing](06-procedural-terrain/) | A terrain model can look rich without gigabytes of texture data. Material detail and geometric relief are distinct: a color stripe must not become an obstacle or a measured rock. |
| 7 | [Compute shaders and synchronization](07-compute-and-synchronization/) | Compute shaders transform data without requiring the graphics rasterizer. A workgroup runs a collection of invocations, each with its own dispatch ID. |
| 8 | [Wire shaders into Vulkan safely](08-vulkan-integration/) | A compiled module is only one ingredient. A host application owns the device, descriptors, layouts, graphics pipeline, attachments, command buffers and synchronization. |
| 9 | [Migrate GLSL to Slang by proving parity](09-migration-and-validation/) | Keep a readable GLSL reference, then port a small material or shader family at a time. Slang is useful for reusable types, modules and reflection, not an automatic guarantee of identical output. |
| 10 | [Capstone: a reproducible terrain material](10-terrain-capstone/) | Build a tiny dual-language material lab: distinguish a known mesh from procedural material, validate the offline interfaces and design a real native test without claiming one that you have not run. |
| - | [Journal](journal/) | |

## Resources

- [Slang documentation](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/01-get-started.html)
- [Khronos Vulkan documentation](https://docs.vulkan.org/)
- [Vulkan registry](https://registry.khronos.org/vulkan/)
- [glslang](https://github.com/KhronosGroup/glslang)
- [SPIR-V Tools](https://github.com/KhronosGroup/SPIRV-Tools)
