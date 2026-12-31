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

## 2026-12-25 — A dog silhouette before motion and materials

**Question:** does a fictional civil inspection quadruped read as a dog, before polish and animation? **Method:** the [public design review](https://github.com/GuitarAlchemist/planetary-expeditions/blob/4377547874f2aff551d24a58f05a22a971f4bf2b/experiments/fictional-robots/DESIGN-REVIEW.md) records two independent Claude Fable 5.2 reviews and an Astra synthesis. They agreed the existing silhouette was too generic. The revised artistic direction called for identifiable head, chest, waist and limb shapes; profile and three-quarter clay views with matched camera and light come before motion and materials.

**Result and learning:** an approved concept board is visual intent, not a runtime asset, a GPU capture or a physical validation. The [public exporter notes](https://github.com/GuitarAlchemist/planetary-expeditions/blob/4377547874f2aff551d24a58f05a22a971f4bf2b/experiments/fictional-robots/README.md) describe original procedural Blender parts, axis conversion, winding, material parameters and bounded CPU checks in the historical working copy. They explicitly leave native GPU appearance and physical dynamics unqualified; the current public distribution is not certified by that historical record.

**Mini-exercise (original, analytic; no engine run):** in Blender lateral/forward/up coordinates, take A=(0,0,0), B=(1,0,0), C=(0,1,0). Its cross product is +Z. The documented exporter maps (x,y,z) to (x,z,y), giving A=(0,0,0), B=(1,0,0), C=(0,0,1). The new cross product is −Y although the transformed normal should be +Y. Swap B and C to restore +Y. This is why an axis permutation with determinant −1 requires winding reversal; it is not a proof of the complete exporter or mesh.

**Next:** reproduce the coordinate exercise in [Blender for Planetary](../../blender-planetary/) and study [BRUTAL graphics](../../brutal-graphics/). The [Jezero public milestone](https://github.com/GuitarAlchemist/planetary-expeditions/blob/dad91bd99db3526300945b3837d0615024fa99f1/docs/first-milestone.md) illustrates the separate scientific method of checking missing terrain data. Neither source identifies an execution receipt for a Claude 3D Build or Science plugin; no plugin invocation is inferred and no private robot recordings or raw models are distributed.

## 2026-12-30 — Visual realism across worlds

**Question:** Can Mars and Earth studies make exploration vivid while preserving provenance? **Method:** compare historical renders and select rights-reviewed media. **Visual evidence/result:** [18-second Mars film and nine Gavarnie software views](../../demos/), not live gameplay. **Learning:** shape, color, scale and detail need independent assessment. **Next:** telescope/detail-level comparisons, seeded procedural stones, hybrid mesh/splat/RT variants and compact deployment, with native tests before claims.

## 2026-12-30 — The collaborative research process

**Question:** How can agents and humans test ideas reliably? **Method:** domain work, pin inputs, compare baseline/variant, independent review. **Result:** [public Duet/Dots course](../../duet-dots/) documents a methodology; robot missions, hybrid variants and JEPA prediction remain distinct research lanes. **Learning:** evidence and responsibilities stay visible. **Next:** link verified experiments and public code; no deployment or plugin use without corresponding evidence.

## To verify

Native interactive sites, telescope, persistent procedural detail, GPU cost; simulated robot contact, perception, missions, learned model robustness; media rights and research tool execution.

## Open questions

How can shared rendering modules preserve each world's scientific data? What compact representations improve realism without compromising geometry, stability or cost? How can cooperation and education make research accessible without calling a prototype a validated product?
