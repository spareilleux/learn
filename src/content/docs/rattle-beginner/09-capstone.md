---
title: "9 — Capstone: a proof-aware resource gate"
description: "Capstone: a proof-aware resource gate"
sidebar:
  order: 9
---

## Worked example

Design a fictional offline ledger: inputs current and requested credits 0..50, output ADMITTED with exact remaining or REFUSED with no change. Parse refusals have their own reason. Call the pure conditional function only after runtime admission; compare the host implementation against an independent oracle. Review exact contract, proof dependencies and trust assumptions. Keep the original record and candidate separate. This is an educational model, not control or deployment authority.

Handoff: `code/rattle-beginner/lab/README.md` explains the proposed Bazel and Rust commands and the mutation exercise. Preserve the original ledger and exact source revision; report the proof and external comparison in different receipts. None of these files has been published or executed here.

## Exercise

Prepare an evidence table for verified build, mutant refusal, finite replay and untested integration. Is deployment GO?

<details>
<summary>Solution</summary>

Record source/compiler revision, spec, commands, exits, axioms and trusted base. A mutation must fail for the intended reason; replay documents its 2601 cases/exclusions; integration remains NOT_RUN. GO only for scoped research supported by actual evidence; HOLD deployment. This course has not run a proof or toolchain.

</details>

## Primary sources

[Research release](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md)

[Threat model](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md)
