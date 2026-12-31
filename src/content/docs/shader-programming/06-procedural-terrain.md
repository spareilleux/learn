---
title: "Procedural materials, LOD and antialiasing"
description: "A terrain model can look rich without gigabytes of texture data. Material detail and geometric relief are distinct: a color stripe must not become an obstacle or a measured rock."
sidebar:
  order: 6
---


## Geometry is not a material

<img src="../../shader-lab/en/step-4.svg" alt="Identical silhouette and vertices with plain color or procedural dots; dots change color only." loading="lazy">

A color detail must not be treated as a physical bump, obstacle or terrain measurement.

*Illustrative CPU/browser demonstration. Not a native Vulkan frame, NASA measurement, or benchmark.*

[Interactive visual lab (no install)](../../shader-lab/en/)

A terrain model can look rich without gigabytes of texture data. Material detail and geometric relief are distinct: a color stripe must not become an obstacle or a measured rock.

## The idea

The shader below uses a sine wave warped by another sine wave. It is deliberately illustrative. Smoothstep with a derivative-based width softens the threshold. The fragment derivative fwidth estimates variation over nearby fragment invocations; this works on fragment stages with appropriate uniform execution, not arbitrary compute calls. It is not a complete antialiasing filter: multiple periods inside one pixel may still shimmer. Limit frequency with projected footprint, fade unresolved octaves/detail and use mipmaps for sampled textures.

## Worked example

At band=0.5 the smoothstep result is 0.5 when width is positive, giving the midpoint between the two colors: (0.30,0.23,0.155). At a fixed projection it must stay deterministic. The array and uv vertex examples let you later compare image layers with a procedural pattern. A zoom telescope can make distant fine detail occupy many pixels; camera distance alone is an insufficient LOD metric. Compare the same patch at equal screen pixel size from zoom and camera approach.

### `terrain.slang`

```hlsl
struct FragmentIn {
    [[vk::location(0)]] float2 uv : TEXCOORD0;
};
float3 stone(float2 uv) {
    float band=0.5+0.5*sin(uv.y*24.0+sin(uv.x*5.0));
    float width=max(fwidth(band),0.001);
    float detail=smoothstep(0.5-width,0.5+width,band);
    return lerp(float3(0.16,0.12,0.09),float3(0.44,0.34,0.22),detail);
}
[shader("fragment")]
float4 main(FragmentIn input) : SV_Target0 {
    return float4(stone(input.uv),1);
}
```

### `terrain.frag`

```glsl
#version 450
layout(location=0) in vec2 uv;
layout(location=0) out vec4 color;
void main() {
    float band=0.5+0.5*sin(uv.y*24.0+sin(uv.x*5.0));
    float width=max(fwidth(band),0.001);
    float detail=smoothstep(0.5-width,0.5+width,band);
    color=vec4(mix(vec3(0.16,0.12,0.09),vec3(0.44,0.34,0.22),detail),1);
}
```

### `uv.slang`

```hlsl
struct VertexOut {
    float4 position : SV_Position;
    [[vk::location(0)]] float2 uv : TEXCOORD0;
};
[shader("vertex")]
VertexOut main(uint id : SV_VertexID) {
    const float2 positions[3]={float2(-1,-1),float2(3,-1),float2(-1,3)};
    VertexOut output;
    output.position=float4(positions[id],0.5,1);
    output.uv=positions[id]*0.5+0.5;
    return output;
}
```

## Verification

Scope: offline compiler and structural ABI checks, no native GPU execution. Commands below start in the code/shader-programming directory.

Executables are on PATH. The standalone glslangValidator command is to verify locally. Use the course checker to reproduce the tested Slang/GLSL frontend path.

```sh
slangc examples/terrain.slang -entry main -stage fragment -target spirv -I examples -o terrain.spv
glslangValidator -V --target-env vulkan1.2 examples/terrain.frag -o terrain.frag.spv
slangc examples/uv.slang -entry main -stage vertex -target spirv -I examples -o uv.spv
python check.py --slangc slangc
```

## Exercises

**1.** Double the band frequency. What may happen when zooming out?

<details>
<summary>Solution</summary>

More periods per pixel give aliasing and temporal shimmer. Fade or average high-frequency layers beyond the resolvable projected scale; fwidth threshold smoothing helps but does not guarantee complete filtering.

</details>

**2.** Can a procedural bump replace a measured DTM for robot contact?

<details>
<summary>Solution</summary>

No. A color/normal shader changes appearance, not actual collision. Keep measured terrain, synthetic visual features, and authorized collision geometry as separate sources and evidence.

</details>

## Resources

- [Slang conventional features](https://shader-slang.org/slang/user-guide/conventional-features.html)
- [GLSL specification registry](https://registry.khronos.org/OpenGL/index_gl.php)

[Previous lesson](../05-light-and-materials/) · [Next lesson](../07-compute-and-synchronization/)
