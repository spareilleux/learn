---
title: "Programmer les shaders avec Slang, GLSL et Vulkan - Mission"
description: "Le cours s’adresse à un développeur qui connaît les bases de la programmation (C#, Java, Rust, Go…) mais n’a jamais écrit de shader. Construis une petite étude de matériau en dix leçons : comprends ce qu’exécute le GPU, comment les paramètres arrivent de l’hôte et comment prouver la migration et le rendu. Aucun service payant ni moteur complet n’est requis hors ligne. Lis l’idée, déroule l’exemple, puis fais les deux exercices avant d’ouvrir les corrigés."
sidebar:
  label: Mission
  order: 0
---


## Ouvre le laboratoire visuel avant d'écrire le code

<img src="../../shader-lab/fr/step-3.svg" alt="La même sphère en aplat, couleurs de normales, lumière diffuse puis brillance." loading="lazy">

[Laboratoire interactif (sans installation)](../../shader-lab/fr/)

À essayer : compare la forme brute, les normales et la lumière diffuse ; tourne la lumière ; puis varie la rugosité de 0,1 à 0,9. Le contour doit rester identique. La texture modifie seulement la couleur.

*Démonstration illustrative CPU/navigateur. Ni image Vulkan native, ni mesure NASA, ni benchmark.*

:::note[Vérification]
Vérifié sous Windows avec Slang 2026.24.2 déjà présent : 24 contrôles positifs stages/bindings/images ciblées/local size et une erreur volontaire. Le GLSL est compilé par le frontal GLSL de Slang, pas glslangValidator autonome. Validation SPIR-V autonome, draws Vulkan natifs, chronométrage, rejeu Linux/macOS et hôte complet restent **à vérifier**. Les exercices numériques sont analytiques, pas des images mesurées. [Code et reçu](https://github.com/spareilleux/learn/tree/main/code/shader-programming).
:::

Le cours s’adresse à un développeur qui connaît les bases de la programmation (C#, Java, Rust, Go…) mais n’a jamais écrit de shader. Construis une petite étude de matériau en dix leçons : comprends ce qu’exécute le GPU, comment les paramètres arrivent de l’hôte et comment prouver la migration et le rendu. Aucun service payant ni moteur complet n’est requis hors ligne. Lis l’idée, déroule l’exemple, puis fais les deux exercices avant d’ouvrir les corrigés.

## Prérequis

Utilise un terminal et un éditeur sous Windows, Linux/WSL ou macOS ; installe un compilateur Slang de sa distribution officielle, Python 3 pour le contrôleur et éventuellement SDK Vulkan/glslangValidator/spirv-val autonomes. Vérifie les capacités de la carte pour le rendu natif. Un pilote compatible et un hôte sont nécessaires pour rendre ; sur macOS consulte MoltenVK. Rien ne s’installe automatiquement ici.

- [Slang GitHub releases](https://github.com/shader-slang/slang/releases)
- [Vulkan SDK](https://vulkan.lunarg.com/)
- [Python](https://www.python.org/downloads/)
- [MoltenVK](https://github.com/KhronosGroup/MoltenVK)

```sh
slangc -version
python check.py --slangc slangc
```

Utilise python3 sous Linux/macOS ou py -3 sous Windows si python n’est pas le nom de la commande. Les arguments optionnels --glslang et --spirv-val choisissent des outils autonomes déjà installés.

## À la fin de ce cours, je saurai

- Expliquer le pipeline graphique : vertex, rasterizer, fragment, attachment et compute.
- Compiler GLSL/Slang en SPIR-V, inspecter stages, interfaces et descripteurs.
- Appliquer transformations, lumière linéaire, échantillonnage et détail adapté aux dérivées.
- Raccorder descripteurs, pipelines, barrières et durées de vie dans un hôte Vulkan.
- Concevoir une migration réversible aux contrôles indépendants compile, ABI, image et temps GPU.

## Plan

| # | Leçon | Objectif |
|---|---|---|
| 1 | [Ton premier shader](01-first-shader/) | Compiler un shader de fragments sans carte graphique. |
| 2 | [Sommets, fragments et interpolation](02-triangle-pipeline/) | Imagine un triangle : trois invocations vertex produisent positions et couleurs ; le rasterizer crée des fragments ; chaque invocation fragment lit les valeurs interpolées. |
| 3 | [Repères, matrices et normales](03-spaces-and-transforms/) | Un maillage commence dans le repère objet. L’hôte fournit la transformation modèle/vue/projection et le shader transmet les coordonnées clip au rasterizer. |
| 4 | [Textures, samplers et ABI des descripteurs](04-resources-and-abi/) | L’application lie les données plutôt que de recopier chaque pixel dans le shader. Le shader décrit l’accès ; Vulkan décrit l’objet mémoire et le type de descripteur qui occupent le slot. |
| 5 | [Lumière, couleurs et matériaux physiques](05-light-and-materials/) | La même pierre change entre l’aube et midi. La géométrie décrit la surface, l’albédo la réflectance diffuse et l’éclairage ce qui atteint la caméra. |
| 6 | [Matériaux procéduraux, LOD et anticrénelage](06-procedural-terrain/) | Un terrain peut paraître riche sans gigaoctets de textures. Détail matériel et relief géométrique sont distincts : une bande de couleur ne devient ni obstacle ni roche mesurée. |
| 7 | [Compute shaders et synchronisation](07-compute-and-synchronization/) | Les compute shaders transforment des données sans passer par le rasterizer graphique. Un workgroup regroupe des invocations, chacune ayant son identifiant de dispatch. |
| 8 | [Raccorder les shaders à Vulkan sans risque](08-vulkan-integration/) | Un module compilé n’est qu’un ingrédient. L’application hôte possède device, descripteurs, layouts, pipeline, attachments, buffers de commandes et synchronisation. |
| 9 | [Migrer GLSL vers Slang en prouvant la parité](09-migration-and-validation/) | Conserve une référence GLSL lisible, puis porte un matériau ou une famille de shaders à la fois. Slang facilite types réutilisables, modules et réflexion, mais ne garantit pas automatiquement la même image. |
| 10 | [Projet final : un matériau de terrain reproductible](10-terrain-capstone/) | Construis un petit laboratoire de matériau bilingue shader : distingue maillage connu et matériau procédural, valide les interfaces hors ligne et conçois un vrai test natif sans prétendre l’avoir exécuté. |
| - | [Journal](journal/) | |

## Ressources

- [Slang documentation](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/01-get-started.html)
- [Khronos Vulkan documentation](https://docs.vulkan.org/)
- [Vulkan registry](https://registry.khronos.org/vulkan/)
- [glslang](https://github.com/KhronosGroup/glslang)
- [SPIR-V Tools](https://github.com/KhronosGroup/SPIRV-Tools)
