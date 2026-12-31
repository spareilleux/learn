---
title: "Transparence stochastique et lumière"
sidebar:
  order: 8
  label: "Transparence stochastique et lumière"
---

## Idée

La transparence stochastique échantillonne la visibilité plutôt que sommer explicitement toutes les couches ; alpha 0,25 correspond en moyenne à un quart des décisions Bernoulli indépendantes. Mesurer la variance, surtout au déplacement et au zoom. Les ombres exigent visibilité/transmittance cohérentes ; une apparence précalculée ne se rééclaire pas nécessairement.

## Exemple

```csharp
using System;

double a = 0.25;
int n = 100;
Console.WriteLine($"{n * a}, {Math.Sqrt(n * a * (1 - a)):F2}");
```

**Résultat mathématique attendu:** Esperance 25; écart-type ≈4.33.

**Sortie C# observée sous Windows (culture invariante):** `25, 4.33`

## Exercice 1

Mettre n=400. Espérance et écart-type ?

<details>
<summary>Solution</summary>

100, √75≈8,66.

</details>

## Exercice 2

Même moyenne implique-t-elle même stabilité visuelle ?

<details>
<summary>Solution</summary>

Non ; variance et corrélation temporelle comptent.

</details>

## Sources primaires

- [https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/stochastic_transparency/](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/stochastic_transparency/)
- [https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/lighting_and_shadows/](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/lighting_and_shadows/)
