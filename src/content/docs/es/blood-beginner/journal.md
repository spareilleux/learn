---
title: "Diario"
description: "Aprender Blood 0.0.25 con ocho lecciones progresivas y un miniproyecto numérico acotado."
sidebar:
  order: 99
---

## Progreso

- [x] 1. [Primer programa y herramientas](../01-first-program/) — source / NOT_RUN
- [x] 2. [Variables y tipos](../02-variables-and-types/) — source / NOT_RUN
- [x] 3. [Condiciones, bucles y colecciones](../03-conditions-loops/) — source / NOT_RUN
- [x] 4. [Estructuras, enums y Option](../04-records-enums-options/) — source / NOT_RUN
- [x] 5. [Propiedad, préstamos y transferencia](../05-ownership/) — source / NOT_RUN
- [x] 6. [Efectos, errores y servicios](../06-effects-and-errors/) — source / NOT_RUN
- [x] 7. [Pruebas, propiedades y límites](../07-testing-and-properties/) — source / NOT_RUN
- [x] 8. [Interoperabilidad y miniproyecto](../08-interop-and-capstone/) — source / NOT_RUN
- [ ] Blood 0.0.25 — check / test / run
- [ ] Windows / Linux / macOS CI

## Experimentos

| Question | Hypothesis | Result | Verdict |
|---|---|---|---|
| Integer reference | 12 expected synthetic fixtures | 12/12 Python 3.14.2 oracle | Arithmetic only; Blood NOT_RUN |

## 2026-12-30 - Primer curso documentado y verificación aritmética

- [Blood v0.0.25](https://github.com/anomalyco/blood/releases/tag/v0.0.25), [427981f4d5a53da52eaa1f70b75170bd23c2de46](https://github.com/anomalyco/blood/commit/427981f4d5a53da52eaa1f70b75170bd23c2de46).
- Hipótesis previa: un oráculo entero coincide con 12 casos aceptados/rechazados definidos manualmente. Ejecutar el oráculo separado, no Blood. El resultado se indica a continuación; no demuestra rendimiento ni compilador.
- El oráculo Python separado (biblioteca estándar) coincidió con los 12 resultados esperados (12/12). Los 8 archivos fuente Blood y todas sus pruebas siguen NOT_RUN.
- Fuentes y comandos [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25): **NOT_RUN** en este curso. La sintaxis se contrastó con guías y ejemplos oficiales fijados, no con un compilador local. Resultados esperados y rechazos no son salidas capturadas.

## Por verificar

Ejecutar Blood 0.0.25 exacto en laboratorio desechable autorizado; registrar versión, SO, salidas reales de check/test/run, diagnósticos de rechazos, caché y mediciones. No solicitar publicación ni declarar pruebas del compilador verdes sin evidencia.

## Preguntas abiertas

¿Sigue siendo útil el contrato versionado del worker al medir el coste de arranque? ¿Qué contrato adoptar solo tras paridad independiente? ¿Qué rutas Windows son realmente compatibles?
