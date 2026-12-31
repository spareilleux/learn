---
title: "Gaussian splatting con C# - Misión"
sidebar:
  order: 0
  label: "Misión"
---

## Misión

Construir un pequeño laboratorio: explicar matemáticas y comparar raster, rayos e híbrido en una escena idéntica. Basta C# y álgebra básica; GPU opcional.

Intenta los ejercicios antes de abrir soluciones. Fuentes C# originales: diez programas exactos compilados y ejecutados en Windows (SDK .NET 10.0.116, runtime 10.0.16); GPU y otros sistemas siguen NOT_RUN. Cada archivo fuente es independiente.

## Requisitos

C# y álgebra básica; GPU no requerido.

## Plan

- [Del mundo a las gaussianas](./01-world-to-splats/)
- [Covarianza y elipses proyectadas](./02-covariance/)
- [Opacidad y composición](./03-alpha/)
- [Rasterización: VK3DGSR](./04-raster/)
- [Trazado de rayos: VK3DGRT](./05-ray/)
- [Proyección no lineal: VK3DGUT](./06-unscented/)
- [Híbrido y ray tracing billboard](./07-hybrid/)
- [Transparencia estocástica e iluminación](./08-stochastic-lighting/)
- [LOD adaptativo y recetas compactas](./09-lod-recipes/)
- [Arnés de calidad reproducible](./10-harness/)

## Recursos

- [Diario](./journal/)
- [NVIDIA Vulkan Gaussian Splatting](https://nvpro-samples.github.io/vk_gaussian_splatting/)
- [3D Gaussian Splatting](https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/)

## Abrir laboratorio visual interactivo

Este laboratorio visual simplificado explica el principio; no es un motor Vulkan, captura RTX, medida del terreno ni benchmark. Cambia un valor cada vez y predice el resultado.

[Abrir laboratorio visual interactivo](../../gaussian-splatting-lab/es.html)
