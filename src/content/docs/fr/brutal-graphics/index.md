---
title: "BRUTAL pour les développeurs 3D"
description: "Construire sa pile de rendu Vulkan C#"
sidebar:
  order: 0
---

Mission : concevoir une application de terrain, de la propriété des ressources à la recherche graphique reproductible. Chaque leçon part d’une technique publique réelle, explique ses limites, montre un schéma original et un petit programme C# synthétique, puis propose un exercice. Le projet final conçoit un essai hybride ; ce n’est pas une fonction déjà livrée.

<img src="../../brutal-graphics-lab/fr/01.svg" alt="BRUTAL pour les développeurs 3D" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Ce que les preuves nous apprennent

L’import public Planetary utilise petite tuile et voisin sud ; Gavarnie public distingue relief mesuré et aspect illustratif. Important : beau rendu, géométrie valide, autorité collision et temps GPU sont des preuves différentes. Comprendre durée de vie, provenance, LOD, optique, lumière et A/B/A avant recherche hybride.

:::note[État de vérification]
Cours SOURCE_READ / NOT_RUN : huit miniatures C# originales CPU avec sorties attendues calculées à la main ; aucun exécutable BRUTAL, périphérique Vulkan, compilateur shader, GPU natif, modèle IA, Blood/Rattle ou benchmark lancé. Schémas illustratifs, pas captures. Documentation publique liée, distincte d’une implémentation.
:::

## Prérequis

Bases C#, vecteurs, matrices, graphisme élémentaire. Commencer par C# si nécessaire ; Slang/GLSL et Gaussian splatting ont leurs cours visuels. README officiel BRUTAL décrit .NET 10 et Vulkan 1.3 ; apps publiques Planetary/Earth utilisent .NET 11. Employer un SDK et une version de paquet/exemple revus, sans supposer que les builds privés correspondent.

Cours liés : [C# débutant](../csharp-beginner/), [Shaders](../shader-programming/), [Gaussian splatting](../gaussian-splatting/).

## Plan du cours

| # | Plan du cours |
| --- | --- |
| 1 | [Framework, moteur et propriétaire de frame](01-framework-and-frame/) |
| 2 | [Import des assets et conventions de maillage](02-meshes-and-assets/) |
| 3 | [Géométrie composable : briques de type Lego](03-lego-composition/) |
| 4 | [Caméra, lunette et télémétrie](04-camera-scope-telemetry/) |
| 5 | [Tuiles de relief, LOD et streaming](05-terrain-lod-streaming/) |
| 6 | [Matériaux, ombres et atmosphère](06-materials-shadows/) |
| 7 | [Profilage GPU et diagnostic reproductible](07-gpu-diagnostics/) |
| 8 | [Meshes, Gaussian splats et capstone de recherche](08-hybrid-capstone/) |

[Journal de progression](journal/)

## Source et droits

BRUTAL copyright (c) 2024 Ahwoo Limited. Voir la BRUTAL License v1.0 fondée sur MIT, sans prétendre MIT seul ni approbation OSI. Pour distribuer un produit, vérifier licence exacte, logo, notices et obligations tierces. Cours = texte, schémas et exercices C# originaux, sans SDK BRUTAL, binaire, logo, code recopié, modèles ni cartes. Dépôt visible ne signifie pas redistribution des assets ; Earth Expeditions indique aucune licence choisie pour son propre code.

- [BRUTAL upstream source](https://github.com/ahwootech/BRUTAL) · [License](https://github.com/ahwootech/BRUTAL/blob/main/LICENSE.txt) · [NOTICE](https://github.com/ahwootech/BRUTAL/blob/main/NOTICE.txt)
- [Planetary third-party notices](https://github.com/GuitarAlchemist/planetary-expeditions/blob/main/THIRD_PARTY.md) · [Earth third-party notices](https://github.com/GuitarAlchemist/earth-expeditions/blob/main/THIRD_PARTY.md)
- [Original course source](https://github.com/spareilleux/learn/tree/main/code/brutal-graphics) (once published).

- [Journal du projet Planetary](../planetary-expeditions/journal/)
