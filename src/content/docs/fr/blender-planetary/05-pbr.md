---
title: "Matériaux et PBR"
sidebar:
  order: 5
---

## Concept

[Blender](https://docs.blender.org/manual/en/5.0/render/shader_nodes/shader/principled.html) — Le rendu physiquement basé décrit l'interaction entre lumière et surface. Base Color n'est pas un éclairage précalculé ; Metallic sépare réponses diélectrique et métallique ; Roughness règle la largeur des reflets. Une carte de normales tangentielle change l'orientation apparente, pas la silhouette.

<img src="../../../blender-visuals/fr-05-pbr.svg" alt="Schéma pédagogique original, pas une capture: Matériaux et PBR" loading="lazy">

*Schéma pédagogique original, pas une capture.*

## Pas à pas

1. Dans Shading, créez deux matériaux Principled BSDF.
2. Peinture poussiéreuse : Metallic 0, Roughness 0,8 ; métal nu : Metallic 1, Roughness 0,25.
3. Gardez la même lumière, comparez les reflets.
4. Reliez Image Texture à Base Color en sRGB pour la couleur ; données de rugosité, métal et normales en Non-Color.
5. Passez la texture normale par un nœud Normal Map.
6. Les nœuds procéduraux peuvent nécessiter un bake pour glTF ; tout shader Blender n'est pas transférable.

## Exemple raisonné (attendu, non mesuré)

Valeurs pédagogiques, pas matériaux mesurés. Dans la texture métallique-rugosité glTF standard, G code rugosité et B métal, données linéaires.

## Exercices

1. Quel matériau donne un reflet plus large à lumière identique ?

<details>
<summary>Solution 1</summary>

La rugosité supérieure, toutes choses égales.

</details>

2. Une carte de normales remplace-t-elle géométrie et collisions ?

<details>
<summary>Solution 2</summary>

Non, elle modifie seulement la normale d'ombrage.

</details>

## Dans notre véritable flux de travail

Le [source public du bake Jezero](https://github.com/GuitarAlchemist/planetary-expeditions/blob/71c99e909db11be0bbab85086080ae379a1150c3/experiments/jezero-pilot/bake/bake-jezero-soil.py) utilise le bruit Blender, une graine fixe, des niveaux mip et des sorties couleur/données séparées. Les [notes Body-PBR](https://github.com/GuitarAlchemist/planetary-expeditions/blob/71c99e909db11be0bbab85086080ae379a1150c3/experiments/body-pbr/README.md) décrivent un bake hors ligne et des contrôles contre un GLB source précis, au statut HOLD, avec données brutes locales. L'édition Blender et le shader Vulkan sont des étapes distinctes. Ne téléchargez pas de modèles NASA pour l'exercice.

## Référence officielle

- [Matériaux et PBR](https://docs.blender.org/manual/en/5.0/render/shader_nodes/shader/principled.html)


[Retour à la mission](../) · [Leçon précédente](../04-uv/) · [Leçon suivante](../06-rig/)
