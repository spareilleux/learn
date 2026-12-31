---
title: Journal - Duet and dots
description: Progress, experiment evidence and open questions.
sidebar:
  order: 99
---

## Progress

- [x] Documented roles and products.
- [x] Outcomes, mandates, handoffs and inbox.
- [x] Evidence/privacy.
- [x] Deterministic lab, 18 Windows tests.
- [x] Experimental method.
- [x] Full site build and publication (GitHub Pages).
- [x] Course lab and navigation checks in Windows, Linux and macOS CI.
- [ ] Real two-account pilot and human time-saving measurement (NOT_RUN).

## Experiments

| Question | Hypothesis | Result | Verdict |
|---|---|---|---|
| Refuse obsolete proof and duplicate events? | Changed tuple STALE; replay no extra event. | 18/18 tests ([code](https://github.com/spareilleux/learn/tree/main/code/duet-dots)). | Confirmed synthetic CPU only. [Entry](#2026-12-27---deterministic-lab) |

## 2026-12-27 - Explicit collaboration design

Read [Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) and [dots](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) documentation. Outcome/digest/ACK is a proposed convention, not vendor interoperability. Anonymised fictitious asset, proof and historical status cases; no native claims.

## 2026-12-27 - Deterministic lab

Ran [lesson 5](../05-factory/) Node tests on Windows: 18 passed, no model/API usage. Revisions, missing measurement, expiry, self-review and idempotency checked. Output aggregate only. Actual productivity and native product behaviour remain unmeasured.

Independent review: three initially failing mutation tests (non-string identities, impossible date, object receipt ID) now pass with strict type and UTC validation. Five navigation checks also pass.

## 2026-12-29 - Published course and site build

[PR #226](https://github.com/spareilleux/learn/pull/226) merged at [d5a2ac6](https://github.com/spareilleux/learn/commit/d5a2ac6323c679d55d504b4a582e0faba0651135). Post-merge [course checks](https://github.com/spareilleux/learn/actions/runs/52453214125) passed on Windows, Ubuntu and macOS for lab and navigation. The [internal-link workflow](https://github.com/spareilleux/learn/actions/runs/52453214167) completed its full site build and link check; [Pages deployment](https://github.com/spareilleux/learn/actions/runs/52453214283) succeeded. These are course publication and CI results only. Real two-account work and human time savings remain unmeasured.

## Useful synthesis

[Outcome](../02-outcomes/): enduring result. [Handoff](../03-handoffs/): one delivery and one ACK. [Evidence](../04-evidence/): exact scope/time/rights. [Harness](../05-factory/): observable states. [Experiment](../06-learning/): compare before removing rules.

## To verify

- Recheck lab and routes on future relevant revisions; published three-OS CI and site build already passed.
- Real product access, connector and asynchronous handoff with permission.
- Full audiovisual video contents not directly verified.
- Actual human time and interruptions in a small authorised pilot.

## Open questions

When is a second lane worth it? Which minimum receipt permits review without private contents? How to measure blockers without self-scoring?
