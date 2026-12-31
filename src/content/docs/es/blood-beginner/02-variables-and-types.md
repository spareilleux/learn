---
title: "2. Variables y tipos"
description: "Comprender let, enteros con y sin signo y elección de tipos."
sidebar:
  order: 2
---

:::note[Estado de verificación]
Fuentes y comandos [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25): **NOT_RUN** en este curso. La sintaxis se contrastó con guías y ejemplos oficiales fijados, no con un compilador local. Resultados esperados y rechazos no son salidas capturadas.
:::

## Concepto

Una variable let contiene un valor y puede cambiar; su tipo permanece fijo. u64 no tiene signo, i64 admite negativos y f64 es de coma flotante. La división entera trunca en vez de producir una fracción. El ejemplo trata la entrada vacía, pero usar cero como señal puede ser ambiguo.

u64 sirve para contar muestras o fotogramas; i64 para diferencias de altura en milímetros con signo. Las unidades forman parte del contrato. La guía indica que el desbordamiento aritmético normal provoca un trap por defecto, incluso en release.

## Ejemplo propuesto (NOT_RUN)

`code/blood-beginner/02-variables-and-types.blood`

```text
namespace blood_beginner

pub fn whole_average(total: u64, count: u64) -> u64 {
    if count == 0 { 0 } else { total / count }
}

test "integer average and empty input" {
    let total: u64 = 9
    total += 1
    assert whole_average(total, 3) == 3
    assert whole_average(total, 0) == 0
}
```

## Comportamiento y resultado esperados

Matemáticamente, 10 dividido por 3 da cociente 3 y resto 1. La segunda aserción comprueba la rama vacía. No se ejecutó un compilador Blood para estas aserciones.

## Error común

Ausente no siempre significa cero. En la lección 4 veremos Option. Incluso un entero acotado puede desbordarse; verifica los límites antes de calcular.

## Ejercicio

¿Cuánto da whole_average(11, 4)? ¿Qué tipo admite una diferencia de -20 mm?

<details>
<summary>Solución</summary>

El cociente entero es 2 y el resto 3. Elige i64 para el valor negativo y conserva la unidad en el nombre o contrato.

</details>

## Fuentes primarias fijadas

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/language.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/language.md)
- [docs/guide/perf.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/perf.md)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
