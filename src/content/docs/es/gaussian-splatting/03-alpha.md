---
title: "Opacidad y composición"
sidebar:
  order: 3
  label: "Opacidad y composición"
---

## Idea

La huella tiene opacidad a exp(-q/2), q es la distancia de Mahalanobis cuadrada. Componemos de delante hacia atrás: C += T α c y T *= (1-α). El orden importa; el color premultiplicado ya vale αc. La profundidad opaca oculta contribuciones posteriores.

<img src="../../../gaussian-splatting-lab/es-03.svg" alt="2. Superponer colores translúcidos en profundidad" loading="lazy">

*Diagrama ilustrativo, sin prueba GPU nativa.* [Abrir laboratorio visual interactivo](../../../gaussian-splatting-lab/es.html)

## Ejemplo

```csharp
using System;

double red = 0.5, blue = (1 - 0.5) * 0.5;
double transmittance = (1 - 0.5) * (1 - 0.5);
Console.WriteLine($"{red}, {blue}, {transmittance}");
```

**Resultado matemático esperado:** (0.5, 0.25, 0.25).

**Salida C# observada en Windows (cultura invariante):** `0.5, 0.25, 0.25`

## Ejercicio 1

Invierte rojo y azul. ¿Qué cambia?

<details>
<summary>Solución</summary>

Rojo 0,25, azul 0,5; T sigue 0,25.

</details>

## Ejercicio 2

Si q=0, ¿opacidad?

<details>
<summary>Solución</summary>

a.

</details>

## Fuentes primarias

- [https://docs.vulkan.org/spec/latest/chapters/framebuffer.html](https://docs.vulkan.org/spec/latest/chapters/framebuffer.html)
