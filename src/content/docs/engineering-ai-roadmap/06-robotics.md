---
title: "6 - Simulated robotics"
description: "Simulated robotics"
sidebar:
  order: 6
---

## Concept

A coordinate frame fixes directions and units. Kinematics describes motion; dynamics includes mass, force and contact. Simulated sensors and uncertainty must be explicit.

## Example

A virtual rover stops on a level track in one nominal replay, but a second trace has a position jump during the stop. There is no physical robot test.

## Exercise

Propose an independent simulation oracle for motion and stop.

<details>
<summary>Solution</summary>

Record timestamped pose, velocity and contact state; require bounded position continuity and correct stop condition under controlled inputs, repeat with perturbed simulated surface and sensor uncertainty. Separate virtual acceptance from real hardware validation.

</details>

[Learning journal](../journal/)
