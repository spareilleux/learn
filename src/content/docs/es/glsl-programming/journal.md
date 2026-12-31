---
title: "Diario y verificación"
description: "Controles estáticos y cálculos CPU incluidos. glslang/spirv-val ausentes de PATH de preparación, no ejecutados; Vulkan nativo, navegador visual y tiempos device NOT_RUN. Laboratorio ilustrativo CPU/navegador, no frame nativo, geometría medida ni benchmark."
sidebar:
  order: 11
---

2026-12-31 — Primera edición GLSL dedicada, independiente del curso Slang. Ejemplos originales de etapas y modelos CPU deterministas. Inspiración Planetary para ABI exacta, filtrado de derivadas y separar pruebas sombras/profundidad; sin activos privados, capturas del usuario ni código del motor. No se afirma un render Planetary real.

Próximo hito: compilar etapas con glslang/spirv-val fijados, revisar interfaz reflejada y construir host mínimo. Capturas nativas A/B/A con vista fija para material, sombras y zoom. No conviertas aritmética/laboratorio en prueba nativa.

## Estado de verificación

Controles estáticos y cálculos CPU incluidos. glslang/spirv-val ausentes de PATH de preparación, no ejecutados; Vulkan nativo, navegador visual y tiempos device NOT_RUN. Laboratorio ilustrativo CPU/navegador, no frame nativo, geometría medida ni benchmark.

## Fuentes primarias

- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Khronos glslang](https://github.com/KhronosGroup/glslang)
- [SPIRV-Tools](https://github.com/KhronosGroup/SPIRV-Tools)
- [Vulkan Guide: Depth](https://docs.vulkan.org/guide/latest/depth.html)
- [Vulkan Guide: Shader memory layout](https://docs.vulkan.org/guide/latest/shader_memory_layout.html)
- [Vulkan Guide: Synchronization examples](https://docs.vulkan.org/guide/latest/synchronization_examples.html)
- [Slang SPIR-V target specifics](https://docs.shader-slang.org/en/latest/external/slang/docs/user-guide/a2-01-spirv-target-specific.html)
- [Slang matrix layout differences](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/a1-01-matrix-layout.html)

[Misión](../)
