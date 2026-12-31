---
title: "Proyección no lineal: VK3DGUT"
sidebar:
  order: 6
  label: "Proyección no lineal: VK3DGUT"
---

## Idea

La transformación unscented evalúa puntos sigma elegidos por una función no lineal para estimar momentos transformados. VK3DGUT aplica este enfoque a proyecciones de cámara no lineales; no es integral exacta ni trazado. Ejemplo pedagógico unidimensional.

## Ejemplo

```csharp
using System;

double Transform(double x) => x * x;
double estimate = (Transform(1) + Transform(3)) / 2;
Console.WriteLine(estimate);
```

**Resultado matemático esperado:** 5; transformación del centro 2 is 4.

**Salida C# observada en Windows (cultura invariante):** `5`

## Ejercicio 1

Usa puntos 0 y 4. ¿Estimación?

<details>
<summary>Solución</summary>

(0+16)/2=8.

</details>

## Ejercicio 2

¿Por qué no evaluar solo el centro?

<details>
<summary>Solución</summary>

La transformación no lineal y la media generalmente no conmutan.

</details>

## Fuentes primarias

- [https://research.nvidia.com/labs/toronto-ai/3DGUT/](https://research.nvidia.com/labs/toronto-ai/3DGUT/)
