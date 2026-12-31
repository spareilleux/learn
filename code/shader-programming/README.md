# Shader programming examples

These examples are original teaching code. No external models, textures, private scene data or graphics-driver binaries are included.

From this directory:

    python check.py --slangc slangc

Use python3 on Linux/macOS or py -3 on Windows where appropriate. Select another already-installed compiler or validator explicitly:

    python check.py --slangc /path/to/slangc --glslang /path/to/glslangValidator --spirv-val /path/to/spirv-val

The script creates a disposable temporary folder for the compiled modules, checks SPIR-V magic, entry-stage execution model, selected set/binding decorations, image dimension/array flags and compute local size. It is not a validator and never creates a Vulkan device. If glslangValidator is absent, GLSL sources are compiled through the Slang GLSL frontend; texture-separate.frag is only included when a standalone GLSL compiler is supplied. Optional spirv-val must be selected explicitly. Missing optional validators and all native execution remain NOT_RUN. A nonzero compiler result or structural mismatch fails. The negative example is expected to fail compilation. Matrix order and full pipeline compatibility are separate tests.

The Windows receipt reports actual source compilation from existing slangc 2026.24.2. The diagnostic path has been normalized to examples/reject-undefined.slang; wording and line/column preserved. SPIR-V hashes and file sizes are version-specific observations, not portable golden hashes.

## Host wiring reference (not a complete host)

- solid: any compatible vertex output; fragment uses none.
- triangle: vertexMain / fragmentMain, exactly 3 vertices, firstVertex 0; no vertex buffer.
- transform: position vertex input and set 0 binding 0 uniform buffer; verify matrix layout and semantic result.
- uv: full-screen triangle, exactly 3 vertices, firstVertex 0. Outputs float2 location 0; use texture/strata/terrain.
- texture.slang: set 1, binding 0 sampled image 2D, binding 1 sampler. texture.frag: set 1 binding 0 combined image sampler. The separate GLSL variant is texture-separate.frag.
- array-texture: same separate bindings with array image view and at least two layers.
- normal plus lambert: normal vertex input at location 1, position at 0; location 0 varying float3 normal. Positions already in clip space; valid nonzero normals supplied.
- double: set 0 bindings 0 uniform params, 1 incoming storage buffer, 2 output storage buffer; 64 invocations/group; use synchronization before reading output.
- palette/module-example: Slang import lesson. Include examples directory in search path; fragment output depends on UV.
- All compiled examples are educational; real image, performance, synchronization, and application lifetime remain separate acceptance gates.

See the Learn lesson pages in src/content/docs/shader-programming and its fr/es mirrors. No native host is supplied; use the official Vulkan tutorial or an existing authorized renderer for optional later native work.

Repository files use LF as required by Learn. The Windows compiler receipt records the exact original CRLF source bytes; repository-normalization.json records both hashes. LF inputs were not independently recompiled for this course publication candidate.
