---
title: "9 — Proyecto final: admisión de recursos con pruebas"
description: "Proyecto final: admisión de recursos con pruebas"
sidebar:
  order: 9
---

## Ejemplo comentado

Diseñe un registro ficticio fuera de línea: créditos actuales y solicitados 0..50, salida ADMITIDO con saldo exacto o RECHAZADO sin cambio. El analizador tiene motivos de rechazo propios. Llame a la función pura condicional después de la admisión dinámica, y compare el anfitrión con un oráculo independiente. Revise contrato exacto, dependencias e hipótesis. Separe registro original y resultado candidato. Es un modelo educativo, no autoridad de control o despliegue.

Entrega: `code/rattle-beginner/lab/README.md` explica los comandos Bazel y Rust propuestos y el ejercicio mutante. Preserve el registro original y la revisión fuente exacta; separe los recibos de demostración y comparación anfitriona. Ningún archivo se ha publicado o ejecutado aquí.

## Ejercicio

Prepare una tabla de evidencias: compilación verificada, mutante rechazado, comparación finita e integración no probada. ¿Es GO el despliegue?

<details>
<summary>Solución</summary>

Registre revisiones de código y compilador, especificación, comandos, salidas, axiomas y base de confianza. El mutante debe fallar por el motivo previsto; la comparación documenta 2601 casos y exclusiones; integración NOT_RUN. GO solo para investigación acotada con evidencias reales; HOLD despliegue. El curso no ejecutó ninguna demostración ni herramienta.

</details>

## Fuentes primarias

[Research release](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md)

[Threat model](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md)
