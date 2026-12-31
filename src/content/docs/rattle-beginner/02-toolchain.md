---
title: "2 — The toolchain and first crate"
description: "The toolchain and first crate"
sidebar:
  order: 2
---

## Worked example

The pinned research release documents x86-64 Linux with AVX2. Bootstrap takes roughly four to six hours on the documented host and needs 32 GiB of RAM; Windows/macOS are not promised targets. Begin on paper, or use a previously installed trusted Linux toolchain with permission. A crate separates .rt code, specs/ mathematical definitions, proofs/ AnTT proofs and BUILD.bazel. The official external crate example is a reproducible starting point. A complete verified build is needed after incremental work.

The proposed source package is at `code/rattle-beginner/lab/`. Read its README before copying it as package `lab` into the authorised external Bazel workspace based on the upstream example. Expected command (NOT_RUN):

```sh
bazel build //lab:credits
```

## Exercise

Can a 15-minute Windows Rust build substitute for Rattle verification?

<details>
<summary>Solution</summary>

No. Prepare source and report NOT_RUN. On an authorised Linux environment record the compiler revision, proof command, exact target and output. Skipping proofs with `rattle build --unproved` conveys no Rattle guarantees.

</details>

## Primary sources

[Compiler and build](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/README.md)

[External crate example](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/tests/outside/MODULE.bazel)
