---
title: "Journal"
description: "Expériences et notes datées du cours."
sidebar:
  order: 99
---

## Progression

- [x] [Ton premier shader](../01-first-shader/)
- [x] [Sommets, fragments et interpolation](../02-triangle-pipeline/)
- [x] [Repères, matrices et normales](../03-spaces-and-transforms/)
- [x] [Textures, samplers et ABI des descripteurs](../04-resources-and-abi/)
- [x] [Lumière, couleurs et matériaux physiques](../05-light-and-materials/)
- [x] [Matériaux procéduraux, LOD et anticrénelage](../06-procedural-terrain/)
- [x] [Compute shaders et synchronisation](../07-compute-and-synchronization/)
- [x] [Raccorder les shaders à Vulkan sans risque](../08-vulkan-integration/)
- [x] [Migrer GLSL vers Slang en prouvant la parité](../09-migration-and-validation/)
- [x] [Projet final : un matériau de terrain reproductible](../10-terrain-capstone/)
- [x] Exemples compilés hors ligne et réflexion structurelle limitée
- [ ] Validateurs GLSL/SPIR-V autonomes et exécution GPU native

## Expériences

| Question | Hypothèse avant contrôle | Résultat | Verdict |
|---|---|---|---|
| Les deux langages compilent-ils hors ligne ? | Chaque stage choisi devrait compiler. | 24 stages/ABI positifs, 1 négatif ; voir reçu du code. | Confirmé pour ces fichiers. |
| Deux échantillonnages équivalents peuvent-ils exiger des layouts différents ? | Sampler séparé et combiné diffèrent. | Slang (1,0),(1,1) ; GLSL combiné (1,0). | Confirmé structurellement. |
| Une migration garantit-elle 60 FPS ? | Compilation insuffisante. | Aucun timestamp GPU. | Non mesuré. |

## 2026-12-30 - Laboratoire hors ligne et limites du compilateur vert

Dix leçons et exemples. Slang 2026.24.2 sous Windows compile 24 cas positifs ; l’identifiant volontairement inconnu est refusé avec E30015. Le premier essai révèle une limite du frontal GLSL : syntaxe sampler séparée refusée. Nous conservons le source pour un futur test glslang indépendant et ajoutons la variante combinée qui montre une différence de descripteurs. Le tableau 2D reflète une dimension tableau différente de la 2D simple. Le listing matrice diffère par opération : un test de résultat vertex inter-langage reste nécessaire. C’est une preuve source et structure binaire hors ligne, pas des pixels réels. Voir [code original et reçu](https://github.com/spareilleux/learn/tree/main/code/shader-programming).

Une migration distincte de rendu de terrain inspirée de paysages comme le cirque de Gavarnie motive de petites familles avec interfaces épinglées avant de juger l’image. Le cours utilise couleurs et géométries synthétiques ; aucune image de lieu, asset privé, benchmark ni opération non publiée n’est reproduite. La prochaine entrée consignera captures A/B/A indépendantes et timings réels seulement une fois obtenus.

## A vérifier

- glslangValidator et spirv-val autonomes ; source sampler séparé ; rejeu multi-OS.
- Modules Vulkan natifs, matrice, descripteurs, synchronisation, image et timing réel.
- A/B/A avec paramètres déterministes identiques ; qualité et performances.

## Questions ouvertes

- Quel hôte commun peut exercer tous les layouts sans inventer un deuxième renderer ?
- Quel seuil de différence d’image est pertinent pour chaque famille ?


## 2026-12-30 — Laboratoire visuel

Ajout de six étapes illustrées et d'un laboratoire navigateur hors ligne. Les illustrations proviennent de formes numériques simples, pas de captures Vulkan ni de mesures de terrain.

[Laboratoire interactif (sans installation)](../../../shader-lab/fr/)
