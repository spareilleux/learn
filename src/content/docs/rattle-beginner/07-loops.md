---
title: "7 — Loops, induction and measures"
description: "Loops, induction and measures"
sidebar:
  order: 7
---

## Worked example

A loop invariant holds at the beginning and after each step. For the pseudocode, choose 0≤count≤limit, where limit is a byte. A decreasing natural measure limit−count establishes progress. At exit the false guard and invariant force equality. Actual Rattle supplies loop invariants and termination measures in proofs/Invariants.antt with compiler-generated names; consult the official worked loop rather than inventing identifiers.

```text
// Pseudocode — not Rattle or AnTT syntax
count := 0
while count < limit:
    count := count + 1
// goal: count = limit
```

Original teaching fragment, syntax read against pinned sources; NOT_RUN. Pseudocode is explicitly not executable Rattle.

## Exercise

Prove initialization, maintenance, exit and termination. Why does the invariant alone not suffice?

<details>
<summary>Solution</summary>

Initially count=0. Under the guard count<limit; adding one stays ≤limit≤255. The difference decreases by one. At exit count≥limit and count≤limit, giving equality. A loop that never increments preserves the invariant but violates the decreasing measure.

</details>

## Primary sources

[Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

[Language reference](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/REFERENCE.md)
