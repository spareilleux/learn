---
title: "Project journal"
sidebar:
  order: 5
---

## Progress

- [x] Public Jezero terrain milestone
- [x] Documented regional and robotic demo code
- [x] Rights-reviewed historical Mars and Earth media selected
- [ ] Interactive worlds, robotics and research pipeline qualification
- [ ] Independent native and scientific validation of research variants

## 2026-12-20 — From renderer to place

**Question:** Can real relief become explorable? **Method:** HiRISE import, local coordinates, tile crossing and missing-data checks. **Result:** [Jezero milestone](https://github.com/GuitarAlchemist/planetary-expeditions/commit/dad91bd99db3526300945b3837d0615024fa99f1) documents Vulkan terrain and labelled NoData; [GLSL source compilation](https://github.com/GuitarAlchemist/planetary-expeditions/commit/e74d3a3f14a261e5d8b97b3f2253350786c1d95a) was separated the same day. **Learning:** credibility starts with coordinates and data. **Next:** adjacent terrain, camera, visual quality.

## 2026-12-25 — Regional worlds and robotic experiments

**Question:** Can different terrains and robotic demo code share this approach? **Method:** regional/vehicle demo changes with explicit test status. **Result:** [public integration #17](https://github.com/GuitarAlchemist/planetary-expeditions/commit/4377547874f2aff551d24a58f05a22a971f4bf2b) records features and NOT_MEASURED for absent optional dependencies. Source history, not physical qualification. **Learning:** locomotion, graphics and performance require separate evidence. **Next:** isolated simulated mission and return checks.

## 2026-12-30 — Visual realism across worlds

**Question:** Can Mars and Earth studies make exploration vivid while preserving provenance? **Method:** compare historical renders and select rights-reviewed media. **Visual evidence/result:** [18-second Mars film and nine Gavarnie software views](../../demos/), not live gameplay. **Learning:** shape, color, scale and detail need independent assessment. **Next:** telescope/detail-level comparisons, seeded procedural stones, hybrid mesh/splat/RT variants and compact deployment, with native tests before claims.

## 2026-12-30 — The collaborative research process

**Question:** How can agents and humans test ideas reliably? **Method:** domain work, pin inputs, compare baseline/variant, independent review. **Result:** [public Duet/Dots course](../../duet-dots/) documents a methodology; robot missions, hybrid variants and JEPA prediction remain distinct research lanes. **Learning:** evidence and responsibilities stay visible. **Next:** link verified experiments and public code; no deployment or plugin use without corresponding evidence.

## To verify

Native interactive sites, telescope, persistent procedural detail, GPU cost; simulated robot contact, perception, missions, learned model robustness; media rights and research tool execution.

## Open questions

How can shared rendering modules preserve each world's scientific data? What compact representations improve realism without compromising geometry, stability or cost? How can cooperation and education make research accessible without calling a prototype a validated product?
