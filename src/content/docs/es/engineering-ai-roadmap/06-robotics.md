---
title: "6 - Robótica simulada"
description: "Robótica simulada"
sidebar:
  order: 6
---

## Concepto

Un sistema de referencia fija direcciones y unidades. Cinemática describe movimiento, dinámica incluye masa, fuerza y contacto. Sensores simulados e incertidumbre deben ser explícitos.

## Ejemplo

Un rover virtual se detiene en pista plana en una repetición nominal, pero otra traza muestra salto de posición durante la parada. No se probó un robot físico.

## Ejercicio

Proponga un oráculo independiente de simulación para movimiento y parada.

<details>
<summary>Solución</summary>

Registrar pose, velocidad y contacto con tiempo; exigir continuidad de posición acotada y parada conforme a entradas controladas, repetir con superficie simulada e incertidumbre del sensor perturbadas. Separar aceptación virtual de validación física.

</details>

[Diario de aprendizaje](../journal/)
