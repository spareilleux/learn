# Original GLSL material study

This source set is intentionally not a complete Vulkan host application. Stage examples use Vulkan GLSL #version 450; compile for Vulkan rather than OpenGL. All data below are synthetic/analytical, with no NASA or private engine assets. No shader or native GPU compilation was executed in this preparation. No measured performance or physical correctness is claimed.

| Stage pair or dispatch | Host prerequisites |
|---|---|
| triangle.vert + triangle.frag | Triangle-list draw, vertexCount=3, firstVertex=0, no vertex buffer, compatible location0 vec3, color target, viewport/scissor |
| surface.vert + material.frag | Vertex attributes location0 vec3 position,1 vec3 normal,2 vec2 UV; set0/binding0 UBO visible vertex, mat4×3 offsets0/64/128 (192 bytes). Model affine, inverse-transpose normal matrix from host, winding/cull coherent. Fragment set1/binding0 combined base-color sampler, set1/binding1 std140 UBO 3 vec4 offsets0/16/32 (48 bytes) |
| surface.vert + footprint.frag | Same vertex contract; no extra descriptors. Illustrative procedural world-space stripe attenuation |
| surface.vert + shadow.frag | Same vertex contract; genuine light depth pass with matching projection/viewport convention. Fragment set2/binding0 std140 UBO mat4+vec4 offsets0/64 (80 bytes), binding1 combined depth compare sampler LESS_OR_EQUAL, actual shadow image read layout/barrier and border policy |
| surface.vert + debug.frag | Same vertex contract; fragment push range offset0 size4, mode int. 1 normal RGB, 2 UV, otherwise nonlinear depth |
| surface.vert + terrain.frag | Same vertex contract; fragment set1/binding0 combined coarse-color sampler, push range offset0 size8 (two floats). World-space material microcontrast not geometry |
| square.comp | set0 bindings0/1 disjoint storage buffers of at least N floats, push range offset0 size4 uint; compute local size64, bounds check, host dependency/readback |
| abi.comp | set0/binding0 std140 uniform block144 bytes, set0/binding1 std430 storage buffer16 bytes; one workgroup/invocation |

Storage distinction: normalMatrix is inverse-transpose model linear part embedded in a mat4. All samples use default GLSL column-major matrix layout; host must provide compatible column storage and math. Treat color sampler as appropriate sRGB or linear according to asset encoding; data textures not sRGB. Shaders emit linear values for intended target; handle tone mapping/output transfer once in host. None of these snippets creates native objects, uploads resources, validates format/feature support, or submits work.

## CPU analytical checks

Run node check-math.mjs from this folder, using the course's public math module in the same repository. These validate arithmetic only, not GLSL compilation.

## Optional native compiler tools (already installed)

PowerShell:
    pwsh -NoProfile -File ./Compile-GLSL.ps1 -Compiler 'C:\path\to\glslangValidator.exe' -Validator 'C:\path\to\spirv-val.exe' -OutputDirectory './out-new'

Use exact executable paths (glslang may also be named glslang.exe). No downloads/install/binaries in publication. The script compiles each file separately and optionally validates the SPIR-V, records source/binary hashes, version and exit statuses, stops on error. Compare cross-stage interfaces and create actual compatible host pipeline separately. See official Khronos glslang/SPIRV-Tools and Vulkan Guide; record target features and real output before promoting a shader.
