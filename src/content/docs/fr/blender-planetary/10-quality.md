---
title: "Une revue d'assets reproductible"
sidebar:
  order: 10
---

## Concept

[Blender](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) — On vise la qualité, pas seulement une belle image. L'autorité d'un asset comprend source, droits et version ; aspect, collision/physique et performance sont des preuves distinctes. Le film historique de Mars dans Planetary montre un rendu Vulkan réel caméra seule ; il ne prouve pas que Blender a produit chaque asset, le gameplay actuel ou le mouvement physique. Les neuf vues de Gavarnie sont une étude logicielle historique, pas RTX native. Le cours enseigne un flux original analogue et n'extrait pas les modèles du projet.

<img src="../../../blender-visuals/fr-10-quality.svg" alt="Schéma pédagogique original, pas une capture: Une revue d&apos;assets reproductible" loading="lazy">

*Schéma pédagogique original, pas une capture.*

## Pas à pas

1. Créez une fiche de remise : source (.blend), export (.glb), version Blender, auteur/licence, unités/axes, LOD, noms de clips et empreinte.
2. Figez caméra, lumière, résolution ; comparez A/B proche, lointain et au zoom.
3. Notez taille, triangles, mémoire au chargement et temps image seulement s'ils sont mesurés.
4. Marquez une preuve manquante NOT_RUN ; un relecteur indépendant accepte ou refuse selon le périmètre.
5. Gardez l'original et retour possible.
6. Pour le projet, comparez ensuite géométrie Blender et matériaux procéduraux Slang/Vulkan de BRUTAL ; Blender seul ne prouve pas la compatibilité native.

## Exemple raisonné (attendu, non mesuré)

Passer de 12 Mio à 6 Mio réduit le fichier de 50 %, sans preuve de gain VRAM ni parité d'aspect. Séparez les éléments de preuve.

## Exercices

1. Une image plus belle, mais zoom et animation cassés : accepter ?

<details>
<summary>Solution 1</summary>

Non si zoom et animation sont requis ; gardez l'asset précédent.

</details>

2. Que prouve un film historique caméra seule ?

<details>
<summary>Solution 2</summary>

Uniquement l'aspect rendu et observé par la caméra pour la configuration exacte, ni performance interactive, ni locomotion, ni science.

</details>

## Dans notre véritable flux de travail

[L'expérience publique de reconstruction du relief dans Blender](https://github.com/GuitarAlchemist/planetary-expeditions/blob/71c99e909db11be0bbab85086080ae379a1150c3/experiments/photo-decomposition/proto-sol3-render-blender.py) crée un maillage éditable à partir d'échantillons et une caméra approximativement calibrée avec lumière illustrative et matière neutre. Lisez le code : il distingue les données caméra/maillage de la lumière supposée. [L'expérience des robots fictifs](https://github.com/GuitarAlchemist/planetary-expeditions/blob/71c99e909db11be0bbab85086080ae379a1150c3/experiments/fictional-robots/README.md) documente plutôt création des pièces puis conversion évaluée pour le moteur. Deux flux distincts, même exigence de provenance et validation indépendante. Sources publiques épinglées lues, pas exécutées pour ce cours.

## Référence officielle

- [Une revue d'assets reproductible](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)


[Voir les démonstrations réelles du projet (captures historiques, crédits et périmètre propres)](../../demos/)

[Retour à la mission](../) · [Leçon précédente](../09-lod/) · [Journal](../journal/)
