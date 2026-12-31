---
title: "8 — Compare implementations and attack the contract"
description: "Compare implementations and attack the contract"
sidebar:
  order: 8
---

## Worked example

A finite oracle for balance and amount over 0..50 has 51²=2601 pairs; 1326 admitted (including equality) and 1275 rejected. This is exhaustive for those selected values, not all byte inputs or a host parser. Compare an independent implementation using wider integer arithmetic and explicit boundary checks. A mutant returning balance unchanged is rejected by the strong postcondition on positive admitted amounts. Matching outputs or a Rust/C# compile does not establish an AnTT proof. Foreign calls add trust assumptions.

Optional independent host fixture: `code/rattle-beginner/lab/finite_oracle.rs`. Inside the lab directory, with Rust already installed and authorisation, compile `rustc finite_oracle.rs` and run the generated binary, then again with `--mutant` (on Windows use `finite_oracle.exe`). Expected baseline 2601 cases/0 differences/exit 0, mutant 1275 differences/exit 2. These are analytically derived expectations; the actual fixture has not run.

## Exercise

How many positive admitted amounts exist? Add three hostile inputs beyond the enumeration.

<details>
<summary>Solution</summary>

1326−51=1275. Try negative text, a noninteger and 256, then malformed or duplicate fields if a parser is used. Keep receipts for proof, finite comparison, external parser and integration distinct.

</details>

## Primary sources

[Research release](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md)

[Threat model](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md)
