---
title: "Journal — Rattle for beginners"
description: "Dated learning progress and evidence limits."
sidebar:
  order: 99
---

## Progress

- [x] 1. [Why write proofs?](../01-proof-and-tests/) — source / NOT_RUN
- [x] 2. [The toolchain and first crate](../02-toolchain/) — source / NOT_RUN
- [x] 3. [Arithmetic and unsigned bounds](../03-types-and-overflow/) — source / NOT_RUN
- [x] 4. [Contracts and totality](../04-contracts/) — source / NOT_RUN
- [x] 5. [Meet AnTT and proof goals](../05-proof-assistant/) — source / NOT_RUN
- [x] 6. [Invariants and ownership](../06-invariants/) — source / NOT_RUN
- [x] 7. [Loops, induction and measures](../07-loops/) — source / NOT_RUN
- [x] 8. [Compare implementations and attack the contract](../08-mutation-and-boundaries/) — source / NOT_RUN
- [x] 9. [Capstone: a proof-aware resource gate](../09-capstone/) — source / NOT_RUN
- [ ] Linux: Rattle / AnTT
- [ ] Rust finite oracle
- [ ] Learn site build

## 2026-12-17 - Upstream release

The public initial commit introduces Rattle and AnTT as research tooling. The source and documented boundaries are the authority. [Commit](https://github.com/anthropics/rattle/commit/3237c1496bb7566637d2bacf51c67d8c984d4e56)

## 2026-12-30 - Source-grounded course

Pinned primary sources read; nine lessons drafted in three languages. The arithmetic examples are analytical derivations, not observed performance or proof results. No toolchain, formal proof, finite Rust fixture or site build has run. The code handoff contains an optional pure lab and independent finite oracle.

## To verify

Use an existing authorised Linux toolchain and preserve the real compiler, proof output, exits and artifact hashes; mutate only a copy. Compare Rust reference outcomes separately and build Learn after independent review. No production or deployment claim.

## Open questions

When can a complete verified build be reproduced? Do the deliberately broken contract/implementation and out-of-domain inputs fail for the intended reasons? How does the boundary comparison behave across languages?
