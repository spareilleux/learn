---
title: "Du monde aux gaussiennes"
sidebar:
  order: 1
  label: "Du monde aux gaussiennes"
---

## Idée

Une gaussienne décrit un centre, une covariance (forme et orientation), une couleur et une opacité. La reconstruction photographique optimise ces paramètres à partir de vues calibrées d'entraînement, puis évalue sur des images réservées à la validation ; la génération procédurale les dérive d'une recette déterministe. Ce ne sont pas des mesures géologiques.

## Exemple

```csharp
using System;

var s = new Splat(1, 2, 3, 0.5);
Console.WriteLine(s.Alpha);
record Splat(double X, double Y, double Z, double Alpha);
```

**Résultat mathématique attendu:** Alpha = 0.5.

**Sortie C# observée sous Windows (culture invariante):** `0.5`

## Exercice 1

Quelles valeurs peuvent être générées plutôt que mesurées ?

<details>
<summary>Solution</summary>

L'apparence, indiquée illustrative ; le terrain mesuré reste séparé.

</details>

## Exercice 2

Que signifie α=0 ?

<details>
<summary>Solution</summary>

Aucune contribution.

</details>

## Sources primaires

- [https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/](https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/)
