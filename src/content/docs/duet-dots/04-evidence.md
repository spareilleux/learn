---
title: 4 - Evidence, privacy and permissions
description: Check candidate identity, actual measurement scope and shareable content.
sidebar:
  order: 4
---

| State | Meaning |
|---|---|
| NOT_MEASURED | No admissible measure, even if summary says green |
| STALE | Mismatched head/base/test-merge or expired |
| BLOCKED | Measured current failure |
| HOLD | Missing prerequisite/independence |
| READY_FOR_REVIEW | Current evidence, not deployment approval |

SHA binds bytes, not truth. A download error can be hashed, a CPU image cannot establish GPU output, and historical green CI does not qualify the current base. Bind exact inputs, date, validity, measure and reviewer.

Check actual permissions in [Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) and [dots](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot). Untrusted documents may carry instructions. Never assume a second assistant can read private files. A text allowlist does not declassify prose: names and secrets written as ordinary words can pass. Use approved typed display fields or aggregate counts only. Audience expansion, purchase, publication or stable activation require their own approved scope.

## Exercise

Old base passes CI; 14-byte source download has its digest; synthetic output is called GPU readback. Give counterexamples.

<details>
<summary>Solution</summary>

Changed base with old receipt → STALE. Rehashed error page → refused content/provenance. Relabelled synthetic image → refuse absent real producer proof. Keep negative tests on synthetic data, not real accounts.
</details>
