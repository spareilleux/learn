---
title: "Topologie et modélisation"
sidebar:
  order: 3
---

## Concept

[Blender](https://docs.blender.org/manual/en/5.0/modeling/meshes/structure.html) — La topologie décrit les connexions, indépendamment de la silhouette. Des boucles bien placées facilitent édition et déformation ; triangles très fins et normales incohérentes posent problème. Un objet mécanique préfère souvent des chanfreins maîtrisés au lissage partout.

<img src="../../../blender-visuals/fr-03-topology.svg" alt="Schéma pédagogique original, pas une capture: Topologie et modélisation" loading="lazy">

*Schéma pédagogique original, pas une capture.*

## Pas à pas

1. Dupliquez le repère pour en faire un boîtier.
2. En édition, sélectionnez les arêtes extérieures et chanfreinez avec Ctrl+B, largeur modérée et 2 ou 3 segments.
3. Inspectez le contour.
4. Ajoutez une boucle (Ctrl+R) uniquement si la forme le nécessite.
5. Comparez ombrages plat/lissé, inspectez l'orientation, recalculez vers l'extérieur (Shift+N) sur ce boîtier fermé.
6. Préparez l'idée d'un proxy de collision distinct, sans prétendre à un essai physique.

## Exemple raisonné (attendu, non mesuré)

Pour un cube fermé, V−E+F = 8−12+6 = 2. Cette caractéristique d'Euler aide à contrôler une surface fermée de type sphère ; ce n'est pas une validation complète.

## Exercices

1. Augmenter les segments du chanfrein est-il toujours une bonne idée ?

<details>
<summary>Solution 1</summary>

Non : plus de géométrie coûte mémoire et temps image ; comparez les contours projetés.

</details>

2. Pourquoi vérifier l'orientation des faces ?

<details>
<summary>Solution 2</summary>

Une normale inversée peut fausser l'éclairage ou le rejet des faces arrière.

</details>

## Référence officielle

- [Topologie et modélisation](https://docs.blender.org/manual/en/5.0/modeling/meshes/structure.html)


[Retour à la mission](../) · [Leçon précédente](../02-transform/) · [Leçon suivante](../04-uv/)
