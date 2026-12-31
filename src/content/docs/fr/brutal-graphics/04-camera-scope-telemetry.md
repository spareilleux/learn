---
title: "Caméra, lunette et télémétrie"
sidebar:
  order: 4
---

## Ce que tu vas apprendre

Caméra : pose monde, projection, ratio, stratégie near/far et propriétaire d’entrée. Une origine flottante locale préserve précision dans le grand monde sans déplacer joueur. Zoom réduit champ de vision ou suit modèle optique explicite, sans téléportation. Sauver/restaurer exactement la pose précédente.

<img src="../../../brutal-graphics-lab/fr/04.svg" alt="Schéma original, pas une capture moteur: Propriétaire → Pose caméra → Rayon monde → Hit / miss → HUD même frame" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principe et conception

Construire un rayon monde depuis direction de visée. Azimut, élévation et distance appartiennent au même rayon et à la même révision ; ciel seul donne distance inconnue. Lunette, carte, modal et véhicule se disputent clavier/molette : chaque événement une fois à son propriétaire, blocage si perte focus. Journaliser pose, mode, frame et horloge.

## Cas public documenté

README public Gavarnie décrit molette lunette, retour caméra exact, azimut/hauteur/distance du même rayon et distance inconnue vers ciel. Marche publique Planetary s’arrête aux bords/données absentes ; soleil/resize préservent position. Des descriptions, pas de nouveaux essais du cours.

## Miniature CPU originale (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
foreach(bool scope in new[]{false,true}) Console.WriteLine(scope?"scope":"map");
double? range=null;
Console.WriteLine(range.HasValue?"surface":"unknown range");
```

Sortie analytique attendue, non observée:

```text
map
scope
unknown range
```

## Exercice

Lunette active, carte visible : qui reçoit molette ? Aucun hit terrain : distance ?

<details>
<summary>Solution</summary>

Lunette seule ici ; jamais double zoom carte. Distance inconnue, ni zéro ni far clip. Pose périmée ou impact non lié ne prouve rien.

</details>

## Sources primaires

- [Earth Expeditions public source](https://github.com/GuitarAlchemist/earth-expeditions)
- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)
- [Khronos Vulkan swapchain tutorial](https://docs.vulkan.org/tutorial/latest/03_Drawing_a_triangle/01_Presentation/01_Swap_chain.html)

[Accueil du cours](../) · [Leçon suivante](../05-terrain-lod-streaming/)
