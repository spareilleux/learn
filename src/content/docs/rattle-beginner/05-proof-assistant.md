---
title: "5 — Meet AnTT and proof goals"
description: "Meet AnTT and proof goals"
sidebar:
  order: 5
---

## Worked example

The compiler produces obligations for a function; AnTT checks the terms used to discharge them. The generated `needs` record describes the goals and local facts tell what is known. A hole `?` can help explore a goal but is not a proof. The official guide shows `grind_qf` for some equality/arithmetic goals and a default tactic via proofs/Lib.antt. Neither a tactic nor a model can make a false proposition true. Read generated goals before writing a manual term.

## A tiny AnTT term

This miniature standalone AnTT fragment uses a type as the proposition and a term as its evidence. It is not a generated Rattle proof or a verified executable. Replace `refl` with `?` to see an open goal on a configured AnTT project; the final complete check must reject unresolved holes. AnTT's Unicode operators and spaces are significant.

```text
from std.Nat use ℕ
from std.Path use ◌≡◌, refl

pub unchanged : (n : ℕ) → n ≡ n
unchanged n = refl
```

**NOT_RUN**

## Exercise

A proof of remaining fails. Is deleting its postcondition a valid repair? What facts are needed?

<details>
<summary>Solution</summary>

No. The subtraction is representable because amount≤balance; the proof must show (balance−amount)+amount=balance under that relation. Fix reasoning or implementation, not the requirement. A hole or disabled proof means HOLD.

</details>

## Primary sources

[AnTT primer](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/primer.md)

[Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)
