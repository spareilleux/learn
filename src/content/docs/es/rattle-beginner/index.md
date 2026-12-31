---
title: "Rattle para principiantes — Misión"
description: "Aprender contratos, obligaciones, invariantes y evidencias independientes."
sidebar:
  order: 0
---

## Misión

Aprenda a leer y redactar contratos pequeños y revisables antes de explorar programación de sistemas asistida por demostraciones. Nueve lecciones siguen un registro ficticio. Basta saber programación y aritmética, sin Rust. Cada lección incluye explicación, ejercicio y solución.

**Versión de investigación, no de producción:** Rattle inicial de Anthropic, 17 de diciembre de 2026, commit `3237c1496bb7566637d2bacf51c67d8c984d4e56`. El frontal fuente→MIR es de confianza; el teorema del backend se aplica bajo los supuestos del modelo formal y sin código externo. Fallos de solidez conocidos, agotamiento de recursos y confianza en compilador/AnTT siguen siendo límites. Ejemplos SOURCE_READ / NOT_RUN; no se afirma compilación verificada, demostración certificada ni publicación.

## Itinerario

1. [¿Por qué escribir demostraciones?](01-proof-and-tests/)
2. [Herramientas y primer crate](02-toolchain/)
3. [Aritmética y límites sin signo](03-types-and-overflow/)
4. [Contratos y totalidad](04-contracts/)
5. [AnTT y los objetivos de demostración](05-proof-assistant/)
6. [Invariantes y propiedad](06-invariants/)
7. [Bucles, inducción y medidas](07-loops/)
8. [Comparar y atacar el contrato](08-mutation-and-boundaries/)
9. [Proyecto final: admisión de recursos con pruebas](09-capstone/)

## Fuentes primarias

- [Research release](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md)
- [Compiler and build](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/README.md)
- [Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)
- [Language reference](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/REFERENCE.md)
- [AnTT primer](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/primer.md)
- [External crate example](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/tests/outside/MODULE.bazel)
- [Threat model](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md)

[Diario](journal/)
