---
title: "Spaces, matrix layout and depth precision"
description: "Zooming an image does not move the camera closer. Coordinate conventions determine whether surfaces clip or fight."
sidebar:
  order: 3
---

Zooming an image does not move the camera closer. Coordinate conventions determine whether surfaces clip or fight.

<img src="../../glsl-lab/en/depth.svg" alt="Depth versus distance" loading="lazy">

*Illustrative diagram; no native GPU or physical measurement.*

[Open the interactive laboratory](../../glsl-lab/en/)

## Concept

Keep object, world, view, clip, NDC and screen spaces explicit. GLSL treats vec4 as a column operand in M*v; mat4 constructors list columns. A host that uses row vectors or row-major storage must serialize compatible bytes deliberately, not blindly transpose twice. Transform a normal with inverse-transpose of the linear model matrix; normalize after interpolation. Avoid mixing view-space normals with world-space light. Vulkan default clip z is 0≤z≤w; OpenGL familiar -w≤z≤w differs. The host projection and viewport Y convention must agree with winding/cull, UV orientation and shadow projection.

In ordinary perspective depth, d>0 camera distance, near n, far f, z=f/(f-n)-fn/((f-n)d). Quantization of 32-bit float near z=1 is about 2^-24, so delta distance ≈ ulp(z)*d²*(f-n)/(fn). At n=0.1, f=1600, d=250m, this is around 0.037m. Telescope power changes FOV but not this depth resolution. Coplanar geometry may flicker. Reverse-Z is a whole projection/clear/compare/consumer change, not a one-line fix.

## Worked example

Scene UBO supplies 3 mat4 at offsets 0,64,128 (192 bytes). Use an identity matrix and a point (1,2,3,1) first, then one translation; check projected coordinates. debug.frag mode 0 shows non-linear depth, not meters; mode 1 encodes normal into RGB. At 50m, nominal depth step ≈1.49mm; at 250m ≈37.25mm. Change distance/FOV separately in the visual lab. A shadow-depth image is another projection, so never infer contact from the main buffer alone.

### Source example `surface.vert`

```glsl
#version 450
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 uv;
layout(std140,set=0,binding=0) uniform Scene {
    mat4 viewProjection;
    mat4 model;
    mat4 normalMatrix;
} scene;
layout(location=0) out vec3 world;
layout(location=1) out vec3 worldNormal;
layout(location=2) out vec2 texCoord;
void main(){
    vec4 p=scene.model*vec4(position,1.0);
    world=p.xyz;
    worldNormal=mat3(scene.normalMatrix)*normal;
    texCoord=uv;
    gl_Position=scene.viewProjection*p;
}
```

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

Pin actual view/projection, matrix bytes, near/far, depth format, compare and clear. Compare same projected size with a near camera versus distant optical zoom. Do not infer a specific robot defect from this arithmetic alone.

## Exercises — predict before opening solutions

**1. A model scales x by 2 and y by 1. Why must an oblique normal use inverse transpose?**

<details>
<summary>Show correction</summary>

Tangents are scaled by M. A normal transforms by inverse transpose so its dot product with transformed tangents stays zero; then normalize.

</details>

**2. If distance rises 50→250m at fixed n/f and near-z ulp, how much does depth step grow?**

<details>
<summary>Show correction</summary>

(250/50)^2=25. Zoom alone does not fix this; verify depth and actual overlapping faces.

</details>

## Primary references

- [Vulkan Guide: Depth](https://docs.vulkan.org/guide/latest/depth.html)
- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Slang matrix layout differences](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/a1-01-matrix-layout.html)

[Mission](../) · [Previous](../02-interpolation-and-rasterization/) · [Next](../04-descriptors-and-memory-layout/)
