---
title: "7 - JEPA et systèmes d’apprentissage"
description: "JEPA et systèmes d’apprentissage"
sidebar:
  order: 7
---

## Concept

Un encodeur transforme les observations en représentations. Un prédicteur estime des représentations futures ; le supervisé emploie des cibles étiquetées et le renforcement un signal de récompense. [V-JEPA 2](https://ai.meta.com/research/publications/v-jepa-2-self-supervised-video-models-enable-understanding-prediction-and-planning/) est un exemple de recherche, pas une promesse de généralisation à notre simulation.

## Exemple

Un agent virtuel prédit la prochaine observation d'un terrain après une action. Comparer prédiction constante, petit prédicteur supervisé et modèle latent sur les mêmes scénarios réservés.

## Exercice

Rédiger une expérience à graines fixes, ensembles d'entraînement et de test distincts, et métriques de réussite.

<details>
<summary>Solution</summary>

Mêmes données, budget d'actions et découpage ; mesurer erreur de prédiction, résultats de tâche et coût de calcul sur plusieurs graines. Indiquer échecs et incertitudes. Ne pas déduire la sécurité de déploiement de l'erreur latente seule.

</details>

## Pour approfondir

- [Apprentissage machine dans IX](../../machine-learning-ix/)

[Journal d'apprentissage](../journal/)
