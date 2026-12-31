---
title: "Blood for beginners - Mission"
description: "Learn Blood 0.0.25 with eight small, source-grounded lessons and a bounded numerical capstone."
sidebar:
  label: Mission
  order: 0
---

:::note[Verification status]
[Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) source and commands: **NOT_RUN** in this course. Syntax was checked against the pinned official guides and examples, not by a local compiler. Expected results and negative cases are not captured compiler output.
:::

## Why this course

[Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) — Blood from Anomaly/OpenCode is a young general-purpose language compiling to native code and WebAssembly. Its interesting ideas are typed service dependencies, typed failures, ownership without explicit lifetime parameters, and built-in tests. This course is for beginners and for experienced C#/Rust developers comparing models. It is not a recommendation to replace stable systems. Version 0.0.25 is pre-alpha and may break before 1.0; the ownership checker has known gaps and cryptography/TLS are unaudited. ([security](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)).

## Mission and learning goals

Write and read small functions, choose types and units, model absence, reason about ownership, make effects visible, test a property and design a bounded numerical component whose results can be compared with Rust or C#. The capstone is synthetic terrain statistics: no access to a game engine, GPU, physical vehicle or real terrain.

## Prerequisites and first setup

Use a disposable lab or reviewed CI environment with Blood 0.0.25 already provisioned. Published prerequisites: macOS 15+ on Apple Silicon with Xcode Command Line Tools; Linux x86-64 (Haswell/Zen or newer), Linux arm64, glibc 2.27+ and Clang 16+; Windows 10/11 x86-64 is experimental and needs its documented toolchain. Follow the release and platform guide, inspect installers and published checksums before use. Do not run an unreviewed installer or grant more permissions simply to follow the lesson. If no compatible compiler is available, follow the explanations and mathematical exercises offline. [Windows](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/windows-bootstrap.md) · [Package/toolchain](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/packages.md).

## How to use the lessons

Each lesson includes one small proposed Blood example, expected behavior, common pitfall and a collapsible solution. Files under code/blood-beginner are candidate source. Use blood check, blood test, then blood run only on an authorized lab, keeping the version pinned. Keep actual logs separate from expectations. The independent integer oracle verifies only synthetic arithmetic fixtures; it is not a Blood test.

## Plan

| # | Plan |
|---|---|
| 1 | [First program and tools](01-first-program/) |
| 2 | [Variables and types](02-variables-and-types/) |
| 3 | [Conditions, loops and collections](03-conditions-loops/) |
| 4 | [Records, enums and Option](04-records-enums-options/) |
| 5 | [Ownership, borrowing and moving](05-ownership/) |
| 6 | [Effects, errors and services](06-effects-and-errors/) |
| 7 | [Testing, properties and bounds](07-testing-and-properties/) |
| 8 | [Interoperability and mini-project](08-interop-and-capstone/) |
| - | [Journal](journal/) |

## Primary sources

- [Release v0.0.25](https://github.com/anomalyco/blood/releases/tag/v0.0.25) · [Commit 427981f4d5a53da52eaa1f70b75170bd23c2de46](https://github.com/anomalyco/blood/commit/427981f4d5a53da52eaa1f70b75170bd23c2de46)
- [README](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md) · [Guide index](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/README.md) · [Examples](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/examples/README.md)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
- [Compiler workflow](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/compiler-workflow.md)
- [Windows bootstrap](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/windows-bootstrap.md)
