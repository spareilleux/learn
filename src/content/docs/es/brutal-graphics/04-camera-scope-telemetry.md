---
title: "Cámara, visor óptico y telemetría"
sidebar:
  order: 4
---

## Qué aprenderás

Cámara: pose mundo, proyección, aspecto, política near/far y dueño de entrada. Origen flotante local preserva precisión sin mover jugador. Zoom reduce campo visual o sigue modelo óptico explícito, no teletransporte. Guardar/restaurar exactamente pose anterior.

<img src="../../../brutal-graphics-lab/es/04.svg" alt="Esquema original, no captura del motor: Dueño entrada → Pose cámara → Rayo mundo → Hit / miss → HUD mismo frame" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principio y diseño

Construir rayo mundo según dirección de visión. Azimut, elevación y rango pertenecen al mismo rayo y revisión; cielo solo da rango desconocido. Visor, mapa, modal y vehículo compiten por teclado/rueda: cada evento una vez a su dueño, bloquear al perder foco. Registrar pose, modo, frame y reloj.

## Caso público documentado

README público Gavarnie describe rueda visor, regreso exacto, azimut/elevación/rango del mismo rayo y rango desconocido hacia cielo. Marcha pública Planetary para en bordes/datos ausentes; Sol/resize conservan ubicación. Descripciones, no nuevos ensayos del curso.

## Miniatura CPU original (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
foreach(bool scope in new[]{false,true}) Console.WriteLine(scope?"scope":"map");
double? range=null;
Console.WriteLine(range.HasValue?"surface":"unknown range");
```

Salida analítica esperada, no observada:

```text
map
scope
unknown range
```

## Ejercicio

Visor activo, mapa visible: ¿quién recibe rueda? Sin impacto terreno, ¿rango?

<details>
<summary>Solución</summary>

Solo visor aquí; nunca zoom del mapa simultáneo. Rango desconocido, no cero ni far clip. Pose vieja o impacto sin vínculo no prueba telemetría.

</details>

## Fuentes primarias

- [Earth Expeditions public source](https://github.com/GuitarAlchemist/earth-expeditions)
- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)
- [Khronos Vulkan swapchain tutorial](https://docs.vulkan.org/tutorial/latest/03_Drawing_a_triangle/01_Presentation/01_Swap_chain.html)

[Inicio del curso](../) · [Siguiente lección](../05-terrain-lod-streaming/)
