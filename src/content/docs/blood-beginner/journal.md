---
title: "Journal"
description: "Learn Blood 0.0.25 with eight small, source-grounded lessons and a bounded numerical capstone."
sidebar:
  order: 99
---

## Progress

- [x] 1. [First program and tools](../01-first-program/) — source / NOT_RUN
- [x] 2. [Variables and types](../02-variables-and-types/) — source / NOT_RUN
- [x] 3. [Conditions, loops and collections](../03-conditions-loops/) — source / NOT_RUN
- [x] 4. [Records, enums and Option](../04-records-enums-options/) — source / NOT_RUN
- [x] 5. [Ownership, borrowing and moving](../05-ownership/) — source / NOT_RUN
- [x] 6. [Effects, errors and services](../06-effects-and-errors/) — source / NOT_RUN
- [x] 7. [Testing, properties and bounds](../07-testing-and-properties/) — source / NOT_RUN
- [x] 8. [Interoperability and mini-project](../08-interop-and-capstone/) — source / NOT_RUN
- [ ] Blood 0.0.25 — check / test / run
- [ ] Windows / Linux / macOS CI

## Experiments

| Question | Hypothesis | Result | Verdict |
|---|---|---|---|
| Integer reference | 12 expected synthetic fixtures | 12/12 Python 3.14.2 oracle | Arithmetic only; Blood NOT_RUN |

## 2026-12-30 - Initial source-grounded course and arithmetic verification

- [Blood v0.0.25](https://github.com/anomalyco/blood/releases/tag/v0.0.25), [427981f4d5a53da52eaa1f70b75170bd23c2de46](https://github.com/anomalyco/blood/commit/427981f4d5a53da52eaa1f70b75170bd23c2de46).
- Hypothesis before measuring: an integer oracle agrees with 12 manually specified accepted/refused fixtures. Run the separate oracle, not Blood. The result is reported below; it does not support any performance or compiler claim.
- The separate standard-library Python oracle matched all 12 expected fixture outcomes (12/12). The 8 Blood lesson source files and all Blood tests remain NOT_RUN.
- [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) source and commands: **NOT_RUN** in this course. Syntax was checked against the pinned official guides and examples, not by a local compiler. Expected results and negative cases are not captured compiler output.

## To verify

Run exact Blood 0.0.25 in an approved disposable environment; record version, OS, actual check/test/run outputs, expected refusal diagnostics, cache state and comparison timing. Do not request publication or mark a compiler test green before observed evidence.

## Open questions

Does the versioned worker contract remain practical after measured startup overhead? Which typed data contract should be adopted only after independent cross-language parity? Which Windows paths are actually supported?
