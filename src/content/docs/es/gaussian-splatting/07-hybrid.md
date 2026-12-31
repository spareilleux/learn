---
title: "Híbrido y ray tracing billboard"
sidebar:
  order: 7
  label: "Híbrido y ray tracing billboard"
---

## Idea

VK3DGHR combina visibilidad primaria raster y consultas ray traced seleccionadas, por ejemplo secundarias. Billboard evalúa una primitiva orientada a cámara para rayos primarios para aproximar raster y ray tracing; los secundarios conservan elipsoides. Disponibilidad específica de la muestra NVIDIA.

### Disponibilidad del modo billboard

| Geometría | All/pass | Stochastic pass | Stochastic any-hit |
|---|---|---|---|
| AABB | Sí | Sí | Sí |
| Icosahedron | No | No | Sí |
| Sphere | No | No | Sí |

## Ejemplo

```csharp
using System;

bool primary = true, billboardEnabled = true;
Console.WriteLine(primary && billboardEnabled ? "billboard" : "ellipsoid");
```

**Resultado matemático esperado:** billboard.

**Salida C# observada en Windows (cultura invariante):** `billboard`

## Ejercicio 1

Pon primary=false. ¿Representación?

<details>
<summary>Solución</summary>

Elipsoide.

</details>

## Ejercicio 2

¿Esfera admite evaluación billboard determinista all/pass en esta muestra?

<details>
<summary>Solución</summary>

No; para billboard, solo stochastic any-hit.

</details>

## Fuentes primarias

- [https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/billboard_ray_tracing/#availability](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/billboard_ray_tracing/#availability)
- [https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/hybrid_rendering_3d_gaussians/](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/hybrid_rendering_3d_gaussians/)
