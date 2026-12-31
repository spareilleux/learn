---
title: "GLSL and the Vulkan toolchain"
description: "Write a shader, not a rendering engine. By the end of this lesson you can distinguish language, compiler, binary and host pipeline."
sidebar:
  order: 1
---

Write a shader, not a rendering engine. By the end of this lesson you can distinguish language, compiler, binary and host pipeline.

<img src="../../glsl-lab/en/pipeline.svg" alt="Clip to color" loading="lazy">

*Illustrative diagram; no native GPU or physical measurement.*

[Open the interactive laboratory](../../glsl-lab/en/)

## Concept

GLSL looks like C, but each invocation sees its own inputs. A vertex shader transforms one vertex; a fragment shader computes a candidate color or depth for a fragment. A compute shader runs in workgroups without the rasterizer. GPU execution is parallel, and writing a global variable does not imply communication across invocations. Vulkan does not consume GLSL source directly: compile the Vulkan dialect to SPIR-V and create a shader module, then a compatible pipeline. OpenGL has different API rules; do not copy an OpenGL uniform location into a Vulkan descriptor binding.

Use explicit #version 450 and stage extensions .vert/.frag/.comp. In Vulkan GLSL the entry point is main. gl_VertexIndex is the Vulkan spelling; unlike a portable vertex buffer, the triangle below indexes a three-element constant array. The host must draw exactly three vertices with firstVertex=0. The compiler is not the graphics driver or a proof of correctness.

## Worked example

Compile the two supplied source files separately. Inspect their output and note the two stage declarations at location 0. Predict the three clip coordinates and colors before constructing a host pipeline. Do NOT draw six vertices from this example; the array would be indexed outside its range. The fixed triangle has homogeneous w=1 and z=0.5, inside Vulkan clip depth [0,w].

### Source example `triangle.vert`

```glsl
#version 450
layout(location=0) out vec3 color;
const vec2 positions[3]=vec2[3](vec2(-0.7,-0.6),vec2(0.7,-0.6),vec2(0.0,0.7));
const vec3 colors[3]=vec3[3](vec3(1,0,0),vec3(0,1,0),vec3(0,0,1));
void main(){
    gl_Position=vec4(positions[gl_VertexIndex],0.5,1.0);
    color=colors[gl_VertexIndex];
}
```

### Source example `triangle.frag`

```glsl
#version 450
layout(location=0) in vec3 color;
layout(location=0) out vec4 outColor;
void main(){outColor=vec4(color,1.0);}
```

## Acceptance checklist

Record compiler executable/version, command, input SHA and SPIR-V SHA. If the tool is unavailable, mark compile NOT_RUN. Module validation and actual pipeline creation are separate checks.

## Exercises — predict before opening solutions

**1. Which file controls position and which controls output color? Why is the compiler not sufficient to draw the triangle?**

<details>
<summary>Show correction</summary>

triangle.vert writes gl_Position; triangle.frag writes outColor. Host must create resources, stage interface, render target and pipeline; a draw must be submitted and presented.

</details>

**2. Can you draw the constant array with vertexCount=4, firstVertex=0?**

<details>
<summary>Show correction</summary>

No. The fourth invocation reads index 3 outside the three entries. Draw exactly three, or change the source/host contract.

</details>

## Primary references

- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Khronos glslang](https://github.com/KhronosGroup/glslang)
- [SPIRV-Tools](https://github.com/KhronosGroup/SPIRV-Tools)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)

[Mission](../) · [Next](../02-interpolation-and-rasterization/)
