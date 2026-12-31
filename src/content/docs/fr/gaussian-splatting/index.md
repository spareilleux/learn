---
title: "Gaussian splatting avec C# - Mission"
sidebar:
  order: 0
  label: "Mission"
---

## Mission

Construire un petit laboratoire de rendu : expliquer les maths, comparer raster, rayons et hybride sur une scène identique. C# et algèbre de base suffisent ; le GPU est facultatif.

Essayer les exercices avant d’ouvrir les solutions. Exemples C# originaux : dix programmes exacts compilés et exécutés sous Windows (SDK .NET 10.0.116, runtime 10.0.16) ; GPU et autres OS restent NOT_RUN. Chaque fichier source est indépendant.

## Prérequis

C# et algèbre de base ; GPU non requis.

## Plan

- [Du monde aux gaussiennes](./01-world-to-splats/)
- [Covariance et ellipses projetées](./02-covariance/)
- [Opacité et composition](./03-alpha/)
- [Rastérisation : VK3DGSR](./04-raster/)
- [Lancer de rayons : VK3DGRT](./05-ray/)
- [Projection non linéaire : VK3DGUT](./06-unscented/)
- [Hybride et ray tracing billboard](./07-hybrid/)
- [Transparence stochastique et lumière](./08-stochastic-lighting/)
- [LOD adaptatif et recettes compactes](./09-lod-recipes/)
- [Harnais qualité reproductible](./10-harness/)

## Ressources

- [Journal](./journal/)
- [NVIDIA Vulkan Gaussian Splatting](https://nvpro-samples.github.io/vk_gaussian_splatting/)
- [3D Gaussian Splatting](https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/)

## Ouvrir le laboratoire visuel interactif

Ce laboratoire visuel simplifié explique le principe : ce n’est ni un moteur Vulkan, ni une capture RTX, ni une mesure de terrain, ni un benchmark. Changez une valeur à la fois et prédisez le résultat.

[Ouvrir le laboratoire visuel interactif](../../gaussian-splatting-lab/fr.html)
