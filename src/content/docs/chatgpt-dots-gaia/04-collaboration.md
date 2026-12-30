---
title: "4 - Coordinate with another assistant"
description: "Coordinate with another assistant"
sidebar:
  order: 4
---

Use [Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) and [ChatGPT dots](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) as separate tools. A coordinator sends a bounded mandate; a producer returns an exact revision and proof; an independent reviewer evaluates. This is a working convention, not built-in interoperability. Avoid sharing private chat history.

The [collaboration laboratory](../../duet-dots/05-factory/) provides a synthetic exercise for handoffs; it does not demonstrate native product integration.

## A reproducible handoff

- Coordinator: target, revision, permitted actions, non-goals and acceptance checks.
- Producer: exact artifact digest, commands, output, known failures.
- Reviewer: independent verdict, first blocker and next test.
- Human: decide consequential changes; do not turn a review into deployment.

Do not award a pass on a stale revision. Keep one active owner for any shared resource.

## Exercise

Two producers changed the same renderer; one reports green tests.

<details>
<summary>Solution</summary>

Freeze both revisions, assign one responsible owner, reconcile on a copy and rerun checks on the integration. The reviewer must not author the combined change.

</details>
