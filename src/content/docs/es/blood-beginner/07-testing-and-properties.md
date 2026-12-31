---
title: "7. Pruebas, propiedades y límites"
description: "Pasar de un ejemplo a un conjunto de casos."
sidebar:
  order: 7
---

:::note[Estado de verificación]
Fuentes y comandos [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25): **NOT_RUN** en este curso. La sintaxis se contrastó con guías y ejemplos oficiales fijados, no con un compilador local. Resultados esperados y rechazos no son salidas capturadas.
:::

## Concepto

Una prueba de ejemplo comprueba entradas conocidas. Una prueba de propiedad comprueba una relación sobre entradas generadas; aquí la capacidad de páginas cubre las filas. Una semilla y el mecanismo de replay ayudan a reproducir fallos, pero no sustituyen los casos límite.

La primera prueba fija 0, 25 y 26; la segunda usa el patrón seed y std.Tape documentado con entradas acotadas. No es una prueba para todo u64: pages(rows)*25 puede desbordarse con entradas grandes; aquí el generador está acotado.

## Ejemplo propuesto (NOT_RUN)

`code/blood-beginner/07-testing-and-properties.blood`

```text
namespace blood_beginner

pub fn pages(rows: u64) -> u64 {
    let full = rows / 25
    if rows % 25 == 0 { full } else { full + 1 }
}

test "pagination boundaries" {
    assert pages(0) == 0
    assert pages(25) == 1
    assert pages(26) == 2
}

test "all bounded rows fit" (seed: u64, mut random: std.Tape) {
    let rows = random.pick(1000)
    assert pages(rows) * 25 >= rows
}
```

## Comportamiento y resultado esperados

Hipótesis falsable: rows / 25 solo falla con una fila. La entrada 1 es un contraejemplo calculado; la corrección usa cociente y resto para redondear hacia arriba sin sumar 24 a rows. Blood NOT_RUN.

## Error común

La política de seguridad dice que requires y ensures son comprobaciones en ejecución, no pruebas. verify comprueba modelos finitos, no todo el software. No afirmes cobertura o rendimiento sin evidencia.

## Ejercicio

¿Qué contraejemplo da 49 / 25? ¿Qué múltiplo exacto y valor siguiente comprobar?

<details>
<summary>Solución</summary>

49 filas necesitan 2 páginas, no 1. Prueba pages(50)==2 y pages(51)==3. Son aserciones propuestas; valídalas después con el compilador.

</details>

## Fuentes primarias fijadas

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/testing.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/testing.md)
- [docs/compiler-workflow.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/compiler-workflow.md)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
