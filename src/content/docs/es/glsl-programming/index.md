---
title: "GLSL para Vulkan — del píxel al terreno"
description: "Diez lecciones de GLSL, laboratorio visual, shaders originales y 20 ejercicios corregidos."
sidebar:
  order: 0
---

Conoces algo de programación (C#, Rust, Go, Java o similar) y quieres comprender shaders. No se supone experiencia 3D. Observa, predice valores y revisa código. Misión final: material de terreno reutilizable y acotado para pipeline Vulkan y comparación disciplinada GLSL→Slang. Complementa curso general/Slang y profundiza semántica GLSL, ABI host, texturas, sombras, profundidad y validación.

<img src="../../glsl-lab/es/pipeline.svg" alt="De clip a color" loading="lazy">

[Abrir laboratorio interactivo](../../glsl-lab/es/)

## Estado de verificación

Controles estáticos y cálculos CPU incluidos. glslang/spirv-val ausentes de PATH de preparación, no ejecutados; Vulkan nativo, navegador visual y tiempos device NOT_RUN. Laboratorio ilustrativo CPU/navegador, no frame nativo, geometría medida ni benchmark.

Editor y terminal. Opcional: Vulkan SDK o glslang/spirv-val instalados, controlador compatible y aplicación host para dibujar. Sin instalador aquí. Fuentes originales, no aplicación host completa. Modelos CPU y laboratorio navegador independientes de GPU; compilación real y render nativo NOT_RUN.

Compilación opcional (solo herramientas ya instaladas):

```sh
glslangValidator -V --target-env vulkan1.0 triangle.vert -o triangle.vert.spv
spirv-val --target-env vulkan1.0 triangle.vert.spv
spirv-dis triangle.vert.spv -o triangle.vert.spvasm
```

Cada listado corresponde a etapa autónoma original en code/glsl-programming. Une vertex/fragment solo con interfaces compatibles. Fragmentos material, huella, sombra, debug y terreno se asocian a surface.vert; etapas triangle juntas. Compute separado. Hace falta host y validación de pipeline reales.

## Diez lecciones

1. [GLSL y la cadena de Vulkan](01-language-and-toolchain/)
2. [Interfaces vértice-fragmento e interpolación](02-interpolation-and-rasterization/)
3. [Espacios, matrices y precisión de profundidad](03-spaces-matrices-and-depth/)
4. [Descriptores, std140/std430 y ABI SPIR-V](04-descriptors-and-memory-layout/)
5. [Texturas, derivadas y detalle proyectado](05-textures-derivatives-and-lod/)
6. [Luz lineal, normales y materiales](06-linear-light-and-materials/)
7. [Mapas de sombras, sesgo y contacto](07-shadow-maps-and-depth/)
8. [Cómputo, buffers y sincronización](08-compute-and-synchronization/)
9. [Diagnóstico GLSL y medición GPU](09-diagnosis-and-performance/)
10. [Proyecto: material de terreno y migración a Slang](10-terrain-capstone-and-slang-migration/)

[Curso compañero: Slang, GLSL y Vulkan](../shader-programming/)

[Diario fechado y alcance](journal/)

## Fuentes primarias

- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Khronos glslang](https://github.com/KhronosGroup/glslang)
- [SPIRV-Tools](https://github.com/KhronosGroup/SPIRV-Tools)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)
- [Slang SPIR-V target specifics](https://docs.shader-slang.org/en/latest/external/slang/docs/user-guide/a2-01-spirv-target-specific.html)

- [Diario del proyecto Planetary](../planetary-expeditions/journal/)
