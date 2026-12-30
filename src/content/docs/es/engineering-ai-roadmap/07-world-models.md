---
title: "7 - JEPA y sistemas de aprendizaje"
description: "JEPA y sistemas de aprendizaje"
sidebar:
  order: 7
---

## Concepto

Un codificador convierte observaciones en representaciones. Un predictor estima representaciones futuras; aprendizaje supervisado usa etiquetas y refuerzo usa recompensa. [V-JEPA 2](https://ai.meta.com/research/publications/v-jepa-2-self-supervised-video-models-enable-understanding-prediction-and-planning/) es ejemplo de investigación, no garantía de generalización a nuestra simulación.

## Ejemplo

Un agente virtual predice la siguiente observación de un terreno tras una acción. Compare predicción constante, predictor supervisado pequeño y modelo latente en iguales escenarios reservados.

## Ejercicio

Escriba un experimento con semillas fijas, conjuntos de entrenamiento y prueba separados y métricas de éxito.

<details>
<summary>Solución</summary>

Usar iguales datos, presupuesto de acciones y partición; medir error de predicción, resultados y coste computacional en varias semillas. Informar fallos e incertidumbre. No inferir seguridad de despliegue a partir del error latente.

</details>

## Lectura adicional

- [Aprendizaje automático en IX](../../machine-learning-ix/)

[Diario de aprendizaje](../journal/)
