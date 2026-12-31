---
title: "7 — Bucles, inducción y medidas"
description: "Bucles, inducción y medidas"
sidebar:
  order: 7
---

## Ejemplo comentado

Un invariante de bucle es verdadero al inicio y tras cada paso. Para el pseudocódigo, elija 0≤count≤limit, con limit byte. La medida natural decreciente limit−count acredita progreso. Al salir, la guarda falsa y el invariante fuerzan igualdad. En Rattle real, invariantes y medidas van en proofs/Invariants.antt con nombres generados; consulte el ejemplo oficial en vez de inventar identificadores.

```text
// Pseudocode — not Rattle or AnTT syntax
count := 0
while count < limit:
    count := count + 1
// goal: count = limit
```

Fragmento educativo original, sintaxis revisada frente a fuentes fijadas; NOT_RUN. El pseudocódigo no es Rattle ejecutable.

## Ejercicio

Demuestre inicialización, mantenimiento, salida y terminación. ¿Por qué no basta el invariante?

<details>
<summary>Solución</summary>

Al inicio count=0. Bajo la guarda count<limit; sumar uno mantiene count≤limit≤255. La diferencia disminuye uno. Al salir count≥limit y count≤limit implican igualdad. Un bucle sin incremento preserva el invariante pero viola la medida decreciente.

</details>

## Fuentes primarias

[Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

[Language reference](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/REFERENCE.md)
