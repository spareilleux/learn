---
title: "Coordinate spaces, matrices and normals"
description: "A mesh starts in object space. The host supplies a model/view/projection transform and the shader sends clip coordinates to the rasterizer."
sidebar:
  order: 3
---


## Normals are directions

<img src="../../shader-lab/en/step-2.svg" alt="Normals point locally away from the surface; the light direction stays independent." loading="lazy">

A normal is an arrow, not a displacement. The light direction determines the dot product.

*Illustrative CPU/browser demonstration. Not a native Vulkan frame, NASA measurement, or benchmark.*

[Interactive visual lab (no install)](../../shader-lab/en/)

A mesh starts in object space. The host supplies a model/view/projection transform and the shader sends clip coordinates to the rasterizer.

## The idea

For column-vector mathematics, clip = P*V*M*position. Divide by clip W to obtain NDC; Vulkan’s conventional depth interval is 0..1 after division. The Y convention depends on viewport/projection choices; do not flip Y in both. For normals under nonuniform scaling, use the inverse transpose of the linear world matrix, then normalize. Host matrix storage order and mathematical multiplication order are separate concerns; inspect ABI decorations and run a non-symmetric transform fixture. A byte-for-byte CPU matrix copy is not a proof.

## Worked example

The source example is a vertex stage only. With identity matrix and position (0.2,0.4,0.5), clip equals (0.2,0.4,0.5,1). With column-vector translation (0.1,0,0), expect (0.3,0.4,0.5,1). Our compiled SPIR-V listings actually contain MatrixStride 16; the Slang source emitted OpVectorTimesMatrix and GLSL input emitted OpMatrixTimesVector with RowMajor decorations. This is precisely why both semantic and layout tests matter; no native transform execution was run.

### `transform.slang`

```hlsl
struct Camera { float4x4 mvp; };
[[vk::binding(0,0)]] ConstantBuffer<Camera> camera;
struct VertexIn {
    [[vk::location(0)]] float3 position : POSITION;
};
[shader("vertex")]
float4 main(VertexIn input) : SV_Position {
    return mul(camera.mvp,float4(input.position,1));
}
```

### `transform.vert`

```glsl
#version 450
layout(set=0,binding=0,std140) uniform Camera { mat4 mvp; } camera;
layout(location=0) in vec3 position;
void main() { gl_Position = camera.mvp * vec4(position,1); }
```

## Verification

Scope: offline compiler and structural ABI checks, no native GPU execution. Commands below start in the code/shader-programming directory.

Executables are on PATH. The standalone glslangValidator command is to verify locally. Use the course checker to reproduce the tested Slang/GLSL frontend path.

```sh
slangc examples/transform.slang -entry main -stage vertex -target spirv -I examples -o transform.spv
glslangValidator -V --target-env vulkan1.2 examples/transform.vert -o transform.vert.spv
python check.py --slangc slangc
```

## Exercises

**1.** Given clip=(1,2,3,4), compute NDC.

<details>
<summary>Solution</summary>

(0.25,0.5,0.75), inside the conventional depth interval.

</details>

**2.** Why does identity alone fail to detect a matrix transpose bug?

<details>
<summary>Solution</summary>

Identity is symmetric. Use a translated point, a nonuniform scale, rotation, and a known asymmetric test matrix, comparing exact host layout and the actual shader result.

</details>

## Resources

- [Vulkan shader memory layout](https://docs.vulkan.org/guide/latest/shader_memory_layout.html)
- [Slang SPIR-V-specific features](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/a2-01-spirv-target-specific.html)

[Previous lesson](../02-triangle-pipeline/) · [Next lesson](../04-resources-and-abi/)
