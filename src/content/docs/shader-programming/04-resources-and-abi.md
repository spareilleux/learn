---
title: "Textures, samplers and descriptor ABI"
description: "An application binds data rather than copying every texture pixel into shader code. The shader describes how to find the resource; Vulkan describes which memory object and descriptor type actually occupy the slot."
sidebar:
  order: 4
---

An application binds data rather than copying every texture pixel into shader code. The shader describes how to find the resource; Vulkan describes which memory object and descriptor type actually occupy the slot.

## The idea

Set and binding are not merely variable names. For the Slang example use set 1 binding 0 SAMPLED_IMAGE (2D view), binding 1 SAMPLER, both visible to fragment stage. The GLSL example below uses a COMBINED_IMAGE_SAMPLER at set 1 binding 0. The sampled color can be equivalent while the ABI differs. The alternative texture-separate.frag expresses separate Vulkan GLSL descriptors, but its standalone GLSL compile is to verify. Our installed Slang GLSL frontend rejected its separate sampler spelling; that does not establish invalid Vulkan GLSL. A Texture2DArray requires an array view and layer coordinate, not multiple independent 2D descriptors.

## Worked example

Pair the fragment examples with uv.slang or uv.vert. At UV=(0.5,0.5), sampling depends on texel content, sampler, mip level and coordinate setup. A texture whose every texel is (0.2,0.4,0.8,1) should return that RGBA in linear convention if sampled from a linear format. The offline tool reflected Slang bindings [(1,0),(1,1)], GLSL combined [(1,0)], and the array variant had the Arrayed bit set. This limited check is not full SPIR-V validation.

### `texture.slang`

```hlsl
[[vk::binding(0,1)]] Texture2D<float4> albedo;
[[vk::binding(1,1)]] SamplerState linearSampler;
struct FragmentIn {
    [[vk::location(0)]] float2 uv : TEXCOORD0;
};
[shader("fragment")]
float4 main(FragmentIn input) : SV_Target0 {
    return albedo.Sample(linearSampler,input.uv);
}
```

### `texture.frag`

```glsl
#version 450
layout(set=1,binding=0) uniform sampler2D albedo;
layout(location=0) in vec2 uv;
layout(location=0) out vec4 color;
void main() { color = texture(albedo,uv); }
```

### `array-texture.slang`

```hlsl
[[vk::binding(0,1)]] Texture2DArray<float4> tileLayers;
[[vk::binding(1,1)]] SamplerState linearSampler;
struct FragmentIn {
    [[vk::location(0)]] float2 uv : TEXCOORD0;
};
[shader("fragment")]
float4 main(FragmentIn input) : SV_Target0 {
    return tileLayers.Sample(linearSampler,float3(input.uv,1));
}
```

## Verification

Scope: offline compiler and structural ABI checks, no native GPU execution. Commands below start in the code/shader-programming directory.

Executables are on PATH. The standalone glslangValidator command is to verify locally. Use the course checker to reproduce the tested Slang/GLSL frontend path.

```sh
slangc examples/texture.slang -entry main -stage fragment -target spirv -I examples -o texture.spv
glslangValidator -V --target-env vulkan1.2 examples/texture.frag -o texture.frag.spv
slangc examples/array-texture.slang -entry main -stage fragment -target spirv -I examples -o array-texture.spv
python check.py --slangc slangc
```

## Exercises

**1.** A migrated fragment now uses set 1 binding 1 separately. Is the old combined descriptor sufficient?

<details>
<summary>Solution</summary>

No. Create matching descriptor types/layout, write both descriptors and ensure the bound pipeline layout and stage flags match.

</details>

**2.** How would you sample layer 2 rather than layer 1?

<details>
<summary>Solution</summary>

Change the third coordinate to 2. Ensure the image view exposes at least three layers and that the chosen layer is in range; do not change descriptor count to imitate layers.

</details>

## Resources

- [Mapping data to shaders](https://docs.vulkan.org/guide/latest/mapping_data_to_shaders.html)
- [Descriptor sets](https://docs.vulkan.org/spec/latest/chapters/descriptorsets.html)
- [Slang reflection](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/09-reflection.html)

[Previous lesson](../03-spaces-and-transforms/) · [Next lesson](../05-light-and-materials/)
