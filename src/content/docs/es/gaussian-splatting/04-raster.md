---
title: "Rasterización: VK3DGSR"
sidebar:
  order: 4
  label: "Rasterización: VK3DGSR"
---

## Idea

La ruta raster NVIDIA proyecta gaussianas en huellas de pantalla y combina con un orden adecuado. Una tesela o scissor limita trabajo; ordenación y sobreimpresión crecen con solapamientos. Profundidad, cámara, exposición y color deben coincidir.

## Ejemplo

```csharp
using System;

var depths = new[] { 12.0, 3.0, 20.0 };
Array.Sort(depths);
Console.WriteLine(string.Join(", ", depths));
```

**Resultado matemático esperado:** 3, 12, 20 (orden de centros ilustrativo; sin garantía por rayo).

**Salida C# observada en Windows (cultura invariante):** `3, 12, 20`

## Ejercicio 1

Inserta profundidad 1. ¿Orden?

<details>
<summary>Solución</summary>

1,3,12,20.

</details>

## Ejercicio 2

¿Por qué no basta ordenar centros?

<details>
<summary>Solución</summary>

El orden local por rayo puede variar por píxel.

</details>

## Fuentes primarias

- [https://nvpro-samples.github.io/vk_gaussian_splatting/](https://nvpro-samples.github.io/vk_gaussian_splatting/)
