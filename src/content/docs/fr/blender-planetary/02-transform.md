---
title: "Coordonnées, échelle et origine"
sidebar:
  order: 2
---

## Concept

[Blender](https://docs.blender.org/manual/en/5.0/scene_layout/object/editing/apply.html) — Distinguez les points locaux du maillage, la transformation d'objet et les coordonnées du monde. L'origine est le pivot. Pour un objet simple sans parent : x_monde = translation + rotation × échelle × x_local. Un enfant hérite des transformations de son parent.

<img src="../../../blender-visuals/fr-02-transform.svg" alt="Schéma pédagogique original, pas une capture: Coordonnées, échelle et origine" loading="lazy">

*Schéma pédagogique original, pas une capture.*

## Pas à pas

1. Choisissez Metric et Unit Scale 1 dans les unités de scène.
2. Fixez les dimensions du repère à 1 × 0,5 × 0,5 m dans Item (N).
3. Déplacez-le de 2 m en X avec G X 2.
4. Tournez de 90° autour de Z avec R Z 90.
5. Annulez cette rotation ; en mode objet, Object → Apply → Scale sur le repère statique seulement.
6. Vérifiez dimensions et facteurs avant/après.
7. Gardez l'origine à la base pour le placement.

## Exemple raisonné (attendu, non mesuré)

Le point local (1,0,0) multiplié par 2 puis translaté de +3 en X devient (5,0,0), sans rotation ni parent.

## Exercices

1. Que change l'application de l'échelle d'un maillage statique ?

<details>
<summary>Solution 1</summary>

Les positions sont intégrées au maillage ; l'échelle d'objet redevient 1 sans changer l'apparence.

</details>

2. Pourquoi éviter d'appliquer les transformations à un rig animé sans contrôle ?

<details>
<summary>Solution 2</summary>

Animation, contraintes, pose de repos et parentage peuvent devenir incohérents.

</details>

## Référence officielle

- [Coordonnées, échelle et origine](https://docs.blender.org/manual/en/5.0/scene_layout/object/editing/apply.html)


[Retour à la mission](../) · [Leçon précédente](../01-mesh/) · [Leçon suivante](../03-topology/)
