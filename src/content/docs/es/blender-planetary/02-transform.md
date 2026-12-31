---
title: "Coordenadas, escala y origen"
sidebar:
  order: 2
---

## Concepto

[Blender](https://docs.blender.org/manual/en/5.0/scene_layout/object/editing/apply.html) — Distingue puntos locales, transformación del objeto y coordenadas del mundo. El origen es el pivote. Para un objeto simple sin padre: x_mundo = traslación + rotación × escala × x_local. Un hijo hereda transformaciones de su padre.

<img src="../../../blender-visuals/es-02-transform.svg" alt="Diagrama didáctico original, no captura: Coordenadas, escala y origen" loading="lazy">

*Diagrama didáctico original, no captura.*

## Paso a paso

1. Elige Metric y Unit Scale 1.
2. Fija dimensiones 1 × 0,5 × 0,5 m en Item (N).
3. Mueve 2 m en X con G X 2.
4. Gira 90° alrededor de Z con R Z 90.
5. Deshaz el giro; en modo objeto usa Object → Apply → Scale solo en el marcador estático.
6. Compara dimensiones y factores.
7. Sitúa el origen en la base para colocarlo.

## Ejemplo razonado (esperado, no medido)

El punto local (1,0,0) escalado por 2 y trasladado +3 en X resulta (5,0,0), sin rotación ni padre.

## Ejercicios

1. ¿Qué cambia al aplicar escala a una malla estática?

<details>
<summary>Solución 1</summary>

La escala pasa a los puntos de la malla; la escala del objeto vuelve a 1 sin cambiar el aspecto.

</details>

2. ¿Por qué no aplicar transformaciones a un rig animado sin comprobar?

<details>
<summary>Solución 2</summary>

Animaciones, restricciones, pose de reposo y parentesco podrían quedar incoherentes.

</details>

## Referencia oficial

- [Coordenadas, escala y origen](https://docs.blender.org/manual/en/5.0/scene_layout/object/editing/apply.html)


[Volver a misión](../) · [Lección anterior](../01-mesh/) · [Lección siguiente](../03-topology/)
