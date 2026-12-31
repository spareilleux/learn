---
title: "Vertices, fragments and interpolation"
description: "Draw one triangle conceptually: three vertex invocations produce positions and colors; the rasterizer creates fragments; a fragment invocation consumes interpolated values."
sidebar:
  order: 2
---


## From three vertices to fragments

<img src="../../shader-lab/en/step-1.svg" alt="Three colored points form a triangle; an interpolation grid shows what rasterization makes." loading="lazy">

Only the vertex positions and colors are inputs. Inside the triangle, colors blend; outside there is no fragment.

*Illustrative CPU/browser demonstration. Not a native Vulkan frame, NASA measurement, or benchmark.*

[Interactive visual lab (no install)](../../shader-lab/en/)

Draw one triangle conceptually: three vertex invocations produce positions and colors; the rasterizer creates fragments; a fragment invocation consumes interpolated values.

## The idea

The vertex position is homogeneous clip space. Vertex output location 0 and fragment input location 0 must agree in type and interpolation. Vulkan raster state also defines culling, viewport, scissor and depth; shaders alone do not set them. Use vkCmdDraw with 3 vertices, 1 instance, firstVertex 0 and firstInstance 0. The arrays are indexed by VertexID; drawing more than three vertices would be out of bounds.

For this beginner exercise, use an exact type match; advanced feature-dependent interface compatibility is described by the Vulkan specification.

## Worked example

At the triangleâ€™s barycenter the three weights are each 1/3. All clip W values are 1, so perspective interpolation here gives (1/3,1/3,1/3). At a vertex, the varying matches its assigned color. This is a CPU mathematical expectation, not a rendered screenshot. Compile vertexMain and fragmentMain separately; GLSL equivalents use triangle.vert and triangle.frag.

### `triangle.slang`

```hlsl
struct VertexOut {
    float4 position : SV_Position;
    [[vk::location(0)]] float3 tint : COLOR0;
};
[shader("vertex")]
VertexOut vertexMain(uint id : SV_VertexID) {
    const float2 positions[3] = {float2(-0.6,-0.5),float2(0.6,-0.5),float2(0,0.6)};
    const float3 colors[3] = {float3(1,0,0),float3(0,1,0),float3(0,0,1)};
    VertexOut output;
    output.position = float4(positions[id],0.5,1);
    output.tint = colors[id];
    return output;
}
[shader("fragment")]
float4 fragmentMain(VertexOut input) : SV_Target0 {
    return float4(input.tint,1);
}
```

### `triangle.vert`

```glsl
#version 450
layout(location = 0) out vec3 tint;
const vec2 positions[3] = vec2[](vec2(-0.6,-0.5),vec2(0.6,-0.5),vec2(0,0.6));
const vec3 colors[3] = vec3[](vec3(1,0,0),vec3(0,1,0),vec3(0,0,1));
void main() {
    gl_Position = vec4(positions[gl_VertexIndex],0.5,1);
    tint = colors[gl_VertexIndex];
}
```

### `triangle.frag`

```glsl
#version 450
layout(location=0) in vec3 tint;
layout(location=0) out vec4 color;
void main() { color = vec4(tint,1); }
```

## Verification

Scope: offline compiler and structural ABI checks, no native GPU execution. Commands below start in the code/shader-programming directory.

Executables are on PATH. The standalone glslangValidator command is to verify locally. Use the course checker to reproduce the tested Slang/GLSL frontend path.

```sh
slangc examples/triangle.slang -entry vertexMain -stage vertex -target spirv -o triangle-vert.spv
slangc examples/triangle.slang -entry fragmentMain -stage fragment -target spirv -o triangle-frag.spv
glslangValidator -V --target-env vulkan1.2 examples/triangle.vert -o triangle.vert.spv
glslangValidator -V --target-env vulkan1.2 examples/triangle.frag -o triangle.frag.spv
python check.py --slangc slangc
```

## Exercises

**1.** For weights 0.5, 0.25, 0.25, compute the linear color.

<details>
<summary>Solution</summary>

(0.5,0.25,0.25). Alpha remains 1.

</details>

**2.** May location 0 be float2 in the fragment shader while the vertex shader outputs float3?

<details>
<summary>Solution</summary>

Do not assume interface compatibility. Match type and location explicitly; run pipeline validation. A UV shader is a different interface from a color shader.

</details>

## Resources

- [Graphics pipeline](https://docs.vulkan.org/tutorial/latest/03_Drawing_a_triangle/02_Graphics_pipeline_basics/00_Introduction.html)
- [Shader modules](https://docs.vulkan.org/tutorial/latest/03_Drawing_a_triangle/02_Graphics_pipeline_basics/01_Shader_modules.html)
- [Vulkan shader interfaces](https://docs.vulkan.org/spec/latest/chapters/interfaces.html)

[Previous lesson](../01-first-shader/) Â· [Next lesson](../03-spaces-and-transforms/)
