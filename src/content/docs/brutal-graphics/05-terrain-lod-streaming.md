---
title: "Terrain tiles, LOD and streaming"
sidebar:
  order: 5
---

## What you will learn

A height grid records sample spacing, coordinate reference, vertical datum and no-data mask. n×n posts form (n−1)² cells, typically two triangles each. Preserve measured heights and align overlap in common local frame. No-data is not a zero elevation; shader microdetail does not raise source resolution.

<img src="../../brutal-graphics-lab/en/05.svg" alt="Original diagram, not engine screenshot: Source posts → Local tile → Near / far LOD → Seam → Atomic switch" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principle and design

Near/mid/far LOD uses explicit geometric error, bounds and seam policy. Projected error rises with focal length and falls with distance. Pixel budget and hysteresis prevent flicker; stitch/morph edges. A distant skirt may hide cracks but is not measured contact. Stage verified tiles, atomically switch world and retain old buffers until retired.

## Public project case

Planetary public importer extracts 512×512 HiRISE posts near Jezero and a south tile sharing one row. Invalid anchor/no-data refused. Gavarnie public README distinguishes IGN LiDAR 1 m (most of site) and Copernicus 30 m outside France, visible seam; measured relief versus illustrative details.

## Original CPU miniature (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
const int n=512;
Console.WriteLine($"posts={n*n}, triangles={2*(n-1)*(n-1)}");
Console.WriteLine($"shared edge={n}");
```

Expected analytical output, not observed:

```text
posts=262144, triangles=522242
shared edge=512
```

## Exercise

Compute triangles for full 512×512 grid. Why not fill a missing sample with zero?

<details>
<summary>Solution</summary>

522,242 triangles; 512 shared edge posts. Zero invents elevation and can break seams/contact. Validate actual mask and mesh.

</details>

## Primary sources

- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)
- [Earth Expeditions public source](https://github.com/GuitarAlchemist/earth-expeditions)
- [USGS Mars 2020 HiRISE terrain mosaic](https://astrogeology.usgs.gov/search/map/mars_2020_terrain_relative_navigation_hirise_dtm_mosaic)

[Course start](../) · [Next lesson](../06-materials-shadows/)
