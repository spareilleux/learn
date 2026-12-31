---
title: "Rastérisation : VK3DGSR"
sidebar:
  order: 4
  label: "Rastérisation : VK3DGSR"
---

## Idée

La voie raster NVIDIA projette les gaussiennes en empreintes écran puis les compose avec un ordre adapté. Une tuile ou un scissor peut limiter le travail ; tri et surdessin coûtent selon les recouvrements. Profondeur du maillage, caméra, exposition et couleurs doivent coïncider.

## Exemple

```csharp
using System;

var depths = new[] { 12.0, 3.0, 20.0 };
Array.Sort(depths);
Console.WriteLine(string.Join(", ", depths));
```

**Résultat mathématique attendu:** 3, 12, 20 (tri des centres illustratif ; pas de garantie par rayon).

**Sortie C# observée sous Windows (culture invariante):** `3, 12, 20`

## Exercice 1

Insérer la profondeur 1. Quel ordre ?

<details>
<summary>Solution</summary>

1,3,12,20.

</details>

## Exercice 2

Pourquoi le tri des centres peut-il échouer ?

<details>
<summary>Solution</summary>

L'ordre local par rayon varie entre pixels.

</details>

## Sources primaires

- [https://nvpro-samples.github.io/vk_gaussian_splatting/](https://nvpro-samples.github.io/vk_gaussian_splatting/)
