---
title: "Capstone: terrain material and migration to Slang"
description: "Build one reusable terrain material, not a terrain engine. Preserve measured geometry, validate presentation independently."
sidebar:
  order: 10
---

Build one reusable terrain material, not a terrain engine. Preserve measured geometry, validate presentation independently.

<img src="../../glsl-lab/en/footprint.svg" alt="Pattern footprint" loading="lazy">

*Illustrative diagram; no native GPU or physical measurement.*

[Open the interactive laboratory](../../glsl-lab/en/)

## Concept

Planetary surface scales: public measured elevation defines shape; sourced imagery/albedo supplies coarse color; procedural microtexture fills visual detail only within labelled uncertainty. Do not replace measured relief or collision with normal-map effects. Stable world coordinates and bounded plausible variation, not NASA measurements. Reuse lighting/material/filtering rules across pinned site profiles; each site still needs own source, coordinate convention and comparison.

For Slang migration specify contract: stage/entry, locations, descriptor sets/bindings/types, image/array dimensions, block offsets/strides, push ranges, matrix multiplication, specialization constants. Compile both same Vulkan target, validate actual SPIR-V, compare interfaces and exact host bytes. Slang syntax/attributes structure reusable code but rewrite/compiler must not silently change appearance. GLSL baseline vs Slang candidate same host/camera/time/light/assets/flags/format/pipeline. A/B/A, negative ABI mutant; keep old shader until proven.

Planetary-inspired workflow: triangle/normal/depth baseline, sourced coarse color, procedural microcontrast filtered by screen footprint, then lit/shadow pass. Richer image is not certified physical or navigable. No private engine code needed.

## Worked example

Pair surface.vert with terrain.frag (set0 scene UBO, set1/binding0 coarseAlbedo, fragment push constants8 bytes). detailStrength=0 baseline, then .12 and metresToPeriods=8. Micro±1, visible1 => multiplier∈[.88,1.12]. Footprint≥1 => visible0 multiplier1. Proof: actual module + host ABI, same view zero/detail/zero, zoom sweep, correct linear output, mesh/state unchanged. If native unavailable deliver analytic bounds and mark NOT_RUN. Use sibling Slang course for migration exercise, not assumed equivalence.

### Source example `terrain.frag`

```glsl
#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
layout(set=1,binding=0) uniform sampler2D coarseAlbedo;
layout(push_constant) uniform Terrain { float detailStrength; float metresToPeriods; } terrain;
void main(){
    vec2 p=world.xz*terrain.metresToPeriods;
    vec2 fp=fwidth(p);
    float visible=1.0-smoothstep(0.25,1.0,max(fp.x,fp.y));
    float micro=sin(6.2831853*p.x)*sin(6.2831853*p.y);
    vec3 albedo=texture(coarseAlbedo,texCoord).rgb;
    albedo*=1.0+clamp(terrain.detailStrength,0.0,0.12)*visible*micro;
    vec3 n=worldNormal*inversesqrt(max(dot(worldNormal,worldNormal),1e-12));
    float light=0.18+0.82*max(dot(n,vec3(0.0,0.8,0.6)),0.0);
    outColor=vec4(albedo*light,1.0);
}
```

## Acceptance checklist

Deliver original source, provenance, compiler/version/target, SPIR-V/ABI receipt, optional same-pose native3 images, separate visual/performance/collision status. Never publish private assets or imagery without rights. Reject wrong descriptor/type mutant before pipeline.

## Exercises — predict before opening solutions

**1. detailStrength=.12, visible=.5, micro=-1: multiplier?**

<details>
<summary>Show correction</summary>

1+.12*.5*(-1)=.94. Material only, no geometry.

</details>

**2. Minimum evidence to replace GLSL with Slang in stable renderer?**

<details>
<summary>Show correction</summary>

Actual binary ABI/host compatibility, validated device/pipeline, native same-pose A/B/A and fallback, separately measured performance; not just translation or compile.

</details>

## Primary references

- [Slang SPIR-V target specifics](https://docs.shader-slang.org/en/latest/external/slang/docs/user-guide/a2-01-spirv-target-specific.html)
- [Slang matrix layout differences](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/a1-01-matrix-layout.html)
- [Vulkan Guide: Shader memory layout](https://docs.vulkan.org/guide/latest/shader_memory_layout.html)
- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)

[Mission](../) · [Previous](../09-diagnosis-and-performance/) · [Dated journal and scope](../journal/)
