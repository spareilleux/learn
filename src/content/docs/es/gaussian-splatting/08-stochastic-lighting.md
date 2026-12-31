---
title: "Transparencia estocástica e iluminación"
sidebar:
  order: 8
  label: "Transparencia estocástica e iluminación"
---

## Idea

La transparencia estocástica muestrea visibilidad en vez de sumar todas las capas; alpha 0,25 representa un cuarto esperado de decisiones Bernoulli independientes. Medir varianza, sobre todo movimiento y zoom. Las sombras exigen visibilidad/transmitancia coherentes; una apariencia horneada no necesariamente admite relighting.

## Ejemplo

```csharp
using System;

double a = 0.25;
int n = 100;
Console.WriteLine($"{n * a}, {Math.Sqrt(n * a * (1 - a)):F2}");
```

**Resultado matemático esperado:** Esperanza 25; desviación estándar ≈4.33.

**Salida C# observada en Windows (cultura invariante):** `25, 4.33`

## Ejercicio 1

Pon n=400. ¿Esperanza y desviación?

<details>
<summary>Solución</summary>

100, √75≈8,66.

</details>

## Ejercicio 2

¿Misma media implica estabilidad visual igual?

<details>
<summary>Solución</summary>

No; importan varianza y correlación temporal.

</details>

## Fuentes primarias

- [https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/stochastic_transparency/](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/stochastic_transparency/)
- [https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/lighting_and_shadows/](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/lighting_and_shadows/)
