---
title: "Mallas, Gaussian splats y proyecto de investigación"
sidebar:
  order: 8
---

## Qué aprenderás

Malla aporta topología, superficies, profundidad, geometría estable y proxy colisión. Gaussian splats son primitivas suaves de radiancia dependiente de vista, observadas o sintetizadas. Híbrido puede rasterizar splats primarios y profundidad malla y trazar rayos secundarios. Muestra Vulkan NVIDIA describe variantes; referencia investigación, no implementación BRUTAL/Planetary entregada.

<img src="../../../brutal-graphics-lab/es/08.svg" alt="Esquema original, no captura del motor: Malla / profundidad → Splat / microdetalle → Compuesto → A / B / A → Tamaño + calidad + tiempo" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principio y diseño

Fijar dueño profundidad, transparencia, orden, luz, vectores movimiento, estabilidad temporal. Mantener solo malla de referencia; detalle IA nunca autoriza colisión. Micromodelo aprendido necesita pares calibrados, huella física, vistas reservadas y derechos; comparar baseline analítica y división entrenamiento/test fija. Medir bytes, VRAM, tiempo GPU, error, parpadeo y localidad por separado.

## Caso público documentado

Proyecto propuesto: malla sintética con tres bloques, cámara/luz fijas, cupón Gaussian/material opcional. Fijar hashes fuente/receta; OFF0/OFF1/A y un B y C; verificar pose, restauración exacta y cambio significativo localizado. RTX real antes de afirmar ejecución nativa. Jezero hacia Gavarnie, Colossus solo arquitectura fuente; sin assets privados ni ensayos.

## Miniatura CPU original (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
int baselineBytes=1000,candidateBytes=500;
int outside=0,insideMeaningful=7;bool restored=true;
Console.WriteLine($"size reduction={(baselineBytes-candidateBytes)*100/baselineBytes}%");
Console.WriteLine(restored&&outside==0&&insideMeaningful>=8?"coupon PASS":"coupon HOLD");
```

Salida analítica esperada, no observada:

```text
size reduction=50%
coupon HOLD
```

## Ejercicio

1000→500 bytes, restauración exacta, cero cambio fuera y siete significativos dentro (mínimo sintético ocho): ¿éxito?

<details>
<summary>Solución</summary>

Reducción 50% solo del payload de juguete; coupon HOLD. Tamaño/CPU no prueban calidad/velocidad GPU. Separar derechos, evidencia, despliegue.

</details>

## Fuentes primarias

- [NVIDIA Vulkan hybrid Gaussian renderer](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/hybrid_rendering_3d_gaussians/)
- [NVIDIA hybrid lighting/shadows](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/lighting_and_shadows/)
- [NVIDIA renderer pipeline guide](https://nvpro-samples.github.io/vk_gaussian_splatting/user-guides/renderer-pipelines/)
- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)
- [Earth Expeditions public source](https://github.com/GuitarAlchemist/earth-expeditions)
- [GA BRUTAL source evaluation](https://github.com/GuitarAlchemist/ga-brutal)

[Inicio del curso](../)
