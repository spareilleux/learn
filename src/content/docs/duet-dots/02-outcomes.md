---
title: 2 - Outcomes before tasks
description: Convert requests into bounded mandates with observable acceptance criteria.
sidebar:
  order: 2
---

An outcome describes an observable change: feature OFF by default, ON refuses a missing asset. "Create five tasks" is activity.

| Field | Fixture |
|---|---|
| ID | outcome-1 |
| Acceptance | OFF, explicit ON, missing asset refused |
| Owner / reviewer | Builder / Reviewer |
| Revision | head, base, test-merge |
| Scope | Working copy only |
| Budget / stop | Three lanes, stop at refusal |
| Evidence | Command, input, digest, result, limitations |

[Building effective agents](https://www.anthropic.com/research/building-effective-agents) advocates starting with simple workflows. Choose the smallest tractable slice. Explicitly exclude unsupported claims: surface display proves neither collision nor motion. Before starting, check active mandates. One writer owns each artefact; separate competing workspaces use the same acceptance test.

## Exercise

Rewrite "improve rendering settings" with a criterion and exclusion.

<details>
<summary>Solution</summary>

A generic catalogue displays Boolean, enum and bounded integer settings with already implemented engine bindings. Adding metadata needs no UI switch. Refuse unknown values, failed dependencies and restart-only writes. Keep stable defaults and exclude arbitrary paths, commands and environment variables.
</details>
