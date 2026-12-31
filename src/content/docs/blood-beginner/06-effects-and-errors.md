---
title: "6. Effects, errors and services"
description: "Declare dependencies and test without the real clock."
sidebar:
  order: 6
---

:::note[Verification status]
[Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) source and commands: **NOT_RUN** in this course. Syntax was checked against the pinned official guides and examples, not by a local compiler. Expected results and negative cases are not captured compiler output.
:::

## Concept

The course package declares only `.Stdio` for production and `test_caps: [.Clock]` for its tests; see the pinned [capability guide](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/packages.md). This is a test-only declaration, not permission to use a live clock in this exercise. The test deliberately provides Fixed, not Live; compiler enforcement and execution remain NOT_RUN.

A needs signature declares used services; fails declares error types a function can raise. checked_sample needs no service but rejects out-of-limit magnitudes. ? propagates errors and catch can handle them.

provide selects a service implementation. The clock test uses the documented Fixed layer; it does not read the computer clock. This helps reproducible tests and explicit dependencies.

## Proposed example (NOT_RUN)

`code/blood-beginner/06-effects-and-errors.blood`

```text
namespace blood_beginner

@derive(Copy, Show)
pub struct OutsideLimit { n: i64 }

pub fn checked_sample(n: i64) -> i64 fails { OutsideLimit } {
    if n < -1000 || n > 1000 {
        fail OutsideLimit { n }
    }
    n
}

test "typed rejection" {
    assert checked_sample(1000)? == 1000
    assert (try {
        let _ = checked_sample(1001)?
        false
    } catch { OutsideLimit { n } => n == 1001 })
}

test "fixed clock without host time" {
    provide { std.sys.Clock.Fixed } {
        assert std.sys.Clock.now() == 0
    }
}
```

## Expected behavior and check

The 1000 boundary is inclusive; 1001 raises OutsideLimit. The official guide shows the Fixed clock pattern. This course code has not run.

## Common pitfall

A catch converting every error to zero can create false success. needs and caps are language mechanisms, not a security sandbox: native code and passed services are trusted boundaries in the upstream policy.

## Exercise

What should checked_sample(-1001) do? Why prefer a fixed clock in this test?

<details>
<summary>Solution</summary>

Reject with OutsideLimit containing -1001. A fixed value makes the scenario independent of real time and checks intended behavior without depending on the machine.

</details>

## Pinned primary sources

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/effects.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/effects.md)
- [docs/guide/packages.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/packages.md)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
