---
title: "3 - Interopérabilité : Rust, C# et langages expérimentaux"
description: "Interopérabilité : Rust, C# et langages expérimentaux"
sidebar:
  order: 3
---

## Concept

Schéma versionné, unités, valeurs finies, erreurs, limites et cas déterministes définissent une frontière entre implémentations. [Blood](https://github.com/anomalyco/blood) et [Rattle](https://github.com/anthropics/rattle) sont des pistes facultatives ; un contrat formel prouve seulement sa propriété spécifiée sous certaines hypothèses.

## Exemple

Deux implémentations indépendantes calculent la moyenne de [1, 2, 3]. Le contrat typé accepte des tableaux finis non vides, retourne un nombre et refuse les entrées mal formées.

## Exercice

Écrire le résultat attendu et deux mutations, puis expliquer la garantie supplémentaire qu'une preuve apporte.

<details>
<summary>Solution</summary>

Moyenne = 2. L'entrée vide et les données non numériques doivent être refusées, non remplacées silencieusement. Une propriété « résultat entre min et max » va au-delà de cet exemple unique ; la preuve ne valide pas les unités de l'appelant. Garder Rust/C# comme référence tant que l'adaptateur ne respecte pas le contrat.

</details>

## Pour approfondir

- [Rust pour C#/Java](../../rust-for-csharp-java/)
- [C# avancé](../../csharp-advanced/)

[Journal d'apprentissage](../journal/)
