---
title: "Arnés de calidad reproducible"
sidebar:
  order: 10
  label: "Arnés de calidad reproducible"
---

## Idea

Comparar mismas rutas de cámara, zoom, semillas, tiempo y exposición entre referencia, splats raster e híbrido. Reservar vistas inéditas; informar percentiles de tiempo por cuadro, VRAM pico, bytes, inestabilidad temporal y diferencias fotográficas por separado. Aceptar con criterios predeclarados, paridad OFF y licencias. Una puntuación visual no prueba geología ni colisiones.

## Ejemplo

```csharp
using System;

double frameMs = 20, budgetMs = 1000.0 / 60;
bool passes = double.IsFinite(frameMs) && frameMs <= budgetMs;
Console.WriteLine(passes);
```

**Resultado matemático esperado:** False (20 ms = 50 FPS; 60 FPS presupuesto ≈16.67 ms).

**Salida C# observada en Windows (cultura invariante):** `False`

## Ejercicio 1

Usa 12 ms. ¿Pasa presupuesto?

<details>
<summary>Solución</summary>

Verdadero; equivalente 83,3 FPS, no benchmark medido.

</details>

## Ejercicio 2

¿Detalles sintéticos son mediciones?

<details>
<summary>Solución</summary>

No; documentar origen, licencias y si son medidos o inventados.

</details>

## Fuentes primarias

- [https://github.com/nvpro-samples/vk_gaussian_splatting](https://github.com/nvpro-samples/vk_gaussian_splatting)
- [https://learn.microsoft.com/dotnet/api/system.double.isfinite](https://learn.microsoft.com/dotnet/api/system.double.isfinite)
