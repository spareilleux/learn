---
title: "Registro"
description: "Experimentos y notas fechadas."
sidebar:
  order: 99
---

## Progreso

- [x] [Tu primer shader](../01-first-shader/)
- [x] [Vértices, fragmentos e interpolación](../02-triangle-pipeline/)
- [x] [Espacios, matrices y normales](../03-spaces-and-transforms/)
- [x] [Texturas, samplers y ABI de descriptores](../04-resources-and-abi/)
- [x] [Iluminación, color y materiales físicos](../05-light-and-materials/)
- [x] [Materiales procedurales, LOD y antialiasing](../06-procedural-terrain/)
- [x] [Compute shaders y sincronización](../07-compute-and-synchronization/)
- [x] [Integrar shaders en Vulkan de forma segura](../08-vulkan-integration/)
- [x] [Migrar GLSL a Slang demostrando paridad](../09-migration-and-validation/)
- [x] [Proyecto final: un material de terreno reproducible](../10-terrain-capstone/)
- [x] Ejemplos compilados offline y reflexión estructural limitada
- [ ] Validadores GLSL/SPIR-V autónomos y ejecución GPU nativa

## Experimentos

| Pregunta | Hipótesis previa | Resultado | Veredicto |
|---|---|---|---|
| ¿Compilan ambos lenguajes offline? | Cada etapa elegida debería compilar. | 24 controles etapa/ABI positivos, 1 negativo; véase recibo. | Confirmado para esos archivos. |
| ¿Muestreo equivalente exige layouts distintos? | Sampler separado y combinado difieren. | Slang (1,0),(1,1); GLSL combinado (1,0). | Confirmado estructuralmente. |
| ¿Migración garantiza 60 FPS? | Compilar no basta. | No hay timestamps GPU. | No medido. |

## 2026-12-30 - Laboratorio offline y límites de compilador verde

Diez lecciones y ejemplos. Slang 2026.24.2 en Windows compila 24 casos positivos; identificador indefinido rechazado con E30015. Primer ensayo revela limitación de frontend GLSL: sintaxis sampler separado rechazada. Conservamos fuente para futura prueba glslang independiente y añadimos variante combinada que muestra diferencia real de descriptores. Array 2D refleja dimensión distinta. Listado matricial difiere en operación: falta prueba vertex entre lenguajes. Evidencia fuente/estructura binaria offline, no píxeles reales. Véase [código original y recibo](https://github.com/spareilleux/learn/tree/main/code/shader-programming).

Una migración distinta de terreno inspirada en paisajes como el circo de Gavarnie motivó familias pequeñas con interfaces fijadas antes de juzgar imágenes. El curso usa colores y geometría sintéticos; no reproduce imágenes, assets privados, benchmarks ni operaciones no publicadas. La próxima entrada registrará capturas A/B/A independientes y tiempos reales solo cuando existan.

## Por verificar

- glslangValidator y spirv-val autónomos; fuente sampler separado; repetición multi-OS.
- Módulos Vulkan nativos, matriz, descriptores, sincronización, frame y tiempo real.
- A/B/A con parámetros deterministas iguales; calidad y rendimiento.

## Preguntas abiertas

- ¿Qué anfitrión común puede ejercer todos los layouts sin inventar segundo renderer?
- ¿Qué umbral de diferencia de imagen es significativo para cada familia?


## 2026-12-30 — Laboratorio visual

Se añadieron seis pasos ilustrados y un laboratorio de navegador sin conexión. Las ilustraciones se generan con formas numéricas sencillas, no con Vulkan ni datos medidos.

[Laboratorio interactivo (sin instalación)](../../../shader-lab/es/)
