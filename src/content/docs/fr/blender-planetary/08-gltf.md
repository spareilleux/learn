---
title: "Exporter glTF et contrôler"
sidebar:
  order: 8
---

## Concept

[Blender](https://docs.blender.org/manual/en/5.0/addons/import_export/scene_gltf2.html) — glTF est un format d'échange pour moteur : un .gltf JSON peut référencer buffers et images externes ; un .glb réunit JSON et données binaires. Système direct, mètres, Y vers le haut ; Blender utilise Z vers le haut. Laissez l'exporteur convertir puis vérifiez les axes de destination.

<img src="../../../blender-visuals/fr-08-gltf.svg" alt="Schéma pédagogique original, pas une capture: Exporter glTF et contrôler" loading="lazy">

*Schéma pédagogique original, pas une capture.*

## Pas à pas

1. Sauvegardez une nouvelle copie.
2. Sélectionnez repère et démonstrateur, File → Export → glTF 2.0.
3. Choisissez GLB, objets sélectionnés, matériaux et animations voulus.
4. Conservez le .blend source.
5. Dans un fichier Blender neuf, importez le GLB ; contrôlez échelle, orientation, normales, matériaux, nom et durée du clip.
6. Utilisez le validateur Khronos s'il est disponible ; validité ne signifie pas compatibilité moteur.
7. Conservez notices et empreintes.

## Exemple raisonné (attendu, non mesuré)

Un modèle lissé peut exporter plus de sommets : coutures UV, normales discontinues ou limites de matériaux nécessitent parfois des attributs séparés. Le nombre de sommets éditeur n'est pas nécessairement celui des accessors glTF.

## Exercices

1. glTF exporte-t-il tous les nœuds procéduraux et contraintes ?

<details>
<summary>Solution 1</summary>

Non ; bakez les cartes et actions compatibles puis vérifiez l'aller-retour.

</details>

2. Un repère d'un mètre s'importe à 100 m : que faire ?

<details>
<summary>Solution 2</summary>

Refusez le candidat, vérifiez unités et conversions ; ne compensez pas deux fois.

</details>

## Référence officielle

- [Exporter glTF et contrôler](https://docs.blender.org/manual/en/5.0/addons/import_export/scene_gltf2.html)

- [Khronos glTF Validator](https://github.com/KhronosGroup/glTF-Validator)
- [glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)


[Retour à la mission](../) · [Leçon précédente](../07-animation/) · [Leçon suivante](../09-lod/)
