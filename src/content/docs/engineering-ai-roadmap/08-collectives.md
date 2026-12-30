---
title: "8 - Human–AI collectives"
description: "Human–AI collectives"
sidebar:
  order: 8
---

## Concept

Separate planner, executor, independent judge and decision owner. Use explicit constraints, resource budgets, priorities and degraded modes; no single agent certifies its own work.

## Example

A simulated habitat pump fails while a second pump is available and budget is limited. The scheduler proposes alternatives to a decision owner. This is a conceptual exercise, not life-support design.

## Exercise

Draw roles, three priorities and the stop rule; identify a conflicting objective.

<details>
<summary>Solution</summary>

The planner proposes, executor simulates, independent judge tests assumptions and the owner decides. Prioritise the stated safety constraint, resource budget and service continuity; choose a degraded state if no feasible option. Never treat a simulated outcome as a real safety guarantee.

</details>

## Further reading

- [Petri nets](../../petri-nets/)
- [Duet and dots](../../duet-dots/)

[Learning journal](../journal/)
