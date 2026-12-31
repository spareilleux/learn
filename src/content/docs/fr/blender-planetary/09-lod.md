---
title: "Niveaux de détail et budget d'assets"
sidebar:
  order: 9
---

## Concept

[Blender](https://docs.blender.org/manual/en/5.0/modeling/modifiers/generate/decimate.html) — Un LOD est une représentation choisie selon le détail visible. Decimate réduit la complexité mais peut abîmer contour et articulations. La taille à l'écran dépend du champ de vision, pas juste de la distance. Conservez géométrie de collision et relief autoritaires séparés.

<img src="../../../blender-visuals/fr-09-lod.svg" alt="Schéma pédagogique original, pas une capture: Niveaux de détail et budget d&apos;assets" loading="lazy">

*Schéma pédagogique original, pas une capture.*

## Pas à pas

1. Dupliquez une roche pédagogique statique : partez d'une Icosphere, déplacez plusieurs sommets, sauvegardez LOD0.
2. Dupliquez LOD1 avec Decimate Collapse ratio 0.5 ; dupliquez LOD2 depuis LOD0 avec 0.2 (pas cumulés).
3. Comparez fil de fer et silhouette aux mêmes caméras proche/lointaine, comptez les triangles évalués, exportez après revue.
4. Vérifiez UV et normales.
5. Testez le zoom : le télescope peut révéler les défauts d'un maillage lointain.

## Exemple raisonné (attendu, non mesuré)

Image hauteur 1080 et FOV vertical 60° : f≈935 pixels. Un détail de 0,5 m à 20 m de profondeur se projette à 935×0,5/20≈23,4 px près de l'axe optique ; à 40 m ≈11,7 px. Approximation sténopé illustrative, pas une mesure de performance.

## Exercices

1. Au zoom, une roche lointaine peut-elle nécessiter un LOD élevé ?

<details>
<summary>Solution 1</summary>

Oui : FOV plus étroit augmente l'empreinte projetée.

</details>

2. Pourquoi ne pas décimer le relief mesuré en place ?

<details>
<summary>Solution 2</summary>

Préservez la géométrie mesurée ; dérivez une copie visuelle contrôlée indépendamment.

</details>

## Référence officielle

- [Niveaux de détail et budget d'assets](https://docs.blender.org/manual/en/5.0/modeling/modifiers/generate/decimate.html)


[Retour à la mission](../) · [Leçon précédente](../08-gltf/) · [Leçon suivante](../10-quality/)
