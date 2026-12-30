---
title: "5 - Rendu, niveaux de détail et compression"
description: "Rendu, niveaux de détail et compression"
sidebar:
  order: 5
---

## Concept

La géométrie fournit une structure mesurable ; rastérisation, ray tracing et Gaussian splats répondent à des coûts visuels différents. Mipmaps et LOD choisissent l'échantillonnage et le détail adaptés. La compression sans perte préserve les octets sans garantir une réduction de mémoire GPU.

## Exemple

Une tuile occupe 64 Mo brute, 12 Mo compressée ou provient d'une recette de 1 Mo générant une tuile différente de 64 Mo. Voir le [rendu hybride gaussien](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/hybrid_rendering_3d_gaussians/) et [Zstandard](https://meta.github.io/zstd/).

## Exercice

Quelle taille compte au téléchargement, chargement et rendu ? Identifier un artefact LOD et son test.

<details>
<summary>Solution</summary>

Mesurer séparément octets du paquet, temps de décompression, pic de résidence et erreur visuelle. Une recette n'est sans perte que si les octets reconstruits correspondent ; une couture visible exige une comparaison près/loin de caméra fixe. Distinguer la géométrie de contact de l'approximation visuelle.

</details>

## Pour approfondir

- [three.js](../../threejs/)

[Journal d'apprentissage](../journal/)
