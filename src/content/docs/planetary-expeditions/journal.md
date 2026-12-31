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

<figure>
<video controls playsinline preload="none" poster="../../demos/planetary/journal/jezero-before-after-20261229-poster.jpg" aria-label="Jezero landing site, first split in two with the older ground on the left and the newer one on the right, then a slow walk among stones." width="1280" height="720" style="width: 100%; height: auto;"><source src="../../demos/planetary/journal/jezero-before-after-20261229.mp4" type="video/mp4" /></video>
<figcaption>Jezero, rendered on 29 December: nine days after this entry, not on its date. <em>Avant</em> is before and <em>Après</em> after one rework of the ground. The relief is measured at 1 m; every stone, ripple and grain is invented. 21 s, silent, software-rendered.</figcaption>
</figure>

[Sources, rights and what is invented](../../demos/planetary/journal/CREDITS.md).

## 2026-12-25 — Regional worlds and robotic experiments

**Question:** Can different terrains and robotic demo code share this approach? **Method:** regional/vehicle demo changes with explicit test status. **Result:** [public integration #17](https://github.com/GuitarAlchemist/planetary-expeditions/commit/4377547874f2aff551d24a58f05a22a971f4bf2b) records features and NOT_MEASURED for absent optional dependencies. Source history, not physical qualification. **Learning:** locomotion, graphics and performance require separate evidence. **Next:** isolated simulated mission and return checks.

<figure>
<img src="../../demos/planetary/journal/jezero-public-code-20261225.jpg" alt="A grey Perseverance and a small Ingenuity on a smooth brown plain without stones, under a beige sky." width="1280" height="718" loading="lazy" style="width: 100%; height: auto;" />
<figcaption>What the public code of 25 December draws by default, run again on 29 December: NASA’s Perseverance and Ingenuity models on measured, still bare ground.</figcaption>
</figure>

<figure>
<video controls playsinline preload="none" poster="../../demos/planetary/journal/viking2-walk-20261229-poster.jpg" aria-label="Slow camera move among large blocks at the Viking 2 site in Utopia Planitia." width="1280" height="720" style="width: 100%; height: auto;"><source src="../../demos/planetary/journal/viking2-walk-20261229.mp4" type="video/mp4" /></video>
<figcaption>A different region with the same method, rendered on 29 December: Viking 2, Utopia Planitia. Relief is measured and the large blocks are placed from orbital images; small stones and colours are invented. 15 s, silent, camera only. The text on screen is in French.</figcaption>
</figure>

[Sources, rights and what is invented](../../demos/planetary/journal/CREDITS.md).

## 2026-12-25 — A dog silhouette before motion and materials

**Question:** does a fictional civil inspection quadruped read as a dog, before polish and animation? **Method:** the [public design review](https://github.com/GuitarAlchemist/planetary-expeditions/blob/4377547874f2aff551d24a58f05a22a971f4bf2b/experiments/fictional-robots/DESIGN-REVIEW.md) records two independent Claude Fable 5.2 reviews and an Astra synthesis. They agreed the existing silhouette was too generic. The revised artistic direction called for identifiable head, chest, waist and limb shapes; profile and three-quarter clay views with matched camera and light come before motion and materials.

**Result and learning:** an approved concept board is visual intent, not a runtime asset, a GPU capture or a physical validation. The [public exporter notes](https://github.com/GuitarAlchemist/planetary-expeditions/blob/4377547874f2aff551d24a58f05a22a971f4bf2b/experiments/fictional-robots/README.md) describe original procedural Blender parts, axis conversion, winding, material parameters and bounded CPU checks in the historical working copy. They explicitly leave native GPU appearance and physical dynamics unqualified; the current public distribution is not certified by that historical record.

**Mini-exercise (original, analytic; no engine run):** in Blender lateral/forward/up coordinates, take A=(0,0,0), B=(1,0,0), C=(0,1,0). Its cross product is +Z. The documented exporter maps (x,y,z) to (x,z,y), giving A=(0,0,0), B=(1,0,0), C=(0,0,1). The new cross product is −Y although the transformed normal should be +Y. Swap B and C to restore +Y. This is why an axis permutation with determinant −1 requires winding reversal; it is not a proof of the complete exporter or mesh.

<div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
<figure style="margin: 0; flex: 1 1 12rem;">
<svg viewBox="40 34 150 146" role="img" aria-label="Triangle A, B, C with its normal pointing up, plus Z" style="width: 100%; height: auto; max-width: 15rem;"><path d="M70,118 L142,136 L122,78 Z" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.5"/><path d="M89,132 L118,139 M118,139 l-7.8,2.2 M118,139 l-5.8,-5.6 M145,117 L137,94 M137,94 l6.1,5.3 M137,94 l-1.5,7.9 M100,84 L79,100 M79,100 l3.1,-7.4 M79,100 l8.0,-1.1 " fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.5"/><path d="M111,111 L111,45 M111,45 l-6,9 M111,45 l6,9" fill="none" stroke="var(--sl-color-text-accent, currentColor)" stroke-width="3"/><text x="123" y="53" font-size="15" font-weight="600" fill="var(--sl-color-text-accent, currentColor)">+Z</text><text x="56" y="124" font-size="14" fill="currentColor">A</text><text x="154" y="144" font-size="14" fill="currentColor">B</text><text x="130" y="72" font-size="14" fill="currentColor">C</text></svg>
<figcaption>Blender: A, B, C turn so that the normal points up.</figcaption>
</figure>
<figure style="margin: 0; flex: 1 1 12rem;">
<svg viewBox="40 34 150 146" role="img" aria-label="The same triangle after the axis swap, with its normal pointing down, minus Y" style="width: 100%; height: auto; max-width: 15rem;"><path d="M70,118 L142,136 L122,78 Z" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.5"/><path d="M89,132 L118,139 M118,139 l-7.8,2.2 M118,139 l-5.8,-5.6 M145,117 L137,94 M137,94 l6.1,5.3 M137,94 l-1.5,7.9 M100,84 L79,100 M79,100 l3.1,-7.4 M79,100 l8.0,-1.1 " fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.5"/><path d="M111,111 L111,173 M111,173 l-6,-9 M111,173 l6,-9" fill="none" stroke="var(--sl-color-orange-high, #c2410c)" stroke-width="3"/><text x="123" y="173" font-size="15" font-weight="600" fill="var(--sl-color-orange-high, #c2410c)">−Y</text><text x="56" y="124" font-size="14" fill="currentColor">A</text><text x="154" y="144" font-size="14" fill="currentColor">B</text><text x="130" y="72" font-size="14" fill="currentColor">C</text></svg>
<figcaption>Engine axes, same order: the normal now points down.</figcaption>
</figure>
<figure style="margin: 0; flex: 1 1 12rem;">
<svg viewBox="40 34 150 146" role="img" aria-label="The same triangle with B and C swapped, normal pointing up again, plus Y" style="width: 100%; height: auto; max-width: 15rem;"><path d="M70,118 L142,136 L122,78 Z" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.5"/><path d="M79,100 L100,84 M100,84 l-3.1,7.4 M100,84 l-8.0,1.1 M137,94 L145,117 M145,117 l-6.1,-5.3 M145,117 l1.5,-7.9 M118,139 L89,132 M89,132 l7.8,-2.2 M89,132 l5.8,5.6 " fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.5"/><path d="M111,111 L111,45 M111,45 l-6,9 M111,45 l6,9" fill="none" stroke="var(--sl-color-text-accent, currentColor)" stroke-width="3"/><text x="123" y="53" font-size="15" font-weight="600" fill="var(--sl-color-text-accent, currentColor)">+Y</text><text x="56" y="124" font-size="14" fill="currentColor">A</text><text x="154" y="144" font-size="14" fill="currentColor">C</text><text x="130" y="72" font-size="14" fill="currentColor">B</text></svg>
<figcaption>Engine axes, B and C swapped: up again.</figcaption>
</figure>
</div>

The exercise in pictures: the triangle never moves; only the axis names, then the order of its corners, change. Drawn for this page, no engine run.

**Next:** reproduce the coordinate exercise in [Blender for Planetary](../../blender-planetary/) and study [BRUTAL graphics](../../brutal-graphics/). The [Jezero public milestone](https://github.com/GuitarAlchemist/planetary-expeditions/blob/dad91bd99db3526300945b3837d0615024fa99f1/docs/first-milestone.md) illustrates the separate scientific method of checking missing terrain data. Neither source identifies an execution receipt for a Claude 3D Build or Science plugin; no plugin invocation is inferred and no private robot recordings or raw models are distributed.

## 2026-12-30 — Visual realism across worlds

**Question:** Can Mars and Earth studies make exploration vivid while preserving provenance? **Method:** compare historical renders and select rights-reviewed media. **Visual evidence/result:** [18-second Mars film and nine Gavarnie software views](../../demos/), not live gameplay. **Learning:** shape, color, scale and detail need independent assessment. **Next:** telescope/detail-level comparisons, seeded procedural stones, hybrid mesh/splat/RT variants and compact deployment, with native tests before claims.

<figure>
<video controls playsinline preload="none" poster="../../demos/planetary/planetary-historical-rtx-candor-poster.jpg" aria-label="Historical RTX rendering study of two Martian terrains, an 18-second silent camera-only film." width="1920" height="1080" style="width: 100%; height: auto;"><source src="../../demos/planetary/planetary-historical-rtx-pangboche-candor-18s.mp4" type="video/mp4" /></video>
<figcaption>The 18-second film named above: Pangboche on Olympus Mons, then Candor in Valles Marineris. Historical RTX study, camera only. <a href="../../demos/planetary/CREDITS.md">Credits</a>.</figcaption>
</figure>

<div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
<figure style="margin: 0; flex: 1 1 17rem;">
<img src="../../demos/planetary/journal/victoria-20261229-before.jpg" alt="The rim of Victoria crater as a smooth sandy slope" width="1194" height="671" loading="lazy" style="width: 100%; height: auto;" />
<figcaption>Victoria crater, before: the 1 m relief alone leaves the rim smooth.</figcaption>
</figure>
<figure style="margin: 0; flex: 1 1 17rem;">
<img src="../../demos/planetary/journal/victoria-20261229-after.jpg" alt="The same rim with broken rock layers and fallen debris" width="1194" height="671" loading="lazy" style="width: 100%; height: auto;" />
<figcaption>After, 29 December, same camera and light: invented rock layers, kept within 1 m of the measured ground.</figcaption>
</figure>
</div>

<div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
<figure style="margin: 0; flex: 1 1 17rem;">
<img src="../../demos/planetary/journal/gavarnie-20261230-before.jpg" alt="The Cirque de Gavarnie with strongly blue shaded cliffs" width="989" height="740" loading="lazy" style="width: 100%; height: auto;" />
<figcaption>Gavarnie, before: the shaded cliffs are too blue.</figcaption>
</figure>
<figure style="margin: 0; flex: 1 1 17rem;">
<img src="../../demos/planetary/journal/gavarnie-20261230-after.jpg" alt="The same view with greyer shade, closer to rock" width="989" height="740" loading="lazy" style="width: 100%; height: auto;" />
<figcaption>After, 30 December, same view and hour: shade corrected against a photograph of the same place.</figcaption>
</figure>
</div>

[Sources, rights and what is invented](../../demos/planetary/journal/CREDITS.md).

## 2026-12-30 — The collaborative research process

**Question:** How can agents and humans test ideas reliably? **Method:** domain work, pin inputs, compare baseline/variant, independent review. **Result:** [public Duet/Dots course](../../duet-dots/) documents a methodology; robot missions, hybrid variants and JEPA prediction remain distinct research lanes. **Learning:** evidence and responsibilities stay visible. **Next:** link verified experiments and public code; no deployment or plugin use without corresponding evidence.

## To verify

Native interactive sites, telescope, persistent procedural detail, GPU cost; simulated robot contact, perception, missions, learned model robustness; media rights and research tool execution.

## Open questions

How can shared rendering modules preserve each world's scientific data? What compact representations improve realism without compromising geometry, stability or cost? How can cooperation and education make research accessible without calling a prototype a validated product?
