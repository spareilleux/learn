---
title: "4 - Vulkan, Slang et SPIR-V"
description: "Vulkan, Slang et SPIR-V"
sidebar:
  order: 4
---

## Concept

L'hôte fournit les ressources et commandes ; le pipeline graphique exécute les shaders selon une interface définie. [Vulkan](https://docs.vulkan.org/spec/latest/index.html) et [Slang](https://shader-slang.org/slang/user-guide/) rendent explicites points d'entrée et disposition des ressources. Validité SPIR-V, compatibilité ABI hôte et parité visuelle native sont distinctes.

## Exemple

Le shader de référence attend un buffer uniforme au set 0, binding 2. Le shader migré lit binding 3. Les deux compilent.

## Exercice

Expliquer la panne et préciser trois contrôles distincts.

<details>
<summary>Solution</summary>

Valider le module, vérifier par réflexion type/binding des descripteurs et disposition des matrices contre l'hôte, puis comparer les images réellement rendues aux mêmes caméra et entrées. Une transformation asymétrique détecte une matrice transposée ; la parité native reste un essai distinct.

</details>

## Pour approfondir

- [three.js](../../threejs/)

[Journal d'apprentissage](../journal/)
