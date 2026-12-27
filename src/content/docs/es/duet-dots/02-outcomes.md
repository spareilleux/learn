---
title: 2 - Resultados antes de tareas
description: Convertir una petición en mandato acotado y verificable.
sidebar:
  order: 2
---

Un outcome describe una diferencia observable: función OFF al inicio, ON rechaza el activo ausente. «Crear cinco tareas» es actividad.

| Campo | Ejemplo |
|---|---|
| ID | outcome-1 |
| Aceptación | OFF, ON explícito, activo ausente rechazado |
| Responsable / revisor | Builder / Reviewer |
| Revisión | head, base, test-merge |
| Alcance | Solo copia |
| Presupuesto / parada | Tres vías, detener ante rechazo |
| Evidencia | Comando, entrada, huella, resultado, límites |

[Building effective agents](https://www.anthropic.com/research/building-effective-agents) recomienda comenzar con flujos sencillos. Elegir un incremento pequeño; excluir afirmaciones no probadas: mostrar una superficie no acredita colisión ni movimiento. Comprobar mandatos activos antes de crear otro. Un escritor por artefacto; enfoques alternativos separados con la misma prueba de aceptación.

## Ejercicio

Reformula «mejorar ajustes de renderizado» con criterio y exclusión.

<details>
<summary>Solución</summary>

Catálogo genérico Boolean, enum y entero acotado, con vínculos ya implementados. Añadir metadatos no requiere un switch de interfaz. Rechazar valores desconocidos, dependencia no satisfecha y escritura de ajuste de arranque. Mantener valores por defecto y excluir comandos, rutas y variables arbitrarias.
</details>
