---
title: "Trazado de rayos: VK3DGRT"
sidebar:
  order: 5
  label: "Trazado de rayos: VK3DGRT"
---

## Idea

RTX usa estructuras de aceleración e intersecciones; los rayos evalúan respuestas de partículas volumétricas. Permite consultas secundarias pero construcción, actualización, recorrido y memoria pueden costar mucho. Una intersección no implica superficie opaca.

## Ejemplo

```csharp
using System;

double near = 2, far = 7, opaqueDepth = 5;
Console.WriteLine($"{near < opaqueDepth}, {far < opaqueDepth}");
```

**Resultado matemático esperado:** True, False.

**Salida C# observada en Windows (cultura invariante):** `True, False`

## Ejercicio 1

Pon opaqueDepth a 1. ¿Qué pasa?

<details>
<summary>Solución</summary>

Ninguna intersección ilustrativa.

</details>

## Ejercicio 2

¿Qué costes además del rayo?

<details>
<summary>Solución</summary>

Memoria y construcción/actualización de estructuras.

</details>

## Fuentes primarias

- [https://research.nvidia.com/labs/toronto-ai/3DGRT/](https://research.nvidia.com/labs/toronto-ai/3DGRT/)
