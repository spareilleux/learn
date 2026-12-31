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
- [x] Build completo y publicación del sitio (GitHub Pages).
- [x] Comprobaciones de laboratorio y navegación en CI Windows, Linux y macOS.
- [ ] Piloto real de dos cuentas y medición del ahorro de tiempo humano (NOT_RUN).

## Experimentos

| Pregunta | Hipótesis previa | Resultado | Veredicto |
|---|---|---|---|
| ¿Rechaza pruebas obsoletas y eventos duplicados? | Tupla distinta STALE; replay no añade evento. | 18/18 pruebas ([código](https://github.com/spareilleux/learn/tree/main/code/duet-dots)). | Confirmado solo fixture CPU sintética. [Entrada](#2026-12-27---laboratorio-determinista) |

## 2026-12-27 - Cooperación explícita

Consultadas [Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) y [dots](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot). Outcome/huella/ACK es convención propuesta, no interoperabilidad nativa. Casos ficticios anonimizados de activos, evidencia y estado histórico; no afirmaciones nativas.

## 2026-12-27 - Laboratorio determinista

Comando Node de [lección 5](../05-factory/) en Windows: 18 pasaron, sin modelo/API. Cambios head/base/test-merge, ausencia de medida, caducidad, autorevisión y reintento tienen estados distintos. Solo agregado, no nombres ni recibos reales. Productividad y productos nativos por medir.

Revisión independiente: tres pruebas de mutación inicialmente fallidas (identidades no textuales, fecha imposible, ID objeto) pasan al validar tipos y UTC. Cinco controles de navegación también pasan.

## 2026-12-29 - Publicación del curso y build del sitio

[PR #226](https://github.com/spareilleux/learn/pull/226) se fusionó en [d5a2ac6](https://github.com/spareilleux/learn/commit/d5a2ac6323c679d55d504b4a582e0faba0651135). Las [comprobaciones del curso](https://github.com/spareilleux/learn/actions/runs/52453214125) tras la fusión pasaron en Windows, Ubuntu y macOS para laboratorio y navegación. El [flujo de enlaces internos](https://github.com/spareilleux/learn/actions/runs/52453214167) completó el build del sitio y comprobó enlaces; el [despliegue Pages](https://github.com/spareilleux/learn/actions/runs/52453214283) tuvo éxito. Son resultados de publicación del curso y CI, no de colaboración real de dos cuentas ni de ahorro de tiempo humano, que siguen sin medirse.

## Síntesis útil

[Resultado](../02-outcomes/) duradero; [traspaso](../03-handoffs/) una entrega/ACK/escritor; [evidencia](../04-evidence/) alcance/fecha/derechos; [arnés](../05-factory/) estados observables; [experimento](../06-learning/) comparar antes de quitar reglas.

## Por verificar

- Volver a verificar laboratorio y rutas en futuras revisiones pertinentes; el build y CI publicados de los tres sistemas ya pasaron.
- Accesos reales, conector y traspaso asíncrono con permiso.
- Vídeo: enlace/repères conservados, contenido audiovisual completo no verificado directamente.
- Tiempo humano e interrupciones en piloto autorizado.

## Preguntas abiertas

¿Cuándo justifica una segunda vía? ¿Qué recibo mínimo permite revisión sin datos privados? ¿Cómo medir bloqueos sin autoevaluación del coordinador?
