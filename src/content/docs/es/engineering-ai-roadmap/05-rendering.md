---
title: "5 - Renderizado, niveles de detalle y compresión"
description: "Renderizado, niveles de detalle y compresión"
sidebar:
  order: 5
---

## Concepto

La geometría aporta estructura medible; rasterización, ray tracing y Gaussian splats responden a costes visuales distintos. Mipmaps y LOD eligen muestreo y detalle. Compresión sin pérdidas conserva bytes sin garantizar menor memoria GPU.

## Ejemplo

Una tesela ocupa 64 MB sin comprimir, 12 MB comprimida o se genera mediante receta de 1 MB en una tesela distinta de 64 MB. Véanse [renderizado híbrido gaussiano](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/hybrid_rendering_3d_gaussians/) y [Zstandard](https://meta.github.io/zstd/).

## Ejercicio

¿Qué tamaño importa para descarga, carga y render? Identifique un artefacto LOD y su prueba.

<details>
<summary>Solución</summary>

Medir por separado bytes del paquete, tiempo de descompresión, pico de memoria residente y error visual. Una receta no es sin pérdida salvo que los bytes reconstruidos coincidan; una costura visible exige comparación cerca/lejos con cámara fija. Separar geometría/contacto de aproximación visual.

</details>

## Lectura adicional

- [three.js](../../threejs/)

[Diario de aprendizaje](../journal/)
