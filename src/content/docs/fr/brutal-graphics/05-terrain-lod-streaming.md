---
title: "Tuiles de relief, LOD et streaming"
sidebar:
  order: 5
---

## Ce que tu vas apprendre

Grille d’altitudes contient pas, référentiel, datum vertical et masque absent. n×n postes forment (n−1)² cellules, généralement deux triangles chacune. Conserver hauteurs mesurées, aligner recouvrement dans repère local commun. Absence n’est pas zéro ; microdétail shader n’augmente pas résolution source.

<img src="../../../brutal-graphics-lab/fr/05.svg" alt="Schéma original, pas une capture moteur: Postes source → Tuile locale → LOD proche / loin → Couture → Bascule atomique" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principe et conception

LOD proche/moyen/loin : erreur géométrique explicite, limites et couture. Erreur projetée croît avec focale, diminue avec distance. Budget pixels et hystérésis évitent scintillement ; raccorder ou morpher bords. Jupe lointaine masque une fente mais n’est pas contact mesuré. Préparer tuiles vérifiées, basculer monde atomiquement, garder anciens buffers jusqu’à retraite.

## Cas public documenté

Import public Planetary extrait 512×512 postes HiRISE près de Jezero puis tuile sud partageant une ligne. Ancre/données invalides refusées. README Gavarnie distingue LiDAR IGN 1 m (majorité du site), Copernicus 30 m hors France, couture visible ; relief mesuré et détail illustratif.

## Miniature CPU originale (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
const int n=512;
Console.WriteLine($"posts={n*n}, triangles={2*(n-1)*(n-1)}");
Console.WriteLine($"shared edge={n}");
```

Sortie analytique attendue, non observée:

```text
posts=262144, triangles=522242
shared edge=512
```

## Exercice

Combien de triangles pour grille pleine 512×512 ? Pourquoi ne pas remplir trou avec zéro ?

<details>
<summary>Solution</summary>

522 242 triangles ; 512 postes sur arête commune. Zéro invente altitude et casse couture/contact. Vérifier masque et mesh réels.

</details>

## Sources primaires

- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)
- [Earth Expeditions public source](https://github.com/GuitarAlchemist/earth-expeditions)
- [USGS Mars 2020 HiRISE terrain mosaic](https://astrogeology.usgs.gov/search/map/mars_2020_terrain_relative_navigation_hirise_dtm_mosaic)

[Accueil du cours](../) · [Leçon suivante](../06-materials-shadows/)
