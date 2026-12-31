---
title: "Covariance et ellipses projetées"
sidebar:
  order: 2
  label: "Covariance et ellipses projetées"
---

## Idée

Pour un ellipsoïde orienté, Σ = R diag(sx²,sy²,sz²)Rᵀ. Autour d'un point, le jacobien J de la caméra donne Σ₂ = JΣJᵀ. Sur l'axe optique, la focale f et la profondeur z donnent l'échelle f/z. Cette linéarisation locale n'est pas une projection exacte partout.

<img src="../../../gaussian-splatting-lab/fr-02.svg" alt="1. Une particule 3D devient une ellipse douce" loading="lazy">

*Schéma illustratif uniquement, aucune preuve GPU native.* [Ouvrir le laboratoire visuel interactif](../../../gaussian-splatting-lab/fr.html)

## Exemple

```csharp
using System;

double f = 800, z = 20, sx = 0.1, sy = 0.2;
double px = f / z * sx, py = f / z * sy;
Console.WriteLine($"{px}, {py}");
```

**Résultat mathématique attendu:** 4 px, 8 px.

**Sortie C# observée sous Windows (culture invariante):** `4, 8`

## Exercice 1

Doubler z. Quels axes ?

<details>
<summary>Solution</summary>

2 et 4 px.

</details>

## Exercice 2

Quelle variance écran selon x au départ ?

<details>
<summary>Solution</summary>

4²=16 px².

</details>

## Sources primaires

- [https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/](https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/)
