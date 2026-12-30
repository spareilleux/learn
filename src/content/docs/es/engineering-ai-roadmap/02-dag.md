---
title: "2 - DAG y flujos reproducibles"
description: "DAG y flujos reproducibles"
sidebar:
  order: 2
---

## Concepto

Un grafo dirigido acíclico explicita dependencias y posibles niveles de ejecución. Tipar puertos e identificar entradas, versión de herramientas y salidas mediante huellas; la identidad de caché incluye dependencias relevantes.

## Ejemplo

Un flujo lee dos vectores acotados, calcula sus estadísticas independientemente y los compara. Lea [IX](https://github.com/GuitarAlchemist/ix) como ejemplo público de un motor de grafos componible, sin suponer una interfaz inédita.

## Ejercicio

Dibuje el grafo e identifique qué cambia al modificar el vector candidato. ¿Y si la comparación alimenta al lector?

<details>
<summary>Solución</summary>

Lecturas de referencia y candidato pueden ejecutarse en paralelo; estadísticas dependen de cada entrada y comparación de ambas. Cambiar candidato invalida recibos dependientes, no referencia. La arista de retorno al lector crea un ciclo: rechazarla. Una caché histórica no otorga permiso actual.

</details>

## Lectura adicional

- [Gaia](../../gaia/)
- [Redes de Petri](../../petri-nets/)

[Diario de aprendizaje](../journal/)
