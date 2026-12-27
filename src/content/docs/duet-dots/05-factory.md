---
title: 5 - Mini software factory and harness
description: Run a no-authority reducer for evidence, deduplication and inbox.
sidebar:
  order: 5
---

A harness is more than CI: make transitions inspectable. An outcome plan, mandate queue, immutable receipts, independent checks and read-only projection may suffice. Add data stores or dependency graphs when justified.

The [lab code](https://github.com/spareilleux/learn/tree/main/code/duet-dots) uses [node:test](https://nodejs.org/api/test.html) and standard library only. From repository root:

~~~sh
node --test code/duet-dots/lab.test.mjs
~~~

Windows 2026-12-27: 18 tests, 18 passed, 0 failed. Linux/macOS to verify. No model/API/service or agent process. The reducer compares exact head/base/merge, checks expiry and reviewer, ACKs received event once, exports counts only. Authority NONE_READ_ONLY.

The strings identifying producer and reviewer in this model are fixture values, not authenticated identities. A production harness must independently authenticate actors, bind artifact bytes and signatures/policies, and enforce permissions outside the reducer.

## Exercise A

Temporarily remove base comparison in a lab copy; rerun tests, restore guard.

<details>
<summary>Solution</summary>

"changed base -> stale" must fail before restoring the guard. After restoring, exact tuple qualification is retained.
</details>

## Exercise B

Plan three lanes and let a human try approving a measured failure.

<details>
<summary>Solution</summary>

One writer and outcome per lane, explicit dependencies, receipt each transition. Keep failure in technical queue. Only eligible actual decisions enter human inbox. Mobile view shows aggregate, not private content. Stable promotion and rollback proof remain separate.
</details>
