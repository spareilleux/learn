---
title: "LOD adaptatif et recettes compactes"
sidebar:
  order: 9
  label: "LOD adaptatif et recettes compactes"
---

## Idée

Choisir le détail selon l'empreinte projetée, pas seulement la distance. Le zoom modifie la focale effective ; utiliser hystérésis, budget, graines déterministes et cache borné. Une recette compacte peut régénérer l'apparence ; compter dépendances, cache, démarrage à froid et décodeur. Préserver le relief mesuré séparément.

<img src="../../../gaussian-splatting-lab/fr-09.svg" alt="3. Profondeur du maillage et budget de détail" loading="lazy">

*Schéma illustratif uniquement, aucune preuve GPU native.* [Ouvrir le laboratoire visuel interactif](../../../gaussian-splatting-lab/fr.html)

## Exemple

```csharp
using System;

double pixels = 800 * 4.0 / 20 * 0.1;
bool promote = pixels > 8;
Console.WriteLine($"{pixels}, {promote}");
```

**Résultat mathématique attendu:** 16 px, True.

**Sortie C# observée sous Windows (culture invariante):** `16, True`

## Exercice 1

Retirer le zoom 4×. Promotion ?

<details>
<summary>Solution</summary>

4 px, faux.

</details>

## Exercice 2

Pourquoi des seuils d'entrée et de sortie distincts ?

<details>
<summary>Solution</summary>

Éviter les bascules répétées près de la frontière.

</details>

## Sources primaires

- [https://nvpro-samples.github.io/vk_gaussian_splatting/](https://nvpro-samples.github.io/vk_gaussian_splatting/)
- [https://learn.microsoft.com/dotnet/csharp/fundamentals/types/records](https://learn.microsoft.com/dotnet/csharp/fundamentals/types/records)
