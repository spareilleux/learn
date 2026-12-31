---
title: "Animación y tiempos"
sidebar:
  order: 7
---

## Concepto

[Blender](https://docs.blender.org/manual/en/5.0/animation/introduction.html) — Un fotograma clave guarda una propiedad en un instante; interpolar llena valores intermedios. Una Action agrupa canales animados. Un bucle debe unir pose y, cuando proceda, velocidad. Root motion mueve un objeto o raíz designada, no prueba apoyo.

<img src="../../../blender-visuals/es-07-animation.svg" alt="Diagrama didáctico original, no captura: Animación y tiempos" loading="lazy">

*Diagrama didáctico original, no captura.*

## Paso a paso

1. Anima el demostrador de lección 6 a 24 fps.
2. Fotograma 1: rotación neutra e inserta clave Rotation mediante menú contextual de propiedad.
3. En 13, flexión moderada y clave Rotation; en 25 repite pose inicial.
4. Revisa claves en Dope Sheet y compara Linear/Bezier en Graph Editor.
5. Reproduce; el cuadro 25 duplica la costura.
6. Para bucle de un segundo a 24 fps, usa cuadros 1–24 si el flujo lo permite.

## Ejemplo razonado (esperado, no medido)

Tiempo entre cuadros 1 y 25: (25−1)/24 = 1 s. Linear permite calcular valor intermedio; Bézier no obliga velocidad constante.

## Ejercicios

1. ¿Por qué puede dar tirón el bucle aunque coincidan poses finales?

<details>
<summary>Solución 1</summary>

Derivadas finales pueden diferir; revisa tangentes y costura.

</details>

2. ¿Un bucle de marcha demuestra locomoción?

<details>
<summary>Solución 2</summary>

No; apoyos, estabilidad y desplazamiento requieren evidencias simuladas separadas.

</details>

## Referencia oficial

- [Animación y tiempos](https://docs.blender.org/manual/en/5.0/animation/introduction.html)


[Volver a misión](../) · [Lección anterior](../06-rig/) · [Lección siguiente](../08-gltf/)
