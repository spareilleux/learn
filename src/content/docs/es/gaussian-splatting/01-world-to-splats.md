---
title: "Del mundo a las gaussianas"
sidebar:
  order: 1
  label: "Del mundo a las gaussianas"
---

## Idea

Una gaussiana describe centro, covarianza (forma y orientación), color y opacidad. La reconstrucción fotográfica optimiza parámetros a partir de vistas calibradas de entrenamiento y valida con imágenes reservadas; la generación procedural deriva los parámetros de una receta determinista. No son medidas geológicas.

## Ejemplo

```csharp
using System;

var s = new Splat(1, 2, 3, 0.5);
Console.WriteLine(s.Alpha);
record Splat(double X, double Y, double Z, double Alpha);
```

**Resultado matemático esperado:** Alpha = 0.5.

**Salida C# observada en Windows (cultura invariante):** `0.5`

## Ejercicio 1

¿Qué valores pueden generarse en vez de medirse?

<details>
<summary>Solución</summary>

Campos de apariencia etiquetados ilustrativos; terreno medido separado.

</details>

## Ejercicio 2

¿Qué significa α=0?

<details>
<summary>Solución</summary>

Sin contribución.

</details>

## Fuentes primarias

- [https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/](https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/)
