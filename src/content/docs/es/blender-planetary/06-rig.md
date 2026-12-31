---
title: "Rig de un explorador articulado simple"
sidebar:
  order: 6
---

## Concepto

[Blender](https://docs.blender.org/manual/en/5.0/animation/armatures/index.html) — Un rig es una jerarquía de transformaciones controlables. Los huesos deforman mallas con pesos de vértice; una pieza mecánica rígida puede seguir un solo hueso o padre. Cinemática directa propaga giros; inversa resuelve articulaciones desde un extremo deseado.

<img src="../../../blender-visuals/es-06-rig.svg" alt="Diagrama didáctico original, no captura: Rig de un explorador articulado simple" loading="lazy">

*Diagrama didáctico original, no captura.*

## Paso a paso

1. Crea dos bloques rígidos, enlace superior e inferior, como demostrador de mesa original, no plano de robot.
2. Coloca orígenes en la bisagra y emparenta el inferior al superior mediante Object parenting.
3. Gira superior e inferior.
4. En copia separada añade Armature, extruye segundo hueso en edición, cambia a Pose Mode y gira cada uno.
5. Para una malla deformable prueba Armature Modifier y pesos; inspecciona influencias involuntarias.
6. Mantén piezas mecánicas rígidas.

## Ejemplo razonado (esperado, no medido)

Un vértice con pesos normalizados 0,75 y 0,25 sigue una mezcla de transformaciones. Un enlace rígido usa una influencia de 1 o un padre rígido adecuado.

## Ejercicios

1. ¿Qué piezas deben deformarse suavemente?

<details>
<summary>Solución 1</summary>

Una piel flexible, no dos piezas rígidas en una bisagra.

</details>

2. ¿Qué no demuestra un rig visual?

<details>
<summary>Solución 2</summary>

Par, equilibrio, contacto, factibilidad o seguridad del control real.

</details>

## Nuestro flujo real

El [experimento público de robots ficticios originales](https://github.com/GuitarAlchemist/planetary-expeditions/blob/71c99e909db11be0bbab85086080ae379a1150c3/experiments/fictional-robots/README.md) documenta piezas procedurales Blender 5.2 y exportación de triángulos evaluados, normales y datos materiales al formato del motor. No son robots NASA. El brazo de aula es ajeno y simple; una animación de autor no prueba movimiento simulado ni físico.

## Referencia oficial

- [Rig de un explorador articulado simple](https://docs.blender.org/manual/en/5.0/animation/armatures/index.html)


[Volver a misión](../) · [Lección anterior](../05-pbr/) · [Lección siguiente](../07-animation/)
