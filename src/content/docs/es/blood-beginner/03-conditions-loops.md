---
title: "3. Condiciones, bucles y colecciones"
description: "Recorrer un Vec y acumular una suma."
sidebar:
  order: 3
---

:::note[Estado de verificación]
Fuentes y comandos [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25): **NOT_RUN** en este curso. La sintaxis se contrastó con guías y ejemplos oficiales fijados, no con un compilador local. Resultados esperados y rechazos no son salidas capturadas.
:::

## Concepto

Un bucle for repite su cuerpo por cada elemento. Vec<i64> posee sus elementos; sum_samples toma xs prestado para lectura. total empieza en cero y cambia en cada iteración. if y match son expresiones, no solo instrucciones.

Traza manualmente: 0 → 12 → 8 → 15. El vector vacío no realiza iteraciones y la suma queda en cero. Una suma que no modifica el vector se reutiliza en varias pruebas.

## Ejemplo propuesto (NOT_RUN)

`code/blood-beginner/03-conditions-loops.blood`

```text
namespace blood_beginner

pub fn sum_samples(xs: Vec<i64>) -> i64 {
    let total: i64 = 0
    for x in xs {
        total += x
    }
    total
}

test "sum and empty vector" {
    let xs: Vec<i64> = [12, -4, 7]
    let empty: Vec<i64> = []
    assert sum_samples(xs) == 15
    assert sum_samples(empty) == 0
}
```

## Comportamiento y resultado esperados

Estos resultados se calculan matemáticamente. Falta verificar el programa con Blood. Se eligieron entradas pequeñas que no desbordan.

## Error común

Un bucle que admite tamaños arbitrarios puede consumir demasiada memoria o tiempo. Una función general necesita límites de tamaño y magnitud; la misión final impone ambos.

## Ejercicio

Traza [5, -8, 3]. ¿Qué diferencia hay entre 0..3 y 0..=3?

<details>
<summary>Solución</summary>

0 → 5 → -3 → 0. 0..3 recorre 0,1,2; 0..=3 incluye el 3.

</details>

## Fuentes primarias fijadas

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/language.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/language.md)
- [skills/blood/examples/tour.blood](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/skills/blood/examples/tour.blood)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
