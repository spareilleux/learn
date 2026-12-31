---
title: "8. Interoperabilidad y miniproyecto"
description: "Construir un módulo de resumen numérico, comparar y comprobar límites."
sidebar:
  order: 8
---

:::note[Estado de verificación]
Fuentes y comandos [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25): **NOT_RUN** en este curso. La sintaxis se contrastó con guías y ejemplos oficiales fijados, no con un compilador local. Resultados esperados y rechazos no son salidas capturadas.
:::

## Concepto

Misión: un cálculo de terreno sintético devuelve recuento, suma, mínimo y máximo en milímetros. El núcleo rechaza listas vacías, más de 1024 valores y magnitudes superiores a ±1 000 000 mm. La suma absoluta máxima es 1 024 000 000 mm, muy por debajo de i64. No autoriza robots, colisión ni renderizado.

El contrato de proceso v1 propuesto está en code/blood-beginner/contract.md. Rust o C# sigue siendo autoridad; un worker Blood experimental emite datos comparados con el mismo oráculo. Un anfitrión futuro deberá limitar bytes, tiempo, memoria, procesos hijos y privilegios, comprobar el binario y rechazar salidas inválidas. El curso no contiene ese parser ni supervisor.

## Ejemplo propuesto (NOT_RUN)

`code/blood-beginner/08-interop-and-capstone.blood`

```text
namespace blood_beginner

pub struct Summary { count: u64, total_mm: i64, min_mm: i64, max_mm: i64 }

@derive(Copy, Show)
pub struct InvalidCount { n: u64 }

@derive(Copy, Show)
pub struct InvalidSample { mm: i64 }

pub fn summarize(xs: Vec<i64>) -> Summary fails { InvalidCount, InvalidSample } {
    let n = xs.len()
    if n == 0 || n > 1024 { fail InvalidCount { n } }
    let total_mm: i64 = 0
    let min_mm: i64 = xs[0]
    let max_mm: i64 = xs[0]
    for x in xs {
        if x < -1000000 || x > 1000000 { fail InvalidSample { mm: x } }
        total_mm += x
        if x < min_mm { min_mm = x }
        if x > max_mm { max_mm = x }
    }
    Summary { count: n, total_mm, min_mm, max_mm }
}

test "terrain fixture" {
    let xs: Vec<i64> = [120, -40, 70]
    let s = summarize(xs)?
    assert s.count == 3
    assert s.total_mm == 150 && s.min_mm == -40 && s.max_mm == 120
}

test "terrain rejects empty input" {
    let xs: Vec<i64> = []
    assert (try {
        let _ = summarize(xs)?
        false
    } catch {
        InvalidCount { n } => n == 0,
        InvalidSample { .. } => false,
    })
}

test "terrain rejects excess magnitude" {
    let xs: Vec<i64> = [1000001]
    assert (try {
        let _ = summarize(xs)?
        false
    } catch {
        InvalidCount { .. } => false,
        InvalidSample { mm } => mm == 1000001,
    })
}

test "terrain count boundary" {
    let xs: Vec<i64> = []
    for _i in 0..1024u64 { xs.push(1000000) }
    let s = summarize(xs)?
    assert s.count == 1024 && s.total_mm == 1024000000
    xs.push(0)
    assert (try {
        let _ = summarize(xs)?
        false
    } catch {
        InvalidCount { n } => n == 1025,
        InvalidSample { .. } => false,
    })
}
```

## Comportamiento y resultado esperados

Para [120,-40,70], recuento=3, suma=150, mínimo=-40, máximo=120. Un oráculo numérico separado comprueba los casos límite de la lección. El código Blood sigue NOT_RUN.

| case | count | total_mm | min_mm | max_mm |
|---|---:|---:|---:|---:|
| [120,-40,70] | 3 | 150 | -40 | 120 |
| [-5,5,-5,5] | 4 | 0 | -5 | 5 |
| 1024 × 1000000 | 1024 | 1024000000 | 1000000 | 1000000 |
| [] | InvalidCount | — | — | — |
| 1025 × 0 | InvalidCount | — | — | — |
| [1000001] | InvalidSample | — | — | — |

Fuentes y comandos [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25): **NOT_RUN** en este curso. La sintaxis se contrastó con guías y ejemplos oficiales fijados, no con un compilador local. Resultados esperados y rechazos no son salidas capturadas.

## Error común

La guía FFI documenta exportaciones ABI C y WebAssembly, que requieren cualificación separada. Una biblioteca dentro del proceso comparte privilegios y riesgos; no la cargues en el motor. Los valores calculados no demuestran velocidad ni seguridad. Mide mismas entradas, salidas, máquina y comprobaciones de desbordamiento equivalentes; separa arranque y cálculo, repite y reporta mediana y p95.

## Ejercicio

Calcula [-5,5,-5,5] y explica por qué [] debe rechazarse. ¿Qué evidencia exigir antes de adoptar el worker?

<details>
<summary>Solución</summary>

Recuento 4, suma 0, mínimo -5, máximo 5. Una lista vacía no tiene mínimo ni máximo: InvalidCount. Exige paridad exacta en casos aceptados/rechazados, mutaciones, versiones/huellas, límites probados y medidas independientes. PASS numérico no es prueba visual, física ni de seguridad.

</details>

## Fuentes primarias fijadas

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/ffi.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/ffi.md)
- [docs/guide/perf.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/perf.md)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
