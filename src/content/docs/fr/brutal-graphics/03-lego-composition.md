---
title: "Géométrie composable : briques de type Lego"
sidebar:
  order: 3
---

## Ce que tu vas apprendre

Penser recettes géométriques réutilisables, pas assets monolithiques. Une brique définit limites locales, matériau, attaches, paramètres déterministes et identité de mesh. Composer parent/enfant dans une convention documentée. Rotation et échelle ne commutent pas ; exercice limité aux translations. Type Lego désigne un patron, pas produits ni assets de la marque LEGO.

<img src="../../../brutal-graphics-lab/fr/03.svg" alt="Schéma original, pas une capture moteur: Recette → Transform locale → Transform parent → Instance → Mesh / proxy" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principe et conception

Séparer placement et géométrie dépendante de la vue : instances partagent mesh, chacun porte transform et variation de matériau. IDs sémantiques stables entre LOD ; cache par recette/version/paramètres, pas nom. Mesh simplifié ne donne pas autorité collision. Distinguer positions mesurées et détail procédural.

## Cas public documenté

L’évaluation source GA BRUTAL décrit bibliothèque et CLI F# Lego référencés par HallSlice et Colossus. Extraction source ne prouve ni RTX récent ni déploiement. Renderer public Planetary adapté de HallSlice. Aucun code privé ni asset exclu copié.

## Miniature CPU originale (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
var pieces=new[]{(localX:2,parentX:10),(localX:-1,parentX:10)};
foreach(var p in pieces) Console.WriteLine(p.localX+p.parentX);
```

Sortie analytique attendue, non observée:

```text
12
9
```

## Exercice

Parent X=10, offsets 2 et -1 : positions monde ? Avec rotation, addition suffit ?

<details>
<summary>Solution</summary>

12 et 9. Avec rotation transformer position locale selon rotation parente avant translation ; tester point asymétrique.

</details>

## Sources primaires

- [GA BRUTAL source evaluation](https://github.com/GuitarAlchemist/ga-brutal)
- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)
- [BRUTAL upstream framework](https://github.com/ahwootech/BRUTAL)

[Accueil du cours](../) · [Leçon suivante](../04-camera-scope-telemetry/)
