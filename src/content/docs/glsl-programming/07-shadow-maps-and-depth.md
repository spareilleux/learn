---
title: "Shadow maps, bias and contact"
description: "A distant telescope can make a 3 cm shadow texel dozens of pixels wide. Shadows, depth fighting and material artifacts require different tests."
sidebar:
  order: 7
---

A distant telescope can make a 3 cm shadow texel dozens of pixels wide. Shadows, depth fighting and material artifacts require different tests.

<img src="../../glsl-lab/en/shadow.svg" alt="Shadow map footprint" loading="lazy">

*Illustrative diagram; no native GPU or physical measurement.*

[Open the interactive laboratory](../../glsl-lab/en/)

## Concept

Shadow mapping first renders caster depth from light space, then tests receiver depth against that map. Example assumes orthographic or compatible positive-w light projection, Vulkan z/w in [0,1], UV mapping from clip xy consistent with shadow viewport, and compare LESS_OR_EQUAL (reference ≤ sampled depth is lit). sampler2DShadow invokes comparison filtering; nine taps with inverse map size implement illustrative PCF. Border policy is selected by host; center outside returns lit here, edge taps follow sampler address mode.

Caster bias differs from receiver bias. Positive receiver bias here subtracts reference and can reduce acne; too much detaches the shadow (peter-panning). Map size, covered area, slope and projection affect quality. Do not ship shadows off as a fix. At map width120m, 4096 texels span0.0293m each. At1018px/m (illustrative 136× scope at250m), one texel projects ~29.8px; 3×3 stencil ~89px before geometry/projection effects. This magnification differs from main depth precision.

## Worked example

Use genuine shadow pass and comparison sampler; inverseMapSizeBias.xy=(1/4096,1/4096), z positive chosen by measured A/B. If 7 of9 ideal point-compare taps lit, visibility=7/9≈0.778. With comparison-linear each tap may itself be fractional. Test a plane and hovering block, then exact same camera ON/OFF/ON. In lab change map width/resolution and read nominal world and screen texel footprint.

### Source example `shadow.frag`

```glsl
#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
layout(std140,set=2,binding=0) uniform ShadowData {
    mat4 lightViewProjection;
    vec4 inverseMapSizeBias; // xy inverse size, z depth bias; w unused
} shadowData;
layout(set=2,binding=1) uniform sampler2DShadow depthMap;
float visibility(vec3 p){
    vec4 clip=shadowData.lightViewProjection*vec4(p,1.0);
    if(clip.w<=1e-6)return 1.0;
    vec3 q=clip.xyz/clip.w;
    vec2 uv=q.xy*0.5+0.5;
    if(any(lessThan(uv,vec2(0)))||any(greaterThan(uv,vec2(1)))||q.z<0||q.z>1)return 1.0;
    float ref=q.z-shadowData.inverseMapSizeBias.z;
    float result=0;
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
        vec2 tap=uv+vec2(x,y)*shadowData.inverseMapSizeBias.xy;
        result+=texture(depthMap,vec3(tap,ref));
    }
    return result/9;
}
void main(){
    float v=visibility(world);
    outColor=vec4(vec3(0.37,0.23,0.12)*(0.18+0.82*v),1.0);
}
```

## Acceptance checklist

Record actual shadow pass and comparison state, not CLI intent. ON/OFF/ON same pose/geometry/light/shader/material; compare silhouette/unlit and shadow ROI. Defect persists OFF: investigate geometry, main depth or material. A screenshot without exact frame/state provenance cannot prove the cause.

## Exercises — predict before opening solutions

**1. What happens if receiver bias is too large?**

<details>
<summary>Show correction</summary>

Shadow detaches from caster/contact, reducing acne but creating peter-panning.

</details>

**2. Width120m, resolution2048 vs4096: world texel size?**

<details>
<summary>Show correction</summary>

At 2048: 0.05859375 m per texel; at 4096: 0.029296875 m per texel. Halving the resolution doubles world texel size. Actual appearance also depends on projection, PCF and casters.

</details>

## Primary references

- [Vulkan Guide: Depth](https://docs.vulkan.org/guide/latest/depth.html)
- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)

[Mission](../) · [Previous](../06-linear-light-and-materials/) · [Next](../08-compute-and-synchronization/)
