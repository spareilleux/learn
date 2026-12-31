---
title: "7. Testing, properties and bounds"
description: "Move from one example to a set of cases."
sidebar:
  order: 7
---

:::note[Verification status]
[Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) source and commands: **NOT_RUN** in this course. Syntax was checked against the pinned official guides and examples, not by a local compiler. Expected results and negative cases are not captured compiler output.
:::

## Concept

An example test checks known inputs. A property test checks a relation over generated inputs; here page capacity covers rows. A seed and replay mechanism help reproduce a found case, but do not replace boundary cases.

The first test fixes 0, 25 and 26; the second uses the upstream seed and std.Tape pattern with bounded inputs. This property is not a proof for all u64: pages(rows)*25 can overflow at large inputs; the generator is bounded here.

## Proposed example (NOT_RUN)

`code/blood-beginner/07-testing-and-properties.blood`

```text
namespace blood_beginner

pub fn pages(rows: u64) -> u64 {
    let full = rows / 25
    if rows % 25 == 0 { full } else { full + 1 }
}

test "pagination boundaries" {
    assert pages(0) == 0
    assert pages(25) == 1
    assert pages(26) == 2
}

test "all bounded rows fit" (seed: u64, mut random: std.Tape) {
    let rows = random.pick(1000)
    assert pages(rows) * 25 >= rows
}
```

## Expected behavior and check

Falsifiable hypothesis: rows / 25 alone fails for one row. Input 1 is a calculated counterexample; the correction uses quotient and remainder to round up without adding 24 to rows. Blood NOT_RUN.

## Common pitfall

The security policy says requires and ensures are runtime checks, not proofs. The verify package checks finite models; it does not make the whole software correct. Do not claim coverage or performance without receipts.

## Exercise

What counterexample does 49 / 25 give? Which exact multiple and next value should be tested?

<details>
<summary>Solution</summary>

49 rows require 2 pages, not 1. Try pages(50)==2 and pages(51)==3. These are proposed assertions; validate them with the compiler.

</details>

## Pinned primary sources

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/testing.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/testing.md)
- [docs/compiler-workflow.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/compiler-workflow.md)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
