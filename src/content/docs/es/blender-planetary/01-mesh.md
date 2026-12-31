---
title: "Tu primera malla"
sidebar:
  order: 1
---

## Concepto

[Blender](https://docs.blender.org/manual/en/5.0/modeling/meshes/primitives.html) — Construye un marcador científico reconocible a escala de un metro desde un cubo. Un vértice es un punto, una arista une dos vértices y una cara delimita una superficie. Un cuadrilátero puede dividirse en dos triángulos; suavizar normales no altera la silueta.

<img src="../../../blender-visuals/es-01-mesh.svg" alt="Diagrama didáctico original, no captura: Tu primera malla" loading="lazy">

*Diagrama didáctico original, no captura.*

## Paso a paso

1. Abre Blender, elige General y guarda un archivo nuevo.
2. Entra en modo edición (Tab), selecciona la cara superior, extruye con E y reduce la cara nueva con S.
3. Activa alambre mediante Z → Wireframe.
4. Vuelve a Solid.
5. Inspecciona la orientación de caras y compara sombreado plano y suave en modo objeto.
6. Guarda una copia antes de continuar.

## Ejemplo razonado (esperado, no medido)

Un cubo intacto tiene 8 vértices, 12 aristas y 6 cuadriláteros, equivalentes a 12 triángulos. Extruir añade geometría; suavizar no.

## Ejercicios

1. ¿Por qué suavizar no redondea el contorno?

<details>
<summary>Solución 1</summary>

Las normales cambian la iluminación, no las posiciones.

</details>

2. ¿Cuántos triángulos representan 5 cuadriláteros ordinarios?

<details>
<summary>Solución 2</summary>

10, si cada cuadrilátero se triangula en dos.

</details>

## Referencia oficial

- [Tu primera malla](https://docs.blender.org/manual/en/5.0/modeling/meshes/primitives.html)


[Volver a misión](../) · [Lección siguiente](../02-transform/)
