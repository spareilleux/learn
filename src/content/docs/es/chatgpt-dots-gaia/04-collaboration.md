---
title: "4 - Coordinar con otro asistente"
description: "Coordinar con otro asistente"
sidebar:
  order: 4
---

[Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) y [ChatGPT dots](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) son herramientas distintas. El coordinador emite un mandato delimitado; el productor devuelve revisión exacta y pruebas; un revisor independiente evalúa. Es una convención de trabajo, no interoperabilidad integrada. Evitar compartir historial privado.

El [laboratorio de colaboración](../../duet-dots/05-factory/) ofrece un ejercicio sintético de traspaso; no demuestra una integración nativa.

## Un traspaso reproducible

- Coordinador: objetivo, revisión, acciones permitidas, exclusiones y criterios.
- Productor: huella del entregable, comandos, salidas, fallos conocidos.
- Revisor: veredicto independiente, primer bloqueo y siguiente prueba.
- Humano: decidir acciones importantes; no convertir una revisión en despliegue.

No apruebe una revisión obsoleta. Mantenga un único responsable activo de cada recurso compartido.

## Ejercicio

Dos productores modificaron el mismo render; uno anuncia pruebas verdes.

<details>
<summary>Solución</summary>

Congelar ambas revisiones, elegir un responsable, conciliar en una copia y repetir controles de integración. El revisor no debe escribir el cambio combinado.

</details>
