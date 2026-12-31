---
title: "LOD adaptativo y recetas compactas"
sidebar:
  order: 9
  label: "LOD adaptativo y recetas compactas"
---

## Idea

Elegir detalle por huella proyectada, no solo distancia. Zoom cambia focal efectiva; usar histéresis, presupuesto, semillas deterministas y caché acotada. Una receta compacta puede regenerar apariencia; contar dependencias, caché, carga fría y decodificador. Preservar terreno medido aparte.

<img src="../../../gaussian-splatting-lab/es-09.svg" alt="3. Profundidad de malla y presupuesto de detalle" loading="lazy">

*Diagrama ilustrativo, sin prueba GPU nativa.* [Abrir laboratorio visual interactivo](../../../gaussian-splatting-lab/es.html)

## Ejemplo

```csharp
using System;

double pixels = 800 * 4.0 / 20 * 0.1;
bool promote = pixels > 8;
Console.WriteLine($"{pixels}, {promote}");
```

**Resultado matemático esperado:** 16 px, True.

**Salida C# observada en Windows (cultura invariante):** `16, True`

## Ejercicio 1

Quita zoom 4×. ¿Promoción?

<details>
<summary>Solución</summary>

4 px, falso.

</details>

## Ejercicio 2

¿Por qué umbrales distintos de entrada/salida?

<details>
<summary>Solución</summary>

Evitar alternancias cerca del límite.

</details>

## Fuentes primarias

- [https://nvpro-samples.github.io/vk_gaussian_splatting/](https://nvpro-samples.github.io/vk_gaussian_splatting/)
- [https://learn.microsoft.com/dotnet/csharp/fundamentals/types/records](https://learn.microsoft.com/dotnet/csharp/fundamentals/types/records)
