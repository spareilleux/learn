---
title: "Covarianza y elipses proyectadas"
sidebar:
  order: 2
  label: "Covarianza y elipses proyectadas"
---

## Idea

Para un elipsoide orientado, Σ = R diag(sx²,sy²,sz²)Rᵀ. El jacobiano J de la cámara da Σ₂ = JΣJᵀ cerca del punto. En el eje óptico, focal f y profundidad z dan escala f/z. Es una linealización local, no una proyección exacta.

<img src="../../../gaussian-splatting-lab/es-02.svg" alt="1. Una partícula 3D se vuelve una elipse suave" loading="lazy">

*Diagrama ilustrativo, sin prueba GPU nativa.* [Abrir laboratorio visual interactivo](../../../gaussian-splatting-lab/es.html)

## Ejemplo

```csharp
using System;

double f = 800, z = 20, sx = 0.1, sy = 0.2;
double px = f / z * sx, py = f / z * sy;
Console.WriteLine($"{px}, {py}");
```

**Resultado matemático esperado:** 4 px, 8 px.

**Salida C# observada en Windows (cultura invariante):** `4, 8`

## Ejercicio 1

Duplica z. ¿Qué ejes?

<details>
<summary>Solución</summary>

2 y 4 px.

</details>

## Ejercicio 2

¿Varianza inicial de pantalla en x?

<details>
<summary>Solución</summary>

4²=16 px².

</details>

## Fuentes primarias

- [https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/](https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/)
