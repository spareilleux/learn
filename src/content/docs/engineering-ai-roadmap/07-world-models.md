---
title: "7 - JEPA and learning systems"
description: "JEPA and learning systems"
sidebar:
  order: 7
---

## Concept

An encoder maps observations to representations. A predictor estimates future representations; supervised learning uses labeled targets and reinforcement learning uses reward feedback. [V-JEPA 2](https://ai.meta.com/research/publications/v-jepa-2-self-supervised-video-models-enable-understanding-prediction-and-planning/) is a research example, not a promise that it generalises to our simulation.

## Example

A virtual agent predicts a terrain patch's next observation after a chosen action. Compare a constant prediction, a small supervised predictor and a latent model on the same held-out scenarios.

## Exercise

Write an experiment with fixed seeds, separate train/test sets and success metrics.

<details>
<summary>Solution</summary>

Use identical data, action budget and split; measure prediction error, task outcomes and compute cost across seeds. Report failure modes and uncertainty. Never infer deployment safety from latent error alone.

</details>

## Further reading

- [Machine learning in IX](../../machine-learning-ix/)

[Learning journal](../journal/)
