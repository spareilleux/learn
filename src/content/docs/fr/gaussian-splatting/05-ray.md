---
title: "Lancer de rayons : VK3DGRT"
sidebar:
  order: 5
  label: "Lancer de rayons : VK3DGRT"
---

## Idée

La traversée RTX utilise des structures d'accélération et des intersections ; les rayons évaluent les réponses des particules volumétriques. Elle permet des requêtes secondaires mais le coût de construction, mise à jour, traversée et mémoire peut être important. Une intersection n'implique pas une surface opaque.

## Exemple

```csharp
using System;

double near = 2, far = 7, opaqueDepth = 5;
Console.WriteLine($"{near < opaqueDepth}, {far < opaqueDepth}");
```

**Résultat mathématique attendu:** True, False.

**Sortie C# observée sous Windows (culture invariante):** `True, False`

## Exercice 1

Mettre opaqueDepth à 1. Que reste-t-il ?

<details>
<summary>Solution</summary>

Aucune intersection illustrative.

</details>

## Exercice 2

Quels coûts mesurer en plus du rayon ?

<details>
<summary>Solution</summary>

Mémoire et construction/mise à jour des structures.

</details>

## Sources primaires

- [https://research.nvidia.com/labs/toronto-ai/3DGRT/](https://research.nvidia.com/labs/toronto-ai/3DGRT/)
