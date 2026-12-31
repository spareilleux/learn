---
title: "Perfilado GPU y diagnóstico reproducible"
sidebar:
  order: 7
---

## Qué aprenderás

Tiempo frame ≠ GPU. Medir por separado CPU actualización/grabación/envío, esperas, adquisición, pases GPU y cadencia pantalla. Timestamps Vulkan requieren bits válidos, periodo, disponibilidad, ubicación y wrap. No disponible no es cero. Dos timestamps no prueban escaneo ni latencia total.

<img src="../../../brutal-graphics-lab/es/07.svg" alt="Esquema original, no captura del motor: Escena fijada → Tiempo CPU → Timestamps GPU → A / B / A → Recibo" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principio y diseño

Congelar build, driver, resolución, cámara, semilla, ajustes, hashes fuente/escena. Misma carga, calentamiento, A/B/A aleatorios, mediana/p95/frames perdidos en vez de FPS máximo. Inspeccionar validación y RenderDoc documentado. Vincular identidad frame; OFF→ON→OFF. Diferencias fuera de zona, evidencia vieja o desconocida ⇒ HOLD.

## Caso público documentado

Scripts públicos Planetary: hot reload, resize, sombras, marcha, borde y sombra terreno; shader check offline. Distinguir compilación, CPU, frame GPU real, tiempo o modelo matemático. README Colossus separa historia y prueba fresca.

## Miniatura CPU original (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
using System.Globalization;
long start=1000,end=7000;double nsPerTick=2;
Console.WriteLine(((end-start)*nsPerTick/1e6).ToString("F3",CultureInfo.InvariantCulture)+" ms");
var ms=new[]{10,11,11,12,50};
Console.WriteLine($"median={ms[2]}, p95={ms[(int)Math.Ceiling(.95*ms.Length)-1]}");
```

Salida analítica esperada, no observada:

```text
0.012 ms
median=11, p95=50
```

## Ejercicio

6000 ticks a 2 ns? ¿Por qué p95=50 para 10,11,11,12,50 con rango superior?

<details>
<summary>Solución</summary>

12 000 ns = 0,012 ms. Rango ceil(0,95×5)=5 da 50; mediana oculta pico. Más muestras y validez explícita.

</details>

## Fuentes primarias

- [Khronos Vulkan timestamp tutorial](https://docs.vulkan.org/samples/latest/samples/api/timestamp_queries/README.html)
- [Vulkan query specification](https://docs.vulkan.org/spec/latest/chapters/queries.html)
- [BRUTAL samples](https://github.com/ahwootech/BRUTAL/blob/main/samples/README.md)
- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)

[Inicio del curso](../) · [Siguiente lección](../08-hybrid-capstone/)
