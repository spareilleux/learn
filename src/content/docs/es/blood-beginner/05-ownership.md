---
title: "5. Propiedad, préstamos y transferencia"
description: "Comprender quién lee, escribe y posee un valor."
sidebar:
  order: 5
---

:::note[Estado de verificación]
Fuentes y comandos [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25): **NOT_RUN** en este curso. La sintaxis se contrastó con guías y ejemplos oficiales fijados, no con un compilador local. Resultados esperados y rechazos no son salidas capturadas.
:::

## Concepto

La guía de ownership distingue parámetros de lectura, préstamos exclusivos mut y transferencias move. Blood no usa parámetros de duración como Rust; el verificador sigue el origen de las vistas. Esto no es una prueba de seguridad de memoria.

increment recibe permiso para modificar n y lo devuelve al llamador. consume_count recibe el vector; después de move no debe usarse el nombre antiguo antes de reasignarlo. Un clon crea otra propiedad y puede reservar memoria.

## Ejemplo propuesto (NOT_RUN)

`code/blood-beginner/05-ownership.blood`

```text
namespace blood_beginner

pub fn increment(mut n: u64) {
    n += 1
}

pub fn consume_count(move xs: Vec<i64>) -> u64 {
    xs.len()
}

test "exclusive borrow and transfer" {
    let n: u64 = 2
    increment(mut n)
    assert n == 3
    let xs: Vec<i64> = [4, 5, 6]
    assert consume_count(move xs) == 3
}
```

## Comportamiento y resultado esperados

Se espera n=3 y un recuento de 3. No se ejecutó el código ni los rechazos del compilador.

## Error común

Una vista no es una copia: toma prestado el almacenamiento del propietario. Una vista aún utilizada puede impedir una mutación. Los diagnósticos use_after_move y live_view están documentados, no capturados aquí. El verificador 0.0.25 tiene carencias reconocidas.

## Ejercicio

Después de consume_count(move xs), ¿podemos llamar xs.len()? ¿Cómo evitar transferir cuando solo leemos el tamaño?

<details>
<summary>Solución</summary>

No según las reglas documentadas. Una función count con xs: Vec<i64> sin move toma prestado el vector y deja disponible al propietario.

</details>

## Fuentes primarias fijadas

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/ownership.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/ownership.md)
- [skills/blood/examples/tour.blood](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/skills/blood/examples/tour.blood)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
