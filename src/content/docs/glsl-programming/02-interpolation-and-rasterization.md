---
title: "Vertex-to-fragment interfaces and interpolation"
description: "A red, green and blue triangle makes visible a rule: fragments receive interpolated values, not a vertex replay."
sidebar:
  order: 2
---

A red, green and blue triangle makes visible a rule: fragments receive interpolated values, not a vertex replay.

<img src="../../glsl-lab/en/pipeline.svg" alt="Clip to color" loading="lazy">

*Illustrative diagram; no native GPU or physical measurement.*

[Open the interactive laboratory](../../glsl-lab/en/)

## Concept

The vertex output gl_Position defines a homogeneous clip coordinate. The rasterizer clips primitives, divides by w, maps NDC to the viewport and determines coverage; the fragment shader sees interpolated inputs. location identifies the interface slot, not a CPU memory address. For this beginner contract use matching types and locations; advanced feature-dependent exceptions exist. smooth is the default perspective-correct interpolation; noperspective means screen-linear, flat uses the provoking vertex. Integer varyings require flat. Fragment output location 0 maps to a compatible color attachment; blending, depth/stencil and multisampling are fixed pipeline state, not implicit shader behavior.

For screen weights b_i, perspective-correct interpolation of value a_i is sum(b_i*a_i/w_i)/sum(b_i/w_i). If all w_i=1, the equation reduces to a weighted average. Do not confuse coverage with alpha or colors with world coordinates.

## Worked example

At barycentric screen weights 0.2,0.3,0.5 and constant w=1, the RGB result of the sample is (0.2,0.3,0.5). With w=(1,2,4), the normalized factors become (0.4211,0.3158,0.2632) after division by 0.475. These are ideal interpolants, not measured pixels. In the visual lab change w and see the centroid color change without modifying vertex colors.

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

Check stage interface location 0 vec3 matches, attachment format and viewport/scissor, draw order and depth. A rendered triangle at different w is a new test, not an inferred compiler property.

## Exercises — predict before opening solutions

**1. For w=1 and weights 0.25,0.25,0.5, what color reaches the fragment?**

<details>
<summary>Show correction</summary>

(0.25,0.25,0.5), before output transfer/blending.

</details>

**2. How do you pass a material ID as int without blending two IDs?**

<details>
<summary>Show correction</summary>

Declare matching flat out/in int with the same location. Host/pipeline selects the provoking vertex convention; IDs are categorical.

</details>

## Primary references

- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)

[Mission](../) · [Previous](../01-language-and-toolchain/) · [Next](../03-spaces-matrices-and-depth/)
