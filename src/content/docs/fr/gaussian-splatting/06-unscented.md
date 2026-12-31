---
title: "Projection non linéaire : VK3DGUT"
sidebar:
  order: 6
  label: "Projection non linéaire : VK3DGUT"
---

## Idée

La transformation unscented évalue des points sigma choisis à travers une fonction non linéaire pour estimer ses moments transformés. VK3DGUT applique cette approche aux projections caméra non linéaires ; ce n'est ni une intégrale exacte ni du ray tracing. Exemple unidimensionnel pédagogique.

## Exemple

```csharp
using System;

double Transform(double x) => x * x;
double estimate = (Transform(1) + Transform(3)) / 2;
Console.WriteLine(estimate);
```

**Résultat mathématique attendu:** 5; transformation du centre 2 is 4.

**Sortie C# observée sous Windows (culture invariante):** `5`

## Exercice 1

Utiliser 0 et 4. Quelle estimation ?

<details>
<summary>Solution</summary>

(0+16)/2=8.

</details>

## Exercice 2

Pourquoi ne pas évaluer uniquement le centre ?

<details>
<summary>Solution</summary>

Transformation non linéaire et moyenne ne commutent généralement pas.

</details>

## Sources primaires

- [https://research.nvidia.com/labs/toronto-ai/3DGUT/](https://research.nvidia.com/labs/toronto-ai/3DGUT/)
