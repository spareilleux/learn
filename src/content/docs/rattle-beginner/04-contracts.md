---
title: "4 — Contracts and totality"
description: "Contracts and totality"
sidebar:
  order: 4
---

## Worked example

This pure resource calculation prevents underflow with its precondition and recovers the old balance using its postcondition. AnTT clauses specify mathematical propositions. `#[total]` adds absence of panic and termination assuming threads are not starved, in the formal model. It does not rule out stack/heap exhaustion or establish an absolute time or memory budget. IO and host input validation remain separate.

```text
#[total]
fn remaining(balance: u8, amount: u8) -> u8
    requires { amount ≤ balance }
    ensures { result + amount ≡ balance }
{
    balance - amount
}
```

Original teaching fragment, syntax read against pinned sources; NOT_RUN. Pseudocode is explicitly not executable Rattle.

## Exercise

Balance=30, amount=12, then amount=31. Which is admitted? What mutation fails?

<details>
<summary>Solution</summary>

12 leaves 18; 31 violates the domain, and the boundary must reject it. Returning balance unchanged violates the postcondition for positive amounts (30,12). A weaker `result ≤ balance` would miss the bug.

</details>

## Primary sources

[Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

[Language reference](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/REFERENCE.md)
