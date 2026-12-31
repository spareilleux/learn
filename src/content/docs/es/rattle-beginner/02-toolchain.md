---
title: "2 — Herramientas y primer crate"
description: "Herramientas y primer crate"
sidebar:
  order: 2
---

## Ejemplo comentado

La versión experimental fijada documenta Linux x86-64 con AVX2. Construir el compilador lleva unas cuatro a seis horas en la máquina descrita y requiere 32 GiB de RAM; Windows y macOS no son objetivos prometidos. Empiece en papel o con una cadena Linux preexistente y autorizada. Un crate separa código .rt, definiciones matemáticas specs/, demostraciones AnTT proofs/ y BUILD.bazel. El módulo externo oficial sirve de punto de partida reproducible. La verificación completa sigue siendo necesaria tras los pasos incrementales.

El paquete fuente propuesto se encuentra en `code/rattle-beginner/lab/`. Lea su README antes de copiarlo como paquete `lab` al espacio externo Bazel autorizado, usando el ejemplo upstream. Comando esperado (NOT_RUN):

```sh
bazel build //lab:credits
```

## Ejercicio

¿Puede una compilación Rust de 15 minutos en Windows sustituir una verificación Rattle?

<details>
<summary>Solución</summary>

No. Prepare las fuentes e indique NOT_RUN. En Linux autorizado, registre la revisión del compilador, comando, objetivo exacto y salida. `rattle build --unproved` no proporciona garantías Rattle.

</details>

## Fuentes primarias

[Compiler and build](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/README.md)

[External crate example](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/tests/outside/MODULE.bazel)
