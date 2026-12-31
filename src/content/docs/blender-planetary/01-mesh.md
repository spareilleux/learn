---
title: "Your first mesh"
sidebar:
  order: 1
---

## Concept

[Blender](https://docs.blender.org/manual/en/5.0/modeling/meshes/primitives.html) — Build a recognizable 1 m-scale scientific marker from a cube. A vertex is a point; an edge joins two vertices; a face encloses area. A quad can be split into two triangles; shading may smooth normals without changing the silhouette.

<img src="../../blender-visuals/en-01-mesh.svg" alt="Original teaching diagram, not a screenshot: Your first mesh" loading="lazy">

*Original teaching diagram, not a screenshot.*

## Step by step

1. Open Blender, choose General and save a new file.
2. Switch to Edit Mode (Tab), select a top face, extrude with E, then scale the new face with S.
3. Toggle wireframe with Z → Wireframe.
4. Return to Solid.
5. Inspect face orientation and compare flat and smooth shading from Object Mode.
6. Save a second copy before editing further.

## Worked example (expected, not measured)

Count one untouched cube: 8 vertices, 12 edges, 6 quads, equivalent to 12 triangles. An extrusion adds geometry; smooth shading does not.

## Exercises

1. Why does smooth shading not round the outline?

<details>
<summary>Solution 1</summary>

Normals alter light response, not vertex positions.

</details>

2. How many triangles are represented by 5 ordinary quads?

<details>
<summary>Solution 2</summary>

10, provided each quad is triangulated into two.

</details>

## Official reference

- [Your first mesh](https://docs.blender.org/manual/en/5.0/modeling/meshes/primitives.html)


[Back to mission](../) · [Next lesson](../02-transform/)
