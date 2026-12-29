---
title: 3 - Traspasos, ACK y bandeja de decisiones
description: Entregar recibos verificables, reintentar sin duplicar y escalar decisiones reales.
sidebar:
  order: 3
---

Los [arneses para tareas largas](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) muestran el valor de artefactos duraderos tras interrupciones. Nuestro recibo contiene outcome, delivery ID, responsable/revisor, DELIVERED o BLOCKED, SHA-256 y límites como CPU_ONLY. El ACK es separado.

~~~mermaid
flowchart LR
  A[Productor] -->|Entrega o bloqueo| B[Coordinador]
  B -->|ACK idempotente| A
  B --> C[Revisor]
  C --> D{¿Evidencia suficiente?}
  D -->|No| A
  D -->|Sí - decisión necesaria| E[Humano]
~~~

Mismo ID y huella: solo confirmar; mismo ID y huella distinta: conflicto, no sobrescribir. Ausencia de ACK no permite repetir acciones externas ni saltar permisos. Registrar transiciones útiles, no cada segundo. La bandeja humana tiene opciones, impacto, prueba y responsable. CI fallida es bloqueo técnico.

## Ejercicio

Entrega repetida dos veces, tercera con otra huella. La prueba original está desactualizada.

<details>
<summary>Solución</summary>

ACK, ALREADY_ACKED, CONFLICT. Conservar entrada original. Recalificar el candidato actual sin solicitar promoción. La [lección 5](../05-factory/) prueba las transiciones.
</details>
