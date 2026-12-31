---
title: "8. Interoperability and mini-project"
description: "Build a numeric summary module, compare results and verify limits."
sidebar:
  order: 8
---

:::note[Verification status]
[Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) source and commands: **NOT_RUN** in this course. Syntax was checked against the pinned official guides and examples, not by a local compiler. Expected results and negative cases are not captured compiler output.
:::

## Concept

Mission: a synthetic terrain computation returns count, sum, minimum and maximum in millimeters. The core refuses empty lists, more than 1024 values and any magnitude above ±1,000,000 mm. Maximum absolute sum is 1,024,000,000 mm, far below i64. It authorizes no robot, collision or rendering.

The proposed v1 process contract is in code/blood-beginner/contract.md. Rust or C# remains authoritative; an experimental Blood worker emits data compared with the same oracle. A future host must bound bytes, time, memory, child processes and privileges, verify the executable and reject invalid output. The course contains neither that parser nor supervisor.

## Proposed example (NOT_RUN)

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

## Expected behavior and check

For [120,-40,70], count=3, sum=150, minimum=-40, maximum=120. Boundary cases are checked by a separate numerical oracle and listed in the lesson. Blood source itself remains NOT_RUN.

| case | count | total_mm | min_mm | max_mm |
|---|---:|---:|---:|---:|
| [120,-40,70] | 3 | 150 | -40 | 120 |
| [-5,5,-5,5] | 4 | 0 | -5 | 5 |
| 1024 × 1000000 | 1024 | 1024000000 | 1000000 | 1000000 |
| [] | InvalidCount | — | — | — |
| 1025 × 0 | InvalidCount | — | — | — |
| [1000001] | InvalidSample | — | — | — |

[Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) source and commands: **NOT_RUN** in this course. Syntax was checked against the pinned official guides and examples, not by a local compiler. Expected results and negative cases are not captured compiler output.

## Common pitfall

The FFI guide documents C ABI exports and WebAssembly, needing separate qualification. A library loaded into a host shares privileges and risks; do not run it in the engine. Computed values alone prove neither speed nor safety. Measure same inputs, outputs, machine and comparable overflow checks; separate startup from compute, repeat and report median and p95.

## Exercise

Calculate [-5,5,-5,5], then explain why [] must be refused. What evidence is needed before adopting the worker?

<details>
<summary>Solution</summary>

Count 4, sum 0, minimum -5, maximum 5. An empty list has no min or max: InvalidCount. Require exact parity on accepted/refused cases, mutations, version/digests, tested limits and independent measurements. Numeric PASS is not visual, physical or security proof.

</details>

## Pinned primary sources

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/ffi.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/ffi.md)
- [docs/guide/perf.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/perf.md)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
