---
title: "5. Ownership, borrowing and moving"
description: "Understand who reads, writes and owns a value."
sidebar:
  order: 5
---

:::note[Verification status]
[Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) source and commands: **NOT_RUN** in this course. Syntax was checked against the pinned official guides and examples, not by a local compiler. Expected results and negative cases are not captured compiler output.
:::

## Concept

The ownership guide distinguishes read parameters, exclusive mut borrows and move transfers. Blood has no Rust-style lifetime parameters; the checker tracks view origins. This is not a proof of memory safety.

increment gets permission to modify n, then returns it to the caller. consume_count receives the vector itself; after move, the old name must not be used before reassignment. A clone creates another owner and may allocate.

## Proposed example (NOT_RUN)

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

## Expected behavior and check

Expected results are n=3 and a count of 3. Neither the code nor compiler refusals have been executed.

## Common pitfall

A view is not a copy: it borrows the owner's storage. A still-used view can prevent mutation. The use_after_move and live_view diagnostic names are documented, not captured here. The 0.0.25 checker has acknowledged gaps.

## Exercise

After consume_count(move xs), may we call xs.len()? How do we avoid a transfer when only reading the size?

<details>
<summary>Solution</summary>

No, according to documented rules. A count function with xs: Vec<i64> and no move borrows the vector, leaving its owner available.

</details>

## Pinned primary sources

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/ownership.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/ownership.md)
- [skills/blood/examples/tour.blood](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/skills/blood/examples/tour.blood)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
