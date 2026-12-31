---
title: "Rattle for beginners — Mission"
description: "Learn contracts, proof obligations, invariants and independent evidence."
sidebar:
  order: 0
---

## Mission

Learn to read and write small reviewable contracts before exploring proof-assisted systems programming. Nine lessons follow a fictional ledger. Basic programming and arithmetic are sufficient, no Rust knowledge required. Each lesson has a worked explanation, exercise and solution.

**Research preview, not production:** official Anthropic Rattle initial release, 2026-12-17, commit `3237c1496bb7566637d2bacf51c67d8c984d4e56`. The source-to-MIR frontend is trusted; the backend theorem applies under the formal machine model and without foreign code. Known soundness holes, exhaustion of resources and compiler/AnTT trust remain boundaries. Examples are SOURCE_READ / NOT_RUN; no verified build, proof certificate or deployment claimed.

## Learning path

1. [Why write proofs?](01-proof-and-tests/)
2. [The toolchain and first crate](02-toolchain/)
3. [Arithmetic and unsigned bounds](03-types-and-overflow/)
4. [Contracts and totality](04-contracts/)
5. [Meet AnTT and proof goals](05-proof-assistant/)
6. [Invariants and ownership](06-invariants/)
7. [Loops, induction and measures](07-loops/)
8. [Compare implementations and attack the contract](08-mutation-and-boundaries/)
9. [Capstone: a proof-aware resource gate](09-capstone/)

## Primary sources

- [Research release](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md)
- [Compiler and build](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/README.md)
- [Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)
- [Language reference](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/REFERENCE.md)
- [AnTT primer](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/primer.md)
- [External crate example](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/tests/outside/MODULE.bazel)
- [Threat model](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md)

[Journal](journal/)
