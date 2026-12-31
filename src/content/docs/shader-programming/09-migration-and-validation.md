---
title: "Migrate GLSL to Slang by proving parity"
description: "Keep a readable GLSL reference, then port a small material or shader family at a time. Slang is useful for reusable types, modules and reflection, not an automatic guarantee of identical output."
sidebar:
  order: 9
---


## Compare the same frame

<img src="../../shader-lab/en/step-6.svg" alt="Two equivalent synthetic frames and an amplified difference view." loading="lazy">

A and B must use the same inputs. The gray difference here is zero by construction; it is not a measured renderer comparison.

*Illustrative CPU/browser demonstration. Not a native Vulkan frame, NASA measurement, or benchmark.*

[Interactive visual lab (no install)](../../shader-lab/en/)

Keep a readable GLSL reference, then port a small material or shader family at a time. Slang is useful for reusable types, modules and reflection, not an automatic guarantee of identical output.

## The idea

Strata uses GLSL mix/clamp and Slang lerp/saturate. Slang can move shared material logic into a module: palette.slang exports a function; module-example.slang imports it. Compile each entry point to the same intended target. Reflect descriptors, resource dimensionality, stage IO, offsets, strides, matrix order and push ranges; run spirv-val with the correct environment and necessary features. A successful validator does not prove host layout or visual parity. Do not compare SPIR-V module sizes or byte equality as a requirement if distinct compilers legitimately emit different instructions.

## Worked example

At t=.25 the procedural palette gives (0.2925,0.2125,0.135). Both source versions and the module variant compiled offline locally (728/724/728 bytes). A reproducible migration trial A/B/A uses unchanged baseline, new path, then restored baseline; pin assets, executable, flags, viewport, camera, lights, time, seeds and hardware. Use actual fresh captures and compare ROI pixels and p95 GPU timings; keep render, visual quality, source compile and simulation claims separate. An experimental terrain-scene migration motivates this pattern: shader compilation and source-material parity are different from image quality or GPU throughput.

### `strata.slang`

```hlsl
struct FragmentIn {
    [[vk::location(0)]] float2 uv : TEXCOORD0;
};
[shader("fragment")]
float4 main(FragmentIn input) : SV_Target0 {
    float p = saturate(input.uv.x);
    float3 color = lerp(float3(0.18,0.12,0.08),float3(0.63,0.49,0.30),p);
    return float4(color,1);
}
```

### `strata.frag`

```glsl
#version 450
layout(location=0) in vec2 uv;
layout(location=0) out vec4 color;
void main() {
    float p=clamp(uv.x,0.0,1.0);
    color=vec4(mix(vec3(0.18,0.12,0.08),vec3(0.63,0.49,0.30),p),1);
}
```

### `palette.slang`

```hlsl
public float3 palette(float t) {
    return lerp(float3(0.18,0.12,0.08),float3(0.63,0.49,0.30),saturate(t));
}
```

### `module-example.slang`

```hlsl
import palette;
struct FragmentIn {
    [[vk::location(0)]] float2 uv : TEXCOORD0;
};
[shader("fragment")]
float4 main(FragmentIn input) : SV_Target0 {
    return float4(palette(input.uv.x),1);
}
```

## Verification

Scope: offline compiler and structural ABI checks, no native GPU execution. Commands below start in the code/shader-programming directory.

Executables are on PATH. The standalone glslangValidator command is to verify locally. Use the course checker to reproduce the tested Slang/GLSL frontend path.

```sh
slangc examples/strata.slang -entry main -stage fragment -target spirv -I examples -o strata.spv
glslangValidator -V --target-env vulkan1.2 examples/strata.frag -o strata.frag.spv
slangc examples/module-example.slang -entry main -stage fragment -target spirv -I examples -o module-example.spv
python check.py --slangc slangc
```

## Exercises

**1.** The new pipeline has perfect compilation but its output is dark. List the first three checks.

<details>
<summary>Solution</summary>

Verify actual bound descriptors and shader module identity; check linear/sRGB and HDR/exposure conventions; compare exact camera/light/material inputs and numeric shader intermediates. Then inspect native capture and validation errors.

</details>

**2.** A has p95 14.8 ms, B 16.4 ms, restored A 14.9 ms. If your added-pass limit is 0.5 ms, does B pass?

<details>
<summary>Solution</summary>

No. Using the worse baseline 14.9, B adds 1.5 ms; it misses the incremental budget even if below 16.67 ms. These are exercise numbers, not actual benchmarks.

</details>

## Resources

- [Slang compiling](https://docs.shader-slang.org/en/latest/external/slang/docs/user-guide/08-compiling.html)
- [Slang reflection](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/09-reflection.html)
- [SPIR-V Tools](https://github.com/KhronosGroup/SPIRV-Tools)
- [GPU timestamp queries](https://docs.vulkan.org/samples/latest/samples/api/timestamp_queries/README.html)

[Previous lesson](../08-vulkan-integration/) · [Next lesson](../10-terrain-capstone/)
