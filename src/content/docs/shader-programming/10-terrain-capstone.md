---
title: "Capstone: a reproducible terrain material"
description: "Build a tiny dual-language material lab: distinguish a known mesh from procedural material, validate the offline interfaces and design a real native test without claiming one that you have not run."
sidebar:
  order: 10
---

Build a tiny dual-language material lab: distinguish a known mesh from procedural material, validate the offline interfaces and design a real native test without claiming one that you have not run.

## The idea

Phase 1: compile UV vertex and terrain fragment in both languages. Record compiler version, output hashes and stage/interface reflection. Phase 2: declare a test plane with known UVs, fixed camera and light, linear attachment, fixed exposure, no random state. Phase 3: integrate in an existing host with independent ON/OFF shader flag. Phase 4: visualize baseline/reference/migration/return and compare same-frame conditions. Phase 5: improve the surface only if numbers and images agree; no auto-promote, no reconstruction of unobserved terrain. Separate provenance: surveyed geometry, artistic palette and procedural grain; none is a substitute for physics.

## Worked example

Acceptance rubric: 1) all offline cases pass and negative fails, 2) resources match the independent ABI sheet and runtime validation, 3) A and restored A are exactly matched if conditions are deterministic; compare new B with predeclared pixel tolerances and locality, 4) performance measured with actual GPU timestamps (warm equal pose, no capture in timing) and p95 frame budget, 5) rollback safe, no lost resources or state, 6) label data origins and limits. 4K is 8,294,400 pixels; 60 Hz is 16.67 ms/frame, not a promise that any headset/device achieves it. As a design target, if baseline p95 is 16.1 ms and you allow +0.5 ms, the combined 16.6 ms is under 16.67 ms but still needs actual measurement.

```text
A: baseline, exact mesh and camera
B: same mesh and camera, candidate material only
C: restored baseline
PASS only if identity, ABI, locality, visual quality, timing and return all pass
```

## Verification

Scope: offline compiler and structural ABI checks, no native GPU execution. Commands below start in the code/shader-programming directory.

```sh
python check.py --slangc slangc
```

## Exercises

**1.** Design a negative test for your material migration.

<details>
<summary>Solution</summary>

Intentionally change set/binding or 2D to 2D-array in an isolated copy. The independent interface check should reject it before dispatch/draw; never use an invalid descriptor in the real scene. Restore exact original.

</details>

**2.** What verdict if shader compilation and ABI checks pass, but no native GPU capture exists?

<details>
<summary>Solution</summary>

Offline compile/ABI PASS; native image, visual quality, performance and release HOLD/NOT_RUN. Publish the source and scoped receipts only, not a fictitious frame.

</details>

## Resources

- [Vulkan shader interfaces](https://docs.vulkan.org/spec/latest/chapters/interfaces.html)
- [GPU timestamp queries](https://docs.vulkan.org/samples/latest/samples/api/timestamp_queries/README.html)
- [SPIR-V tools](https://github.com/KhronosGroup/SPIRV-Tools)

[Previous lesson](../09-migration-and-validation/) · [Next lesson](../journal/)
