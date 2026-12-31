---
title: "Harnais qualité reproductible"
sidebar:
  order: 10
  label: "Harnais qualité reproductible"
---

## Idée

Comparer mêmes trajectoires caméra, zooms, graines, temps et exposition entre référence, splats raster et hybride. Garder des vues inédites ; rapporter séparément percentiles de durée d'image, VRAM maximale, octets disque, instabilité temporelle et écarts photo. N'accepter qu'avec critères prédéclarés, parité OFF et licences. Un score visuel ne prouve pas géologie ou collisions.

## Exemple

```csharp
using System;

double frameMs = 20, budgetMs = 1000.0 / 60;
bool passes = double.IsFinite(frameMs) && frameMs <= budgetMs;
Console.WriteLine(passes);
```

**Résultat mathématique attendu:** False (20 ms = 50 FPS; 60 FPS budget ≈16.67 ms).

**Sortie C# observée sous Windows (culture invariante):** `False`

## Exercice 1

Utiliser 12 ms. Budget simple respecté ?

<details>
<summary>Solution</summary>

Vrai ; équivalent 83,3 FPS, pas une mesure réelle.

</details>

## Exercice 2

Les détails synthétiques sont-ils des mesures ?

<details>
<summary>Solution</summary>

Non ; documenter origine, licences et caractère mesuré ou inventé.

</details>

## Sources primaires

- [https://github.com/nvpro-samples/vk_gaussian_splatting](https://github.com/nvpro-samples/vk_gaussian_splatting)
- [https://learn.microsoft.com/dotnet/api/system.double.isfinite](https://learn.microsoft.com/dotnet/api/system.double.isfinite)
