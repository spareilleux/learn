---
title: "Wire shaders into Vulkan safely"
description: "A compiled module is only one ingredient. A host application owns the device, descriptors, layouts, graphics pipeline, attachments, command buffers and synchronization."
sidebar:
  order: 8
---


## What the host and GPU do

<img src="../../shader-lab/en/step-5.svg" alt="Host data flows through vertex shading, rasterization and fragments to a frame." loading="lazy">

A compiled file is not a frame. Host bindings and pipeline stages are separate responsibilities.

*Illustrative CPU/browser demonstration. Not a native Vulkan frame, NASA measurement, or benchmark.*

[Interactive visual lab (no install)](../../shader-lab/en/)

A compiled module is only one ingredient. A host application owns the device, descriptors, layouts, graphics pipeline, attachments, command buffers and synchronization.

## The idea

Use this ordered recipe in a real existing Vulkan app: (1) choose device/queue and features; (2) create image/buffer and memory, views/sampler; (3) create descriptor set layouts and pipeline layout; (4) compile and reflect source, create shader modules and pipeline compatible with attachment formats/sample count and vertex layout; (5) record command buffer, set viewport/scissor, bind, draw or dispatch; (6) synchronize, submit, present/readback; (7) retire old resources only after their final GPU use is complete. Validate every error. This is an integration exercise, not a runnable complete Vulkan host.

## Worked example

For a texture shader separate-image/sampler layout, create two bindings of descriptorCount=1, set stageFlags=FRAGMENT; use set index 1 in pipeline layout (set 0 may be empty). Make the uploaded image shader-readable with a transfer-write→fragment-read dependency and appropriate layouts before sampling. Pipeline state also contains vertex input, assembly, multisampling, depth/stencil and blending. On any creation failure, retain the old pipeline and free partial new allocations in dependency order; do not destroy resources still referenced by in-flight commands.

```text
create resources -> descriptor layouts -> pipeline layout -> shader modules
create graphics pipeline -> record -> submit -> fence/present
retire old resources after the last GPU use
```

## Verification

Scope: offline compiler and structural ABI checks, no native GPU execution. Commands below start in the code/shader-programming directory.

```sh
python check.py --slangc slangc
```

## Exercises

**1.** When can the old pipeline be destroyed after a shader reload?

<details>
<summary>Solution</summary>

After all command buffers referencing it are retired or discarded appropriately and submitted GPU work completed; use the host’s exact fence/owner lifecycle. A new pipeline compiling does not authorize destruction.

</details>

**2.** A shader samples a 2D array, but the host creates only a plain 2D view. Can you fix it by changing the descriptor count?

<details>
<summary>Solution</summary>

No. Image view dimension and layer range must match the declared resource. Correct the resource/view and verify reflection plus native validation.

</details>

## Resources

- [Vulkan tutorial](https://docs.vulkan.org/tutorial/latest/03_Drawing_a_triangle/02_Graphics_pipeline_basics/01_Shader_modules.html)
- [Descriptor sets](https://docs.vulkan.org/guide/latest/mapping_data_to_shaders.html)
- [Synchronization](https://docs.vulkan.org/guide/latest/synchronization_examples.html)

[Previous lesson](../07-compute-and-synchronization/) · [Next lesson](../09-migration-and-validation/)
