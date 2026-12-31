---
title: "3 — Arithmetic and unsigned bounds"
description: "Arithmetic and unsigned bounds"
sidebar:
  order: 3
---

## Worked example

An unsigned `u8` represents 0..255. In plain Rattle a proof obligation is generated for arithmetic that could overflow, rather than relying on an implicit runtime check. The Rust dialect differs. The example specifies mathematical addition, which the machine calculation must satisfy over the allowed domain. The function precondition is not an input check.

```text
#[total]
fn increase(x: u8) -> u8
    requires { x < 255 }
    ensures { result ≡ x + 1 }
{
    x + 1
}
```

Original teaching fragment, syntax read against pinned sources; NOT_RUN. Pseudocode is explicitly not executable Rattle.

## Exercise

What happens at 254 and 255? How should an external caller deal with 255?

<details>
<summary>Solution</summary>

254 yields 255. Input 255 violates the precondition, so an unverified caller must first check it and reject or expressly choose saturation/wrap semantics. `x ≤ 255` is too weak. No actual proof has run.

</details>

## Primary sources

[Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

[Language reference](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/REFERENCE.md)
