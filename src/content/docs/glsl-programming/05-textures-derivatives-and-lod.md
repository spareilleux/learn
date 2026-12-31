---
title: "Textures, derivatives and projected detail"
description: "Fine stripes become moiré when pixels sample too sparsely. Measure the footprint instead of using camera distance alone."
sidebar:
  order: 5
---

Fine stripes become moiré when pixels sample too sparsely. Measure the footprint instead of using camera distance alone.

<img src="../../glsl-lab/en/footprint.svg" alt="Pattern footprint" loading="lazy">

*Illustrative diagram; no native GPU or physical measurement.*

[Open the interactive laboratory](../../glsl-lab/en/)

## Concept

texture(sampler2D,uv) samples through sampler state and implicit derivatives in a fragment stage. Mip levels reduce high frequencies under minification; bilinear interpolation filters between texels, trilinear blends mip levels, anisotropy improves elongated footprints at glancing angles when supported. Magnification and minification differ: more anisotropy cannot remove depth fighting or missing geometry. dFdx/dFdy/fwidth measure local screen derivative; they are intended for fragment quad behavior and can be undefined in non-uniform control flow, so compute derivatives before divergent branches. textureGrad supplies explicit gradients; textureLod explicit level where appropriate.

Procedural world-space detail should be stable in world coordinates. A fixed world period may become subpixel at distance or low zoom; attenuate contrast as projected footprint crosses one period per pixel to avoid obvious aliases. A telescope changes projected size at identical distance: use screen-space derivatives, not distance-only thresholds. This is a bounded illustrative material, not measured rocks or collision geometry.

## Worked example

footprint.frag multiplies world.xz by 8 periods/m. fwidth(p) estimates how much pattern phase a pixel spans. If maximum is 0.125, contrast=1; if 1.0, contrast=0 and tone converges to 0.5. At the edge interval 0.25–1.0 the smooth fade is gradual. The example is original sinusoidal pattern, not a real Mars texture or exact analytical box filter. Compare sharp pattern and filtered one in the lab while changing scale; examine temporal shimmer, not only one frame.

### Source example `footprint.frag`

```glsl
#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
// Illustrative world-space stripes. When a pixel covers many periods, fade to the mean.
void main(){
    vec2 p=world.xz*8.0;
    vec2 footprint=fwidth(p);
    float footprintMax=max(footprint.x,footprint.y);
    float contrast=1.0-smoothstep(0.25,1.0,footprintMax);
    float wave=0.5+0.5*sin(6.2831853*p.x)*sin(6.2831853*p.y);
    float tone=mix(0.5,wave,contrast);
    vec3 base=mix(vec3(0.24,0.13,0.075),vec3(0.52,0.34,0.19),tone);
    outColor=vec4(base,1.0);
}
```

## Acceptance checklist

Pin view/zoom, texture hash/mip count/filter/address modes and source. Capture low zoom, high zoom and same projected size from a closer camera. Check motion and zoom-out/back; do not claim a static pixel match proves temporal anti-aliasing.

## Exercises — predict before opening solutions

**1. If pattern phase footprint=1.2 periods/pixel, what contrast does this shader use?**

<details>
<summary>Show correction</summary>

0, because smoothstep has reached 1. The shader fades to mean tone 0.5.

</details>

**2. Why not use distance as the only detail threshold?**

<details>
<summary>Show correction</summary>

At fixed distance a telescope changes pixel footprint dramatically; projected derivatives capture this. Distance also misses grazing angles.

</details>

## Primary references

- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)

[Mission](../) · [Previous](../04-descriptors-and-memory-layout/) · [Next](../06-linear-light-and-materials/)
