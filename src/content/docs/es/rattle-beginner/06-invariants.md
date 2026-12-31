---
title: "6 — Invariantes y propiedad"
description: "Invariantes y propiedad"
sidebar:
  order: 6
---

## Ejemplo comentado

El campo ghost de este tipo ilustrativo exige como máximo 50 créditos. Existe en el espacio de demostración, no en ejecución. Toda construcción o mutación verificada debe preservarlo. Los valores lineales por defecto de Rattle tienen reglas de consumo distintas del Rust común; derivar Drop permite aquí salir del ámbito. Model puede exponer el valor matemático en vez de su representación.

```text
#[derive(Drop)]
struct Credits {
    available: u8,
    ghost bounded: { available ≤ 50 },
}
```

Fragmento educativo original, sintaxis revisada frente a fuentes fijadas; NOT_RUN. El pseudocódigo no es Rattle ejecutable.

## Ejercicio

¿Es válido un constructor con 40 o 60? ¿Qué debe hacer una asignación que añade 15 a 40?

<details>
<summary>Solución</summary>

40 satisface el invariante, 60 no. 55 cabe en un byte pero viola el dominio. Rechace la operación o especifique un límite justificado y compruebe las entradas no verificadas en ejecución. No debilite el invariante para ocultar un error.

</details>

## Fuentes primarias

[Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

[Language reference](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/REFERENCE.md)
