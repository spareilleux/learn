---
title: "1 — Why write proofs?"
description: "Why write proofs?"
sidebar:
  order: 1
---

## Worked example

A test chooses inputs. A proof establishes a proposition for every input satisfying its assumptions, in the formal model. Neither shows that the proposition matches the user's business rule. For a function returning the smaller of two bytes, testing f(2,7)=2 and f(9,3)=3 gives two observations. The proposed contract `result ≤ a × result ≤ b` allows zero on every input. A stronger specification is needed, not more confidence in a weak one.

## Exercise

Does f(a,b)=0 meet the inequalities? Which extra condition excludes it?

<details>
<summary>Solution</summary>

Yes. Both bytes are nonnegative. Require the result to equal one input as well: add `(result ≡ a ⊎ result ≡ b)`. For a=2,b=7 zero is a counterexample to the usefulness of the weaker contract. Hardware and user intent remain outside the proposition.

</details>

## Primary sources

[Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

[Language reference](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/REFERENCE.md)
