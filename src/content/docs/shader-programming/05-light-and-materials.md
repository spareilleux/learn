---
title: "Lighting, color and physically based materials"
description: "The same stone looks different at dawn and noon. Geometry describes the surface, albedo describes diffuse reflectance, and illumination decides what arrives at the camera."
sidebar:
  order: 5
---


## One shape, four appearances

<img src="../../shader-lab/en/step-3.svg" alt="The same sphere is rendered flat, in normal colors, with diffuse light and a gloss lobe." loading="lazy">

No mesh change: color and shading alone make depth and gloss visible.

*Illustrative CPU/browser demonstration. Not a native Vulkan frame, NASA measurement, or benchmark.*

[Interactive visual lab (no install)](../../shader-lab/en/)

The same stone looks different at dawn and noon. Geometry describes the surface, albedo describes diffuse reflectance, and illumination decides what arrives at the camera.

## The idea

A minimal diffuse model uses max(0,dot(N,L)) for unit vectors N and L in the same space. This lesson’s ambient term is illustrative, not physically accurate. A full PBR model uses energy-accounted diffuse and microfacet specular, roughness, metallic response and environmental lighting. Base color may be encoded sRGB; sample/decode it to linear before lighting. Normal, roughness, metalness and depth are data, not sRGB color. HDR targets retain lighting range; apply exposure/tone mapping and correct display transfer once. Shadows need their own depth/visibility setup.

## Worked example

The toy Lambert shader uses albedo=(0.3,0.5,0.2), light=(0,1,0). N=(0,1,0) gives factor 1, color unchanged; N=(1,0,0) gives factor .15, color=(.045,.075,.03). N must be nonzero. Pair it with normal.slang or normal.vert and a vertex buffer with positions already in clip space and valid normals. Do not call this a full material model or a visually measured result.

### `lambert.slang`

```hlsl
struct Surface {
    [[vk::location(0)]] float3 normal : NORMAL;
};
float3 shade(float3 n,float3 l,float3 albedo) {
    float diffuse = max(0.0,dot(normalize(n),normalize(l)));
    return albedo * (0.15 + 0.85*diffuse);
}
[shader("fragment")]
float4 main(Surface input) : SV_Target0 {
    return float4(shade(input.normal,float3(0,1,0),float3(0.3,0.5,0.2)),1);
}
```

### `lambert.frag`

```glsl
#version 450
layout(location=0) in vec3 normal;
layout(location=0) out vec4 color;
void main() {
    float diffuse=max(0.0,dot(normalize(normal),vec3(0,1,0)));
    color=vec4(vec3(0.3,0.5,0.2)*(0.15 + 0.85*diffuse),1);
}
```

### `normal.slang`

```hlsl
struct VertexIn {
    [[vk::location(0)]] float3 position : POSITION;
    [[vk::location(1)]] float3 normal : NORMAL;
};
struct VertexOut {
    float4 position : SV_Position;
    [[vk::location(0)]] float3 normal : NORMAL;
};
[shader("vertex")]
VertexOut main(VertexIn input) {
    VertexOut output;
    output.position=float4(input.position,1);
    output.normal=input.normal;
    return output;
}
```

## Verification

Scope: offline compiler and structural ABI checks, no native GPU execution. Commands below start in the code/shader-programming directory.

Executables are on PATH. The standalone glslangValidator command is to verify locally. Use the course checker to reproduce the tested Slang/GLSL frontend path.

```sh
slangc examples/lambert.slang -entry main -stage fragment -target spirv -I examples -o lambert.spv
glslangValidator -V --target-env vulkan1.2 examples/lambert.frag -o lambert.frag.spv
slangc examples/normal.slang -entry main -stage vertex -target spirv -I examples -o normal.spv
python check.py --slangc slangc
```

## Exercises

**1.** What does the diffuse term do for N opposite L?

<details>
<summary>Solution</summary>

dot=-1, clamped to zero; the illustrative ambient still contributes 15%.

</details>

**2.** Why is roughness texture sRGB decoding a mistake?

<details>
<summary>Solution</summary>

Roughness is a numeric material parameter. A nonlinear conversion changes its value and therefore the lobe shape. Use the correct linear data format.

</details>

## Resources

- [Vulkan registry (formats and color spaces)](https://registry.khronos.org/vulkan/)
- [Vulkan pipeline](https://docs.vulkan.org/tutorial/latest/03_Drawing_a_triangle/02_Graphics_pipeline_basics/00_Introduction.html)

[Previous lesson](../04-resources-and-abi/) · [Next lesson](../06-procedural-terrain/)
