---
title: "Blood para principiantes - Misión"
description: "Aprender Blood 0.0.25 con ocho lecciones progresivas y un miniproyecto numérico acotado."
sidebar:
  label: Misión
  order: 0
---

:::note[Estado de verificación]
Fuentes y comandos [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25): **NOT_RUN** en este curso. La sintaxis se contrastó con guías y ejemplos oficiales fijados, no con un compilador local. Resultados esperados y rechazos no son salidas capturadas.
:::

## Por qué este curso

[Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) — Blood de Anomaly/OpenCode compila a código nativo y WebAssembly. Explora servicios declarados, fallos tipados, propiedad sin parámetros explícitos de duración y pruebas integradas. Este curso es para principiantes y desarrolladores C#/Rust que comparan modelos. No recomienda reemplazar sistemas estables. 0.0.25 es prealfa y puede cambiar antes de 1.0; el verificador de propiedad tiene carencias reconocidas y criptografía/TLS no auditados. ([security](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)).

## Misión y objetivos

Leer y escribir funciones pequeñas, elegir tipos y unidades, modelar ausencia, razonar sobre propiedad, hacer visibles los efectos, probar una propiedad y diseñar un componente numérico acotado comparable con Rust o C#. El proyecto usa estadísticas de terreno sintético: sin acceso al motor, GPU, vehículo físico ni terreno real.

## Requisitos y primer entorno

Usa un laboratorio desechable o CI revisada con Blood 0.0.25 ya instalado. Requisitos publicados: macOS 15+ Apple Silicon con Xcode Command Line Tools; Linux x86-64 (Haswell/Zen o posterior), Linux arm64, glibc 2.27+ y Clang 16+; Windows 10/11 x86-64 es experimental y requiere sus herramientas documentadas. Sigue la versión y guía de plataforma, inspecciona instaladores y sumas publicadas. No ejecutes instaladores no revisados ni concedas más permisos para seguir la lección. Sin compilador compatible, sigue las explicaciones y ejercicios matemáticos sin conexión. [Windows](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/windows-bootstrap.md) · [Package/toolchain](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/packages.md).

## Cómo seguir las lecciones

Cada lección incluye un ejemplo Blood propuesto, comportamiento esperado, un error común y solución desplegable. Los archivos en code/blood-beginner son código candidato. Usa blood check, blood test y después blood run solo en laboratorio autorizado con versión fijada. Separa registros reales de expectativas. El oráculo entero independiente solo verifica casos aritméticos sintéticos, no Blood.

## Plan

| # | Plan |
|---|---|
| 1 | [Primer programa y herramientas](01-first-program/) |
| 2 | [Variables y tipos](02-variables-and-types/) |
| 3 | [Condiciones, bucles y colecciones](03-conditions-loops/) |
| 4 | [Estructuras, enums y Option](04-records-enums-options/) |
| 5 | [Propiedad, préstamos y transferencia](05-ownership/) |
| 6 | [Efectos, errores y servicios](06-effects-and-errors/) |
| 7 | [Pruebas, propiedades y límites](07-testing-and-properties/) |
| 8 | [Interoperabilidad y miniproyecto](08-interop-and-capstone/) |
| - | [Diario](journal/) |

## Fuentes primarias

- [Release v0.0.25](https://github.com/anomalyco/blood/releases/tag/v0.0.25) · [Commit 427981f4d5a53da52eaa1f70b75170bd23c2de46](https://github.com/anomalyco/blood/commit/427981f4d5a53da52eaa1f70b75170bd23c2de46)
- [README](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md) · [Guide index](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/README.md) · [Examples](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/examples/README.md)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
- [Compiler workflow](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/compiler-workflow.md)
- [Windows bootstrap](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/windows-bootstrap.md)
