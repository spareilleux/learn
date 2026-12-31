---
title: "Votre premier maillage"
sidebar:
  order: 1
---

## Concept

[Blender](https://docs.blender.org/manual/en/5.0/modeling/meshes/primitives.html) — Construisez un repère scientifique reconnaissable à l'échelle du mètre à partir d'un cube. Un sommet est un point, une arête joint deux sommets, une face délimite une surface. Un quadrilatère peut devenir deux triangles ; le lissage des normales ne change pas la silhouette.

<img src="../../../blender-visuals/fr-01-mesh.svg" alt="Schéma pédagogique original, pas une capture: Votre premier maillage" loading="lazy">

*Schéma pédagogique original, pas une capture.*

## Pas à pas

1. Ouvrez Blender, choisissez General et sauvegardez un nouveau fichier.
2. Passez en mode édition (Tab), sélectionnez la face supérieure, extrudez avec E puis réduisez la nouvelle face avec S.
3. Passez en fil de fer via Z → Wireframe.
4. Revenez en mode Solid.
5. Inspectez l'orientation des faces et comparez les ombrages plat et lissé en mode objet.
6. Sauvegardez une copie avant la suite.

## Exemple raisonné (attendu, non mesuré)

Un cube intact : 8 sommets, 12 arêtes, 6 quadrilatères, soit 12 triangles. L'extrusion ajoute de la géométrie ; le lissage n'en ajoute pas.

## Exercices

1. Pourquoi le lissage n'arrondit-il pas le contour ?

<details>
<summary>Solution 1</summary>

Les normales modifient l'éclairage, pas les positions.

</details>

2. Combien de triangles dans 5 quadrilatères ordinaires ?

<details>
<summary>Solution 2</summary>

10, si chaque quadrilatère est triangulé en deux.

</details>

## Référence officielle

- [Votre premier maillage](https://docs.blender.org/manual/en/5.0/modeling/meshes/primitives.html)


[Retour à la mission](../) · [Leçon suivante](../02-transform/)
