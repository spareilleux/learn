---
title: "Teselas de terreno, LOD y streaming"
sidebar:
  order: 5
---

## Qué aprenderás

Grilla de alturas registra paso, referencia, datum vertical y máscara ausente. n×n muestras forman (n−1)² celdas, normalmente dos triángulos por celda. Preservar alturas medidas, alinear solapamiento en marco local. Ausencia no es cero; microdetalle shader no aumenta resolución fuente.

<img src="../../../brutal-graphics-lab/es/05.svg" alt="Esquema original, no captura del motor: Muestras fuente → Tesela local → LOD cerca / lejos → Borde → Cambio atómico" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principio y diseño

LOD cerca/medio/lejos: error explícito, límites y borde. Error proyectado aumenta con focal, decrece con distancia. Presupuesto píxeles e histéresis evitan parpadeo; unir o morphing de bordes. Falda distante oculta grieta pero no es contacto medido. Preparar teselas verificadas, cambiar mundo atómicamente, retener buffers hasta retiro.

## Caso público documentado

Importador público Planetary extrae 512×512 muestras HiRISE cerca Jezero y tesela sur con una fila compartida. Ancla/dato inválido se rechaza. README Gavarnie distingue LiDAR IGN 1 m (mayoría), Copernicus 30 m fuera Francia, borde visible; terreno medido y detalle ilustrativo.

## Miniatura CPU original (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
const int n=512;
Console.WriteLine($"posts={n*n}, triangles={2*(n-1)*(n-1)}");
Console.WriteLine($"shared edge={n}");
```

Salida analítica esperada, no observada:

```text
posts=262144, triangles=522242
shared edge=512
```

## Ejercicio

¿Triángulos grilla completa 512×512? ¿Por qué no rellenar hueco con cero?

<details>
<summary>Solución</summary>

522 242 triángulos; 512 muestras borde común. Cero inventa altura y rompe bordes/contacto. Validar máscara y malla reales.

</details>

## Fuentes primarias

- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)
- [Earth Expeditions public source](https://github.com/GuitarAlchemist/earth-expeditions)
- [USGS Mars 2020 HiRISE terrain mosaic](https://astrogeology.usgs.gov/search/map/mars_2020_terrain_relative_navigation_hirise_dtm_mosaic)

[Inicio del curso](../) · [Siguiente lección](../06-materials-shadows/)
