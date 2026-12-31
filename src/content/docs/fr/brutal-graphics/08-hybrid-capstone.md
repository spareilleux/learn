---
title: "Meshes, Gaussian splats et capstone de recherche"
sidebar:
  order: 8
---

## Ce que tu vas apprendre

Mesh apporte topologie, surfaces, profondeur, géométrie stable et proxy collision. Gaussian splats : primitives souples de radiance dépendante vue, observées ou synthétisées. Hybride peut rasteriser splats primaires et profondeur mesh puis tracer rayons secondaires. Échantillon Vulkan NVIDIA documente ces variantes ; référence recherche, pas implementation BRUTAL/Planetary livrée.

<img src="../../../brutal-graphics-lab/fr/08.svg" alt="Schéma original, pas une capture moteur: Mesh / profondeur → Splat / microdétail → Composite → A / B / A → Taille + qualité + temps" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principe et conception

Fixer propriétaire profondeur, transparence, tri, lumière, vecteurs de mouvement, stabilité temporelle. Garder mesh seul en référence ; détail IA jamais autorité collision. Micro-modèle appris demande données couplées calibrées, empreinte physique, vues réservées et droits ; comparer baseline analytique, séparation apprentissage/test figée. Mesurer octets, VRAM, temps GPU, erreur image, scintillement et localité séparément.

## Cas public documenté

Capstone proposé : mesh synthétique avec trois blocs, caméra/lumière fixes, coupon Gaussian/matériau optionnel. Pinner source/recette ; OFF0/OFF1/A puis un B et C ; vérifier pose, restauration exacte, différence significative localisée. Vraie preuve RTX avant revendication native. Jezero transféré vers Gavarnie, Colossus architecture source seulement ; aucun asset privé ni essai effectué.

## Miniature CPU originale (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
int baselineBytes=1000,candidateBytes=500;
int outside=0,insideMeaningful=7;bool restored=true;
Console.WriteLine($"size reduction={(baselineBytes-candidateBytes)*100/baselineBytes}%");
Console.WriteLine(restored&&outside==0&&insideMeaningful>=8?"coupon PASS":"coupon HOLD");
```

Sortie analytique attendue, non observée:

```text
size reduction=50%
coupon HOLD
```

## Exercice

1000→500 octets, restauration exacte, zéro changement extérieur, sept changements intérieurs significatifs (minimum synthétique huit) : succès ?

<details>
<summary>Solution</summary>

Réduction 50% du payload miniature seulement ; coupon HOLD. Ni taille ni calcul CPU ne prouvent qualité/vitesse GPU. Séparer droits, preuve, déploiement.

</details>

## Sources primaires

- [NVIDIA Vulkan hybrid Gaussian renderer](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/hybrid_rendering_3d_gaussians/)
- [NVIDIA hybrid lighting/shadows](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/lighting_and_shadows/)
- [NVIDIA renderer pipeline guide](https://nvpro-samples.github.io/vk_gaussian_splatting/user-guides/renderer-pipelines/)
- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)
- [Earth Expeditions public source](https://github.com/GuitarAlchemist/earth-expeditions)
- [GA BRUTAL source evaluation](https://github.com/GuitarAlchemist/ga-brutal)

[Accueil du cours](../)
