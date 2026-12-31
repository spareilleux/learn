---
title: "Your first shader"
description: "Compile a fragment shader without a graphics card."
sidebar:
  order: 1
---

A shader is a small program executed many times by a GPU. Start with one that returns a constant color. The host application, not the shader compiler, decides where and when it executes.

## The idea

The three roles are distinct: GLSL and Slang are source languages, SPIR-V is an intermediate binary, and Vulkan is the host API. Compiling successfully means the compiler emitted a module; it does not prove that a pipeline layout matches, or that a pixel was drawn. Use the official toolchain documentation to install tools on Windows, Linux/WSL or macOS; no graphics driver is needed for these offline checks. Native Vulkan on macOS generally uses a portability implementation such as MoltenVK.

## Worked example

The RGBA result (0.2, 0.4, 0.8, 1.0) is blue-dominant and opaque. It is expressed in the chosen attachment’s color convention; the final displayed RGB depends on color conversion and presentation. From the course code directory, try the commands below. The locally compiled Slang module was 372 bytes and the GLSL source through the Slang GLSL frontend 376 bytes; sizes are not a contract across compiler versions.

### `solid.slang`

```hlsl
[shader("fragment")]
float4 main() : SV_Target0
{
    return float4(0.2, 0.4, 0.8, 1.0);
}
```

### `solid.frag`

```glsl
#version 450
layout(location = 0) out vec4 color;
void main()
{
    color = vec4(0.2, 0.4, 0.8, 1.0);
}
```

## Verification

Scope: offline compiler and structural ABI checks, no native GPU execution. Commands below start in the code/shader-programming directory.

Executables are on PATH. The standalone glslangValidator command is to verify locally. Use the course checker to reproduce the tested Slang/GLSL frontend path.

```sh
slangc examples/solid.slang -entry main -stage fragment -target spirv -I examples -o solid.spv
glslangValidator -V --target-env vulkan1.2 examples/solid.frag -o solid.frag.spv
slangc examples/solid.frag -lang glsl -entry main -stage fragment -target spirv -o solid-glsl.spv
python check.py --slangc slangc
```

## Exercises

**1.** Change the color to opaque red. What changes in the host?

<details>
<summary>Solution</summary>

Return float4(1,0,0,1), or vec4 in GLSL. Recompile and create a pipeline with the replacement module; descriptor bindings are unchanged.

</details>

**2.** Compile reject-undefined.slang. Why does it fail?

<details>
<summary>Solution</summary>

noSuchValue was never declared. The actual local error began “error[E30015]: undefined identifier”. Declare a value or return the literal; never treat the rejected module as a valid output.

</details>

## Resources

- [Slang getting started](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/01-get-started.html)
- [Vulkan SPIR-V guide](https://docs.vulkan.org/guide/latest/what_is_spirv.html)
- [glslang](https://github.com/KhronosGroup/glslang)
- [SPIR-V Tools](https://github.com/KhronosGroup/SPIRV-Tools)

[Previous lesson](../) · [Next lesson](../02-triangle-pipeline/)
