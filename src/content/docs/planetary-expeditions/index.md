---
title: "Planetary Expeditions - Product and vision"
description: A project for exploring real planetary landscapes, robotic missions and imagined future outposts through scientific data, interactive graphics and collaborative AI.
sidebar:
  order: 0
---

[Watch the historical terrain rendering study](../demos/#planetary-expeditions) · [Explore the public source repository](https://github.com/GuitarAlchemist/planetary-expeditions)

## Explore the showcase

Planetary Expeditions aims to bridge today’s uncertainties and constructive futures made possible through cooperation.

- [How it is made](how-its-made/)
- [Worlds and robots](worlds-and-robots/)
- [Rendering, shaders and scientific research](rendering-and-research/)
- [AI, evaluation and collaborative production](ai-and-collaboration/)
- [Project journal](journal/)
- [Historical demonstrations](../demos/)

## What if a planetary map became a world to explore?

From an orbital map, choose a place on Mars, descend to the ground, look toward the horizon, then take a walk or inspect the terrain through a telescope. Switch to a robot to investigate a feature; return to a future outpost to compare observations and plan the next expedition. That is the vision behind Planetary Expeditions.

The ambition is not to make another red desert. It is to make Earth observation, planetary science, computer graphics, robotics and software engineering come together in an experience that encourages curiosity. The project is an evolving research and learning laboratory, rather than a finished commercial game or a certified simulator.

## One planet, many landscapes

Jezero is the first expedition. The longer-term atlas would bring distinct landscapes together: the plains near the Viking and Pathfinder missions, Gusev (Spirit), Meridiani/Eagle and Victoria (Opportunity), Gale (Curiosity), Phoenix and InSight, the canyons of Valles Marineris, and the Olympus Mons region.

Instead of reusing one generic terrain, the aim is to preserve each site's scale, horizon and character. An orbit-to-ground transition, free walking, site selection and a telescope would help reveal differences at many scales. Not every named location is publicly playable; the list describes the wider exploration program.

The public source documents a small Jezero ground prototype using a terrain tile near Perseverance's historical landing reference. Its [first milestone](https://github.com/GuitarAlchemist/planetary-expeditions/blob/main/docs/first-milestone.md) explains coordinate checks, ground-level previews, neighboring tiles, shadows and what remains unverified. The [NASA Perseverance location map](https://science.nasa.gov/mission/mars-2020-perseverance/location-map/) is another reference; the project does not track the rover live.

## From Jezero to a future outpost

Imagine a base where robots survey the terrain before people arrive, transport scientific samples and supplies, return for energy, and help investigate geological questions. An educational mission could ask the explorer to compare evidence for competing interpretations of a rock formation, rather than simply collect a token.

Rovers, rotorcraft and more experimental robot forms (legged, articulated or wheeled) open different navigation and contact challenges. The objective is to explore how locomotion, sensors and planning behave in software simulations, with explicit limitations. No robot shown or described here is certified for physical deployment, and successful virtual tests are not evidence of the real-world engineering performance of a robot.

Orbiting stations and possible staging points near Phobos and Deimos are a further design direction: how might an expedition connect surface operations, travel, habitation and science? These are imagined architectural and simulation concepts, not deployed facilities, flight-ready vehicles or validated engineering plans.

A separate private web research prototype explores a non-combat, turn-based expedition across 37 cells and four challenges: gather a clue, preserve a memory of Ingenuity, collect samples across four terrain types, and seek shelter during a storm. This game concept is not integrated into the public BRUTAL application. Its scope can grow from base to colony and then orbit only as each stage is tested.

## Research milestones, not release dates

The research advances in stages, with evidence between them:

1. Preserve measured terrain and credits; compare rendering studies at matched viewpoints, and qualify visual quality and performance separately.
2. Validate an interactive Jezero expedition and repeatable simulation/robot tests, with human review and explicit limits.
3. Expand the atlas site by site, then evaluate the outpost and colony gameplay as separate, bounded experiments.
4. Explore orbital architecture and deeper collaboration between agents, robots and learners; connect the results to educational material.

Public distribution remains subject to rights, safety and release review. These are research gates, not promised dates.

## How it is made

[How it is made](how-its-made/)

## What you can inspect today

| Evidence level | What it means here |
|---|---|
| Public source and documentation | The small Jezero terrain prototype, documented import and verification process, and code to study. |
| Historical rendered clip | The reviewed 18-second, silent Pangboche/Candor camera-only study linked above. |
| Research prototype | Private gameplay and broader robot or rendering experiments under evaluation, not a publicly playable or integrated release. |
| Vision | Open-world exploration and telescope, future outposts, orbital concepts, deeper robotics and collaborative AI. |

Learn is the educational counterpart: study graphics primitives, shaders, scientific data handling, reproducible tests and AI-assisted engineering before moving to more advanced simulation questions. Start from the public material; reproduce a small experiment; report what worked and what did not.

## Sources, credits and scope

- [Public Planetary Expeditions repository and terrain prototype](https://github.com/GuitarAlchemist/planetary-expeditions).
- [Public first milestone and verification limits](https://github.com/GuitarAlchemist/planetary-expeditions/blob/main/docs/first-milestone.md).
- [Complete attribution for the historical demonstration](../demos/planetary/CREDITS.md).
- [Third-party notices and distribution constraints](https://github.com/GuitarAlchemist/planetary-expeditions/blob/main/THIRD_PARTY.md).

The historical demonstration credits NASA/JPL-Caltech/University of Arizona, USGS, NASA/GSFC and NASA/JPL-Caltech/MSSS as specified in its full attribution. BRUTAL is Copyright (c) 2024 Ahwoo Limited, under BRUTAL License v1.0. No raw terrain, rover models, application installer or other assets are offered on this page; distribution rights for a playable release are not claimed. No endorsement by NASA or the other named organizations is implied.
