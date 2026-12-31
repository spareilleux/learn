---
title: "Diario — Rattle para principiantes"
description: "Avances fechados y límites de las evidencias."
sidebar:
  order: 99
---

## Progreso

- [x] 1. [¿Por qué escribir demostraciones?](../01-proof-and-tests/) — source / NOT_RUN
- [x] 2. [Herramientas y primer crate](../02-toolchain/) — source / NOT_RUN
- [x] 3. [Aritmética y límites sin signo](../03-types-and-overflow/) — source / NOT_RUN
- [x] 4. [Contratos y totalidad](../04-contracts/) — source / NOT_RUN
- [x] 5. [AnTT y los objetivos de demostración](../05-proof-assistant/) — source / NOT_RUN
- [x] 6. [Invariantes y propiedad](../06-invariants/) — source / NOT_RUN
- [x] 7. [Bucles, inducción y medidas](../07-loops/) — source / NOT_RUN
- [x] 8. [Comparar y atacar el contrato](../08-mutation-and-boundaries/) — source / NOT_RUN
- [x] 9. [Proyecto final: admisión de recursos con pruebas](../09-capstone/) — source / NOT_RUN
- [ ] Linux: Rattle / AnTT
- [ ] Rust finite oracle
- [ ] Learn site build

## 2026-12-17 - Publicación upstream

El commit público inicial presenta Rattle y AnTT como herramientas de investigación. Las fuentes y límites documentados son la autoridad. [Commit](https://github.com/anthropics/rattle/commit/3237c1496bb7566637d2bacf51c67d8c984d4e56)

## 2026-12-30 - Curso basado en fuentes

Fuentes primarias fijadas revisadas; nueve lecciones en tres idiomas. Los ejemplos aritméticos son deducciones analíticas, no demostraciones ejecutadas ni medidas. No se ejecutó ninguna herramienta, demostración formal, oráculo Rust ni compilación del sitio. El código incluye un laboratorio puro y un oráculo finito independiente.

## Por verificar

Usar una cadena Linux existente autorizada y conservar el compilador real, salida de demostración, códigos de salida y huellas; mutar solo una copia. Comparar el oráculo Rust aparte y compilar Learn tras revisión independiente. No hay afirmaciones de producción o despliegue.

## Preguntas abiertas

¿Cuándo puede reproducirse una verificación completa? ¿Las mutaciones y entradas fuera del dominio fallan por los motivos previstos? ¿Qué muestra la comparación de fronteras entre lenguajes?
