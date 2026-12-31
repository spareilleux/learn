---
title: "1. First program and tools"
description: "Read a function and separate computation, output and errors."
sidebar:
  order: 1
---

:::note[Verification status]
[Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) source and commands: **NOT_RUN** in this course. Syntax was checked against the pinned official guides and examples, not by a local compiler. Expected results and negative cases are not captured compiler output.
:::

This lesson adapts the official [hello.blood example](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/skills/blood/examples/hello.blood), Copyright © 2026 Anomaly, under the [MIT license](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/LICENSE). The full license and attribution are included with the course code (LICENSE-BLOOD.txt and NOTICE.md).

## Concept

Blood compiles .blood files. A package groups files into namespaces; there are no C#-style import directives. This main entry uses the Stdio service and may propagate an I/O failure. greeting needs no service: the same input yields the same string.

On a lab machine where 0.0.25 is already installed, check the version and enter code/blood-beginner. Do not run an installer on a production PC. These are commands to try, not a transcript.

```sh
blood --version
blood check
blood test
blood run
```

## Proposed example (NOT_RUN)

`code/blood-beginner/01-first-program.blood`

```text
namespace blood_beginner

pub fn greeting(name: str) -> str {
    "hello, $name"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("${greeting("world")}\n")?
}

test "greeting is pure" {
    assert greeting("Mars") == "hello, Mars"
}
```

## Expected behavior and check

The program is expected to write hello, world plus a newline; the separate test checks hello, Mars. This is an expected result, not captured output. The syntax and service pattern come from the official example.

## Common pitfall

Do not silently drop ? just because the program is short: output can fail. A test that compiles is not a test that has run.

## Exercise

Which function computes without depending on the terminal? How would main greet Mars?

<details>
<summary>Solution</summary>

greeting is the pure computation. In main, call greeting("Mars"); the service and error propagation ? remain necessary.

</details>

## Pinned primary sources

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [skills/blood/examples/hello.blood](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/skills/blood/examples/hello.blood)
- [docs/guide/packages.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/packages.md)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
