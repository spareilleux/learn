---
title: "Topología y modelado"
sidebar:
  order: 3
---

## Concepto

[Blender](https://docs.blender.org/manual/en/5.0/modeling/meshes/structure.html) — La topología describe conexiones independientemente del contorno. Los bucles bien colocados ayudan a editar y deformar; triángulos largos y normales incoherentes causan problemas. Los objetos mecánicos suelen preferir biseles controlados al suavizado global.

<img src="../../../blender-visuals/es-03-topology.svg" alt="Diagrama didáctico original, no captura: Topología y modelado" loading="lazy">

*Diagrama didáctico original, no captura.*

## Paso a paso

1. Duplica el marcador para crear una carcasa.
2. En edición selecciona bordes exteriores y bisela con Ctrl+B, anchura moderada y 2 o 3 segmentos.
3. Inspecciona el contorno.
4. Añade un corte (Ctrl+R) solo si la forma lo requiere.
5. Compara sombreado plano/suave, inspecciona orientación y recalcula hacia fuera (Shift+N) en la carcasa cerrada.
6. Considera un proxy de colisión separado, sin afirmar prueba física.

## Ejemplo razonado (esperado, no medido)

Para un cubo cerrado, V−E+F = 8−12+6 = 2. Esta característica de Euler ayuda a comprobar una superficie cerrada tipo esfera; no valida toda la malla.

## Ejercicios

1. ¿Aumentar segmentos del bisel siempre conviene?

<details>
<summary>Solución 1</summary>

No: más geometría cuesta memoria y tiempo por imagen; compara contornos proyectados.

</details>

2. ¿Por qué comprobar la orientación de las caras?

<details>
<summary>Solución 2</summary>

Una normal invertida puede falsear iluminación o descarte de caras traseras.

</details>

## Referencia oficial

- [Topología y modelado](https://docs.blender.org/manual/en/5.0/modeling/meshes/structure.html)


[Volver a misión](../) · [Lección anterior](../02-transform/) · [Lección siguiente](../04-uv/)
