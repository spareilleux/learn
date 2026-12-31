---
title: "4. Records, enums and Option"
description: "Model data and distinguish absence from observation."
sidebar:
  order: 4
---

:::note[Verification status]
[Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) source and commands: **NOT_RUN** in this course. Syntax was checked against the pinned official guides and examples, not by a local compiler. Expected results and negative cases are not captured compiler output.
:::

## Concept

A struct groups fields under one name. An enum represents disjoint cases; here Empty and Observed. Exhaustive match selects behavior for each case. Option represents presence (.Some) or absence (.None), instead of a magic value.

Count carries two counters; Status carries only data belonging to its case. Observed does not assert every sample passed: it reports how many were observed.

## Proposed example (NOT_RUN)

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

## Expected behavior and check

For accepted=2 and refused=1, the mathematical value is .Some(3); for two zeros, .None. These assertions have not been compiled in Blood.

## Common pitfall

The total can overflow if both components are unbounded. This example teaches types, not a complete admission policy. Never convert .None to zero without an explicit decision.

## Exercise

Add accepted=0 and refused=2. What does the result mean? Why not return 0 for every failure?

<details>
<summary>Solution</summary>

Expected .Some(2): two observations, all refused. .None distinguishes a lack of observations from a measured count; typed errors follow.

</details>

## Pinned primary sources

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/language.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/language.md)
- [skills/blood/examples/tour.blood](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/skills/blood/examples/tour.blood)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
