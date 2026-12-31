---
title: "6. Efectos, errores y servicios"
description: "Declarar dependencias y probar sin reloj real."
sidebar:
  order: 6
---

:::note[Estado de verificación]
Fuentes y comandos [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25): **NOT_RUN** en este curso. La sintaxis se contrastó con guías y ejemplos oficiales fijados, no con un compilador local. Resultados esperados y rechazos no son salidas capturadas.
:::

## Concepto

El paquete del curso declara solo `.Stdio` en producción y `test_caps: [.Clock]` para pruebas; véase la [guía de capacidades fijada](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/packages.md). La declaración exclusiva de pruebas no justifica usar el reloj real en el ejercicio. La prueba proporciona Fixed, no Live; comprobación del compilador y ejecución siguen NOT_RUN.

Una firma needs declara los servicios usados; fails declara los tipos de error que puede elevar una función. checked_sample no necesita servicios pero rechaza magnitudes fuera de límite. ? propaga errores y catch permite tratarlos.

provide elige una implementación de servicio. La prueba del reloj usa la capa Fixed documentada; no lee el reloj del equipo. Ayuda a pruebas reproducibles y dependencias explícitas.

## Ejemplo propuesto (NOT_RUN)

`code/blood-beginner/06-effects-and-errors.blood`

```text
namespace blood_beginner

@derive(Copy, Show)
pub struct OutsideLimit { n: i64 }

pub fn checked_sample(n: i64) -> i64 fails { OutsideLimit } {
    if n < -1000 || n > 1000 {
        fail OutsideLimit { n }
    }
    n
}

test "typed rejection" {
    assert checked_sample(1000)? == 1000
    assert (try {
        let _ = checked_sample(1001)?
        false
    } catch { OutsideLimit { n } => n == 1001 })
}

test "fixed clock without host time" {
    provide { std.sys.Clock.Fixed } {
        assert std.sys.Clock.now() == 0
    }
}
```

## Comportamiento y resultado esperados

El límite 1000 es inclusivo; 1001 eleva OutsideLimit. La guía oficial muestra el patrón Fixed. El código del curso no se ejecutó.

## Error común

Un catch que convierte todos los errores en cero puede crear falsos éxitos. needs y caps son mecanismos del lenguaje, no un sandbox de seguridad: el código nativo y los servicios pasados son límites de confianza según la política oficial.

## Ejercicio

¿Qué debe hacer checked_sample(-1001)? ¿Por qué preferir un reloj fijo en esta prueba?

<details>
<summary>Solución</summary>

Rechazar con OutsideLimit que contiene -1001. El valor fijo independiza el escenario del tiempo real y comprueba el comportamiento sin depender del equipo.

</details>

## Fuentes primarias fijadas

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/effects.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/effects.md)
- [docs/guide/packages.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/packages.md)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
