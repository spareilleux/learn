---
title: "Compute shaders and synchronization"
description: "Compute shaders transform data without requiring the graphics rasterizer. A workgroup runs a collection of invocations, each with its own dispatch ID."
sidebar:
  order: 7
---

Compute shaders transform data without requiring the graphics rasterizer. A workgroup runs a collection of invocations, each with its own dispatch ID.

## The idea

The example has 64 invocations in each group. The host allocates count floats in both storage buffers, creates/updates corresponding descriptors, binds compute pipeline, and dispatches ceil(count/64) groups. The last group may contain extra invocations; the guard prevents out-of-bounds reads and writes. Before a later shader or host reads destination, make writes available and visible by the appropriate dependency. A fence is an execution/lifetime proof for submitted work; it alone does not describe all shader memory hazards.

## Worked example

For input [1,-2,3.5] and count=3, CPU math predicts output [2,-4,7]. Dispatch one group of 64; 61 invocations exit without access. For count=130 dispatch three groups (192 invocations); 62 exit. We compiled both language versions and observed SPIR-V LocalSize (64,1,1); neither compute shader was dispatched on a GPU. For a GPU-to-CPU check, use a host-visible readback route and the correct memory-coherency rules.

### `double.slang`

```hlsl
struct Params { uint count; };
[[vk::binding(0,0)]] ConstantBuffer<Params> params;
[[vk::binding(1,0)]] StructuredBuffer<float> source;
[[vk::binding(2,0)]] RWStructuredBuffer<float> destination;
[shader("compute")]
[numthreads(64,1,1)]
void main(uint3 id : SV_DispatchThreadID) {
    if(id.x < params.count)
        destination[id.x] = source[id.x] * 2.0;
}
```

### `double.comp`

```glsl
#version 450
layout(local_size_x=64) in;
layout(set=0,binding=0,std140) uniform Params { uint count; } params;
layout(set=0,binding=1,std430) readonly buffer Source {float values[];} source;
layout(set=0,binding=2,std430) writeonly buffer Destination {float values[];} destination;
void main() {
    uint id=gl_GlobalInvocationID.x;
    if(id<params.count) destination.values[id]=source.values[id]*2.0;
}
```

## Verification

Scope: offline compiler and structural ABI checks, no native GPU execution. Commands below start in the code/shader-programming directory.

Executables are on PATH. The standalone glslangValidator command is to verify locally. Use the course checker to reproduce the tested Slang/GLSL frontend path.

```sh
slangc examples/double.slang -entry main -stage compute -target spirv -I examples -o double.spv
glslangValidator -V --target-env vulkan1.2 examples/double.comp -o double.comp.spv
python check.py --slangc slangc
```

## Exercises

**1.** For count=128, how many groups and how many excess invocations?

<details>
<summary>Solution</summary>

2 groups, 128 invocations, no excess. Keep the guard because count may change.

</details>

**2.** A fragment shader reads destination after compute. Is submission order alone sufficient?

<details>
<summary>Solution</summary>

No. For same queue storage-buffer read, a synchronization2 dependency with COMPUTE_SHADER/SHADER_STORAGE_WRITE to FRAGMENT_SHADER/SHADER_STORAGE_READ (and the correct range) expresses both execution and visibility. Different queues also require their own semaphore and ownership rules.

</details>

## Resources

- [Vulkan synchronization examples](https://docs.vulkan.org/guide/latest/synchronization_examples.html)
- [Vulkan shader guide](https://docs.vulkan.org/guide/latest/what_is_spirv.html)

[Previous lesson](../06-procedural-terrain/) · [Next lesson](../08-vulkan-integration/)
