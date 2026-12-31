---
title: "Linear light, normals and materials"
description: "The same surface can look chalky, metallic or dusty without adding triangles. Distinguish illustration from physical realism."
sidebar:
  order: 6
---

The same surface can look chalky, metallic or dusty without adding triangles. Distinguish illustration from physical realism.

<img src="../../glsl-lab/en/light.svg" alt="Linear lighting" loading="lazy">

*Illustrative diagram; no native GPU or physical measurement.*

[Open the interactive laboratory](../../glsl-lab/en/)

## Concept

Work in linear light. A base color stored in sRGB should be decoded once, typically by the GPU image format; normal maps, roughness, metallic values and depth are data and must not be sRGB-decoded. Perform lighting and blending in the intended linear space. HDR formats preserve values greater than 1 before exposure/tone mapping; output transfer is separate. Do not encode twice if the swapchain already performs sRGB conversion.

Lambert diffuse is max(dot(N,L),0) for unit vectors in the same space. Half-vector H=normalize(L+V) gives a useful Blinn-Phong teaching lobe; safeUnit handles a near-zero vector without NaN. Roughness here changes exponent, not a measured microfacet distribution. Real PBR accounts for diffuse energy, microfacet geometry/distribution/Fresnel, metallic/dielectric distinction and environment lighting. A normal map requires tangent basis with handedness (verified tangent or UV derivative basis); check discontinuous UVs and degenerate triangles.

## Worked example

At N=L=(0,1,0), diffuse=1 and base color factor1; at orthogonal N,L, factor0.12. Albedo=(0.4,0.25,0.1), no specular, gives (0.048,0.03,0.012) for orthogonal light. The shader bounds material controls and outputs linear values; illustrative ambient and lobe, not full PBR. In the visual lab change light angle; geometry stays fixed.

### Source example `material.frag`

```glsl
#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
layout(set=1,binding=0) uniform sampler2D baseColor;
layout(std140,set=1,binding=1) uniform Lighting {
    vec4 lightDirection; // surface to light, xyz
    vec4 eyePosition;    // xyz
    vec4 factors;       // x roughness proxy, y specular strength
} light;
vec3 safeUnit(vec3 p){return p*inversesqrt(max(dot(p,p),1e-12));}
void main(){
    vec3 N=safeUnit(worldNormal);
    vec3 L=safeUnit(light.lightDirection.xyz);
    vec3 V=safeUnit(light.eyePosition.xyz-world);
    vec3 H=safeUnit(L+V);
    float diffuse=max(dot(N,L),0.0);
    float exponent=mix(128.0,4.0,clamp(light.factors.x,0.0,1.0));
    float spec=diffuse>0.0?pow(max(dot(N,H),0.0),exponent)*clamp(light.factors.y,0.0,1.0):0.0;
    vec3 albedo=texture(baseColor,texCoord).rgb;
    outColor=vec4(albedo*(0.12+0.88*diffuse)+vec3(spec),1.0);
}
```

## Acceptance checklist

Match set1 bindings0 sampler and1 UBO, linear/sRGB formats, normal matrix, texture and host parameters. Compare constant normal, unlit albedo, diffuse then specular, same camera and light; inspect overexposure and discontinuity.

## Exercises — predict before opening solutions

**1. If linear albedo0.4 and diffuse=0 with ambient0.12, output without specular?**

<details>
<summary>Show correction</summary>

0.048 linear, not automatically display-encoded 0.048.

</details>

**2. Should roughness texture use sRGB?**

<details>
<summary>Show correction</summary>

No, roughness is scalar data; decoding changes the material parameter incorrectly.

</details>

## Primary references

- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)

[Mission](../) · [Previous](../05-textures-derivatives-and-lod/) · [Next](../07-shadow-maps-and-depth/)
