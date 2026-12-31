---
title: "Renderizado, shaders e investigación científica"
sidebar:
  order: 3
---

Las elevaciones medidas y fuentes científicas documentadas son distintas de piedras, materiales, atmósfera y detalles finos procedurales o inventados. Los mosaicos y generación determinista reducen datos. El zoom telescópico revela las transiciones de detalle; plausibilidad visual no es verdad científica.

- [Programación de shaders y Slang](../../shader-programming/) y [diario](../../shader-programming/journal/).
- [Gaussian splatting](../../gaussian-splatting/) y [diario](../../gaussian-splatting/journal/).
- [Three.js](../../threejs/), [computación visual de Streeling](../../streeling/visual-computing/) y [teoría de la información](../../streeling/information-theory/).

La [investigación de NVIDIA sobre renderizado híbrido](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/hybrid_rendering_3d_gaussians/) sugiere mallas, detalle gaussiano local y trazado selectivo de rayos. Investigación, no prueba de motor integrado. Fijar cámara, geometría, luz y entradas; comparar regiones de imagen, estabilidad temporal, percentiles de tiempo de fotograma, memoria y tamaño de recursos. Compilar shaders no demuestra Vulkan nativo; los splats no son geometría de colisión. Comparar detalle aprendido compacto con la receta determinista antes de aceptar mejoras. [Medios históricos y créditos](../../demos/).

- [Blender en Planetary](../../blender-planetary/) · [diario](../../blender-planetary/journal/)
- [Programación de shaders GLSL](../../glsl-programming/) · [diario](../../glsl-programming/journal/)
- [BRUTAL para desarrolladores gráficos](../../brutal-graphics/) · [diario](../../brutal-graphics/journal/)
