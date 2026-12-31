---
title: "Progress journal"
sidebar:
  order: 99
---

## 2026-12-30 — initial source-only edition

Read official BRUTAL documentation and public project README files. The key finding is that the framework exposes tools, but application ownership, asset provenance, renderer correctness and diagnostic evidence must be designed. Eight original miniatures and diagrams prepared; no compiler or GPU executed.

- [1. Framework, engine and frame ownership](../01-framework-and-frame/) — SOURCE_READ / NOT_RUN
- [2. Asset import and mesh conventions](../02-meshes-and-assets/) — SOURCE_READ / NOT_RUN
- [3. Composable geometry: Lego-style blocks](../03-lego-composition/) — SOURCE_READ / NOT_RUN
- [4. Camera, optical scope and telemetry](../04-camera-scope-telemetry/) — SOURCE_READ / NOT_RUN
- [5. Terrain tiles, LOD and streaming](../05-terrain-lod-streaming/) — SOURCE_READ / NOT_RUN
- [6. Materials, shadows and atmospheric depth](../06-materials-shadows/) — SOURCE_READ / NOT_RUN
- [7. GPU profiling and reproducible diagnostics](../07-gpu-diagnostics/) — SOURCE_READ / NOT_RUN
- [8. Hybrid meshes, Gaussian splats and research capstone](../08-hybrid-capstone/) — SOURCE_READ / NOT_RUN

## Next validation

On an isolated authorized machine: compile each original CPU miniature, compare exact stdout, then try the official upstream window/triangle, validation layers, synthetic hot reload and a single native frame. Record versions, exact hashes, failures, before/after. A native hybrid experiment requires independent approval and actual GPU data.

[BRUTAL for graphics developers](../)
