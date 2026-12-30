---
title: "3 - Interoperabilidad: Rust, C# y lenguajes experimentales"
description: "Interoperabilidad: Rust, C# y lenguajes experimentales"
sidebar:
  order: 3
---

## Concepto

Esquema versionado, unidades, valores finitos, errores, límites y casos deterministas crean una frontera entre implementaciones. [Blood](https://github.com/anomalyco/blood) y [Rattle](https://github.com/anthropics/rattle) son experimentos opcionales; un contrato formal prueba solo su propiedad especificada bajo supuestos.

## Ejemplo

Dos implementaciones independientes calculan la media de [1, 2, 3]. El contrato tipado acepta vectores finitos no vacíos, devuelve un número y rechaza entradas incorrectas.

## Ejercicio

Escriba el resultado y dos mutaciones; explique la garantía adicional de una prueba formal.

<details>
<summary>Solución</summary>

Media = 2. Entrada vacía y datos no numéricos deben rechazarse, no sustituirse en silencio. La propiedad « resultado entre mínimo y máximo » va más allá de ese ejemplo; no valida unidades del llamador. Mantenga Rust/C# como referencia hasta que el adaptador cumpla el contrato.

</details>

## Lectura adicional

- [Rust para C#/Java](../../rust-for-csharp-java/)
- [C# avanzado](../../csharp-advanced/)

[Diario de aprendizaje](../journal/)
