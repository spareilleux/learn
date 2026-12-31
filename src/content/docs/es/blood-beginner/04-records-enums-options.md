---
title: "4. Estructuras, enums y Option"
description: "Modelar datos y distinguir ausencia de observación."
sidebar:
  order: 4
---

:::note[Estado de verificación]
Fuentes y comandos [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25): **NOT_RUN** en este curso. La sintaxis se contrastó con guías y ejemplos oficiales fijados, no con un compilador local. Resultados esperados y rechazos no son salidas capturadas.
:::

## Concepto

Una struct agrupa campos bajo un nombre. Un enum representa casos disjuntos; aquí Empty y Observed. Un match exhaustivo selecciona el tratamiento de cada caso. Option representa presencia (.Some) o ausencia (.None), en vez de un valor mágico.

Count contiene dos contadores; Status solo contiene lo propio de su caso. Observed no afirma que todas las muestras pasan: indica cuántas se observaron.

## Ejemplo propuesto (NOT_RUN)

`code/blood-beginner/04-records-enums-options.blood`

```text
namespace blood_beginner

pub struct Count { accepted: u64, refused: u64 }

pub enum Status { Empty, Observed { count: u64 } }

pub fn observed(c: Count) -> Status {
    let n = c.accepted + c.refused
    if n == 0 { .Empty } else { .Observed(n) }
}

pub fn status_count(s: Status) -> Option<u64> {
    match s {
        .Empty => .None,
        .Observed(n) => .Some(n),
    }
}

test "absence differs from a measured count" {
    assert status_count(observed(Count { accepted: 2, refused: 1 })) == .Some(3)
    assert status_count(observed(Count { accepted: 0, refused: 0 })) == .None
}
```

## Comportamiento y resultado esperados

Con accepted=2 y refused=1, el valor matemático es .Some(3); con ambos a cero, .None. Las aserciones no se han compilado en Blood.

## Error común

El total puede desbordarse si sus componentes no tienen límites. Este ejemplo enseña los tipos, no una política completa. Nunca conviertas .None en cero sin una decisión explícita.

## Ejercicio

Añade accepted=0 y refused=2. ¿Qué significa el resultado? ¿Por qué no devolver 0 en cada fallo?

<details>
<summary>Solución</summary>

Se espera .Some(2): dos observaciones, ambas rechazadas. .None distingue ausencia de observaciones de un recuento medido; después vienen los errores tipados.

</details>

## Fuentes primarias fijadas

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/language.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/language.md)
- [skills/blood/examples/tour.blood](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/skills/blood/examples/tour.blood)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
