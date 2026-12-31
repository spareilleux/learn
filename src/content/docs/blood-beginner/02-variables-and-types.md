---
title: "2. Variables and types"
description: "Understand let, signed and unsigned integers, booleans and choosing types."
sidebar:
  order: 2
---

:::note[Verification status]
[Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) source and commands: **NOT_RUN** in this course. Syntax was checked against the pinned official guides and examples, not by a local compiler. Expected results and negative cases are not captured compiler output.
:::

## Concept

A let variable holds a value and may be changed; its type remains fixed. u64 is unsigned, i64 permits negative values, and f64 represents a floating-point number. Integer division here truncates rather than producing a fraction. The example handles empty input explicitly, but a zero sentinel can be ambiguous.

For frame or sample counts, u64 is natural; for signed elevation differences in millimeters, i64 fits. Units are part of a contract. The guide says ordinary arithmetic overflow traps by default, including release mode.

## Proposed example (NOT_RUN)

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

## Expected behavior and check

Mathematically, 10 divided by 3 has quotient 3 and remainder 1. The second assertion checks the empty branch. No Blood compiler ran these assertions.

## Common pitfall

Missing is not always zero. Lesson 4 introduces Option to encode that distinction. Bounded integer types can still overflow; check bounds before arithmetic.

## Exercise

What is whole_average(11, 4)? Which type would hold a -20 mm difference?

<details>
<summary>Solution</summary>

The integer quotient is 2, remainder 3. Choose i64 for the negative value; retain the unit in the name or contract.

</details>

## Pinned primary sources

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/language.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/language.md)
- [docs/guide/perf.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/perf.md)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
