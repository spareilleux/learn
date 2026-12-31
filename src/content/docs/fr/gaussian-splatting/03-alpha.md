---
title: "Opacité et composition"
sidebar:
  order: 3
  label: "Opacité et composition"
---

## Idée

L'empreinte gaussienne a une opacité a exp(-q/2), q étant la distance de Mahalanobis au carré. On compose de l'avant vers l'arrière : C += T α c et T *= (1-α). L'ordre compte ; une couleur prémultipliée vaut déjà αc. La profondeur opaque masque les contributions derrière elle.

<img src="../../../gaussian-splatting-lab/fr-03.svg" alt="2. Superposer des couleurs translucides dans l’ordre" loading="lazy">

*Schéma illustratif uniquement, aucune preuve GPU native.* [Ouvrir le laboratoire visuel interactif](../../../gaussian-splatting-lab/fr.html)

## Exemple

```csharp
using System;

double red = 0.5, blue = (1 - 0.5) * 0.5;
double transmittance = (1 - 0.5) * (1 - 0.5);
Console.WriteLine($"{red}, {blue}, {transmittance}");
```

**Résultat mathématique attendu:** (0.5, 0.25, 0.25).

**Sortie C# observée sous Windows (culture invariante):** `0.5, 0.25, 0.25`

## Exercice 1

Inverser rouge et bleu. Quel changement ?

<details>
<summary>Solution</summary>

Rouge 0,25, bleu 0,5 ; T reste 0,25.

</details>

## Exercice 2

Si q=0, quelle opacité ?

<details>
<summary>Solution</summary>

a.

</details>

## Sources primaires

- [https://docs.vulkan.org/spec/latest/chapters/framebuffer.html](https://docs.vulkan.org/spec/latest/chapters/framebuffer.html)
