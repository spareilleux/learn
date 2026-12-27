---
title: 3 - Handoffs, ACK and inbox
description: Deliver immutable receipts and replay without duplicate work.
sidebar:
  order: 3
---

[Effective harnesses](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) illustrate durable artifacts across interruptions. Our receipt contains outcome, delivery ID, owner/reviewer, DELIVERED/BLOCKED, SHA-256 and limits such as CPU_ONLY. ACK is separate.

~~~mermaid
flowchart LR
  A[Producer] -->|Delivery or blocker| B[Coordinator]
  B -->|Idempotent ACK| A
  B --> C[Reviewer]
  C --> D{Enough evidence?}
  D -->|No| A
  D -->|Yes - decision required| E[Human]
~~~

Same ID and digest: acknowledge only; same ID different digest: conflict, never overwrite. Missing ACK does not authorise repeating external actions or bypassing permission. Record meaningful transitions, not every second. The decision inbox contains actual options, impact, proof and a responsible person. A failed CI remains technical work, not a human override.

## Exercise

A delivery arrives twice, then a third with changed digest. The original proof is stale.

<details>
<summary>Solution</summary>

ACK, ALREADY_ACKED, CONFLICT. Keep original record. Requalify the current candidate technically rather than ask for promotion. [Lesson 5](../05-factory/) tests this pattern.
</details>
