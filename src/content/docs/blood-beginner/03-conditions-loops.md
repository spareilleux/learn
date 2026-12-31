---
title: "3. Conditions, loops and collections"
description: "Walk a Vec and accumulate a sum."
sidebar:
  order: 3
---

:::note[Verification status]
[Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) source and commands: **NOT_RUN** in this course. Syntax was checked against the pinned official guides and examples, not by a local compiler. Expected results and negative cases are not captured compiler output.
:::

## Concept

A for loop repeats its body for each item. Vec<i64> owns its items; sum_samples reads a borrow of xs. total begins at zero and changes each iteration. if and match are expressions, not merely statements.

Trace it manually: 0 → 12 → 8 → 15. The empty vector performs no iterations and the sum stays zero. A sum that does not mutate the vector can be reused in multiple tests.

## Proposed example (NOT_RUN)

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

## Expected behavior and check

These results are mathematically calculated. The program still needs Blood verification. The small example deliberately uses inputs that cannot overflow.

## Common pitfall

A loop accepting arbitrary sizes may use too much memory or time. A general function needs explicit size and magnitude policies; the final mission enforces both.

## Exercise

Trace [5, -8, 3]. What is the difference between 0..3 and 0..=3?

<details>
<summary>Solution</summary>

0 → 5 → -3 → 0. 0..3 visits 0,1,2; 0..=3 also includes 3.

</details>

## Pinned primary sources

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/language.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/language.md)
- [skills/blood/examples/tour.blood](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/skills/blood/examples/tour.blood)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
