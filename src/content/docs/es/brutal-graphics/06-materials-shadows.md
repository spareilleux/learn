---
title: "Materiales, sombras y atmósfera"
sidebar:
  order: 6
---

## Qué aprenderás

Superficie convincente exige luz lineal coherente, albedo, normales, rugosidad y respuesta metálica. Geometría aporta silueta/oclusión; rugosidad da reflejos. Grano fino de ruido mundo o triplanar requiere filtrado a distancia; contraste no sustituye geometría medida.

<img src="../../../brutal-graphics-lab/es/06.svg" alt="Esquema original, no captura del motor: Albedo / normal → Dirección luz → Profundidad sombra → Directa + indirecta → Exposición" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principio y diseño

Shadow map genera profundidad desde luz, compara receptor. Sesgo equilibra auto-sombra y sombra separada; cascadas/resolución ajustan detalle cerca/lejos. Sombra contacto, oclusión malla y shading son distintos. Comparar cámara/luz/exposición iguales; paleta ilustrativa no es astronomía observada. Miniatura omite especular, normalización π, indirecta y tone mapping.

## Caso público documentado

Scaffold público Planetary prueba sombras y bordes. Gavarnie distingue relieve medido, Sol/sombras calculados, tinte calizo, agua y detalles ilustrativos. Mejorar visibilidad sin cambiar terreno.

## Miniatura CPU original (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
using System.Globalization;
double albedo=0.6,ndotl=0.5;
foreach(int visibility in new[]{1,0})
 Console.WriteLine((albedo*Math.Max(0,ndotl)*visibility).ToString("F2",CultureInfo.InvariantCulture));
```

Salida analítica esperada, no observada:

```text
0.30
0.00
```

## Ejercicio

Albedo 0,6, coseno 0,5, visibilidad 1 y luego 0: contribución directa? ¿Qué queda en sombra?

<details>
<summary>Solución</summary>

0,30 y 0,00 directos. Luz indirecta/ambiental puede quedar. Píxel oscuro no prueba dueño de sombra.

</details>

## Fuentes primarias

- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)
- [Earth Expeditions public source](https://github.com/GuitarAlchemist/earth-expeditions)
- [Khronos glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
- [NVIDIA hybrid lighting/shadows](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/lighting_and_shadows/)

[Inicio del curso](../) · [Siguiente lección](../07-gpu-diagnostics/)
