---
title: "2 - DAG et pipelines reproductibles"
description: "DAG et pipelines reproductibles"
sidebar:
  order: 2
---

## Concept

Un graphe orienté acyclique explicite les dépendances et niveaux d'exécution possibles. Typer les ports et identifier les entrées, la version des outils et les sorties par empreinte ; l'identité du cache inclut les dépendances pertinentes.

## Exemple

Un pipeline lit deux vecteurs bornés, calcule leurs statistiques indépendamment puis les compare. Lire [IX](https://github.com/GuitarAlchemist/ix) comme exemple public de moteur de graphes composable, sans présumer d'une interface non publiée.

## Exercice

Dessiner le graphe et indiquer ce qui change si le vecteur candidat change. Et si la comparaison alimente le lecteur ?

<details>
<summary>Solution</summary>

Les lecteurs référence et candidat peuvent tourner en parallèle ; leurs statistiques dépendent chacun de leur entrée, la comparaison dépend des deux. Modifier le candidat invalide ses reçus dépendants, pas la référence. L'arête de retour vers le lecteur crée un cycle : la refuser. Un ancien cache n'accorde pas une permission actuelle.

</details>

## Pour approfondir

- [Gaia](../../gaia/)
- [Réseaux de Petri](../../petri-nets/)

[Journal d'apprentissage](../journal/)
