---
title: "Raccorder les shaders à Vulkan sans risque"
description: "Un module compilé n’est qu’un ingrédient. L’application hôte possède device, descripteurs, layouts, pipeline, attachments, buffers de commandes et synchronisation."
sidebar:
  order: 8
---


## Ce que font l'hôte et le GPU

<img src="../../../shader-lab/fr/step-5.svg" alt="Les données hôte traversent le shader vertex, le rasterizer et le shader fragment avant l&#x27;image." loading="lazy">

Un fichier compilé n'est pas une image. Les liaisons de l'hôte et les étapes GPU sont deux responsabilités distinctes.

*Démonstration illustrative CPU/navigateur. Ni image Vulkan native, ni mesure NASA, ni benchmark.*

[Laboratoire interactif (sans installation)](../../../shader-lab/fr/)

Un module compilé n’est qu’un ingrédient. L’application hôte possède device, descripteurs, layouts, pipeline, attachments, buffers de commandes et synchronisation.

## L’idée

Suis cet ordre dans une vraie application Vulkan existante : (1) sélection device/queue/features ; (2) images/buffers, mémoire, vues/sampler ; (3) layouts des descripteurs et pipeline layout ; (4) compile et reflète la source, crée modules et pipeline compatibles formats d’attachments/sample count et vertex layout ; (5) enregistre, viewport/scissor, bind, draw ou dispatch ; (6) synchronise, soumets et présente/lis ; (7) retire les anciennes ressources seulement après leur dernier usage GPU. Valide chaque erreur. C’est un exercice d’intégration, pas un hôte Vulkan complet exécutable.

## Exemple expliqué

Pour le shader image/sampler séparés, crée deux bindings de descriptorCount=1, stageFlags=FRAGMENT ; utilise l’indice set 1 dans le pipeline layout (set 0 peut être vide). Rends l’image téléversée lisible via dépendance transfer-write→fragment-read et layouts appropriés avant échantillonnage. Le pipeline contient aussi vertex input, assembly, multisampling, depth/stencil et blending. Si une création échoue, conserve l’ancien pipeline et libère les nouvelles allocations partielles dans l’ordre des dépendances ; ne détruis pas les ressources utilisées par des commandes en vol.

```text
create resources -> descriptor layouts -> pipeline layout -> shader modules
create graphics pipeline -> record -> submit -> fence/present
retire old resources after the last GPU use
```

## Vérification

Portée : compilation hors ligne et contrôles ABI structurels, aucune exécution GPU native. Les commandes ci-dessous partent du dossier code/shader-programming.

```sh
python check.py --slangc slangc
```

## Exercices

**1.** Quand détruire l’ancien pipeline après rechargement ?

<details>
<summary>Solution</summary>

Après retraite ou abandon approprié des command buffers qui le référencent et fin des travaux GPU soumis ; utilise le cycle fence/propriétaire exact de l’hôte. Compiler le nouveau pipeline n’autorise pas la destruction.

</details>

**2.** Le shader demande un tableau 2D, l’hôte crée une simple vue 2D. Le nombre de descripteurs peut-il réparer ça ?

<details>
<summary>Solution</summary>

Non. Dimension de vue et couches doivent correspondre à la ressource déclarée. Corrige vue/ressource et vérifie réflexion et validation native.

</details>

## Ressources

- [Vulkan tutorial](https://docs.vulkan.org/tutorial/latest/03_Drawing_a_triangle/02_Graphics_pipeline_basics/01_Shader_modules.html)
- [Descriptor sets](https://docs.vulkan.org/guide/latest/mapping_data_to_shaders.html)
- [Synchronization](https://docs.vulkan.org/guide/latest/synchronization_examples.html)

[Leçon précédente](../07-compute-and-synchronization/) · [Leçon suivante](../09-migration-and-validation/)
