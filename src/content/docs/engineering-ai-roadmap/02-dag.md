---
title: "2 - DAGs and reproducible pipelines"
description: "DAGs and reproducible pipelines"
sidebar:
  order: 2
---

## Concept

A directed acyclic graph gives explicit dependencies and possible execution levels. Type ports and fingerprint inputs, tool version and outputs; cache identity includes relevant dependencies.

## Example

A metric pipeline reads two bounded vectors, calculates their statistics independently, then compares them. Read [IX](https://github.com/GuitarAlchemist/ix) as a public example of a composable graph engine, not as a claim that a particular unreleased interface exists.

## Exercise

Draw the graph and identify what changes if the candidate vector changes. What if the comparison feeds the reader?

<details>
<summary>Solution</summary>

Baseline and candidate reads can run concurrently; statistics follow their own inputs; comparison follows both. Changing candidate invalidates dependent receipts, not baseline. The new edge back to the reader creates a cycle; refuse it. A historical cache entry cannot supply current governance approval.

</details>

## Further reading

- [Gaia](../../gaia/)
- [Petri nets](../../petri-nets/)

[Learning journal](../journal/)
