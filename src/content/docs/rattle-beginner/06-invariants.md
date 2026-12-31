---
title: "6 — Invariants and ownership"
description: "Invariants and ownership"
sidebar:
  order: 6
---

## Worked example

The ghost field of this illustrative type requires at most 50 credits. It lives in proof space, not as a runtime field. Every verified construction or mutation must preserve it. Rattle's default linear values have consumption rules unlike ordinary Rust; deriving Drop here allows the value to go out of scope. A Model implementation may expose the mathematical value rather than its representation.

```text
#[derive(Drop)]
struct Credits {
    available: u8,
    ghost bounded: { available ≤ 50 },
}
```

Original teaching fragment, syntax read against pinned sources; NOT_RUN. Pseudocode is explicitly not executable Rattle.

## Exercise

Is a proposed constructor with 40 or 60 valid? What if an allocation adds 15 to 40?

<details>
<summary>Solution</summary>

40 satisfies the invariant; 60 does not. 55 fits in a byte but violates the domain. Refuse the operation or specify a justified cap, and check unverified inputs at runtime. Do not weaken the invariant to hide a mistake.

</details>

## Primary sources

[Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

[Language reference](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/REFERENCE.md)
