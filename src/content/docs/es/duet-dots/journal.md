---
title: Diario - Duet y dots
description: Progreso, experimentos, límites y preguntas abiertas.
sidebar:
  order: 99
---

## Progreso

- [x] Roles y productos documentados.
- [x] Resultados, mandatos, ACK e inbox.
- [x] Evidencia y privacidad.
- [x] Laboratorio determinista, 18 pruebas Windows.
- [x] Método experimental.
- [ ] Demostración real dos cuentas, medir tiempo humano.
- [ ] Build completo y publicación.

## Experimentos

| Pregunta | Hipótesis previa | Resultado | Veredicto |
|---|---|---|---|
| ¿Rechaza pruebas obsoletas y eventos duplicados? | Tupla distinta STALE; replay no añade evento. | 18/18 pruebas ([código](https://github.com/spareilleux/learn/tree/main/code/duet-dots)). | Confirmado solo fixture CPU sintética. [Entrada](#2026-12-27---laboratorio-determinista) |

## 2026-12-27 - Cooperación explícita

Consultadas [Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) y [dots](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot). Outcome/huella/ACK es convención propuesta, no interoperabilidad nativa. Casos ficticios anonimizados de activos, evidencia y estado histórico; no afirmaciones nativas.

## 2026-12-27 - Laboratorio determinista

Comando Node de [lección 5](../05-factory/) en Windows: 18 pasaron, sin modelo/API. Cambios head/base/test-merge, ausencia de medida, caducidad, autorevisión y reintento tienen estados distintos. Solo agregado, no nombres ni recibos reales. Productividad y productos nativos por medir.

Revisión independiente: tres pruebas de mutación inicialmente fallidas (identidades no textuales, fecha imposible, ID objeto) pasan al validar tipos y UTC. Cinco controles de navegación también pasan.

## Síntesis útil

[Resultado](../02-outcomes/) duradero; [traspaso](../03-handoffs/) una entrega/ACK/escritor; [evidencia](../04-evidence/) alcance/fecha/derechos; [arnés](../05-factory/) estados observables; [experimento](../06-learning/) comparar antes de quitar reglas.

## Por verificar

- Linux/macOS y build completo antes de publicar.
- Accesos reales, conector y traspaso asíncrono con permiso.
- Vídeo: enlace/repères conservados, contenido audiovisual completo no verificado directamente.
- Tiempo humano e interrupciones en piloto autorizado.

## Preguntas abiertas

¿Cuándo justifica una segunda vía? ¿Qué recibo mínimo permite revisión sin datos privados? ¿Cómo medir bloqueos sin autoevaluación del coordinador?
