---
title: "Hybride et ray tracing billboard"
sidebar:
  order: 7
  label: "Hybride et ray tracing billboard"
---

## Idée

VK3DGHR combine visibilité primaire raster et certaines requêtes ray tracées, notamment secondaires. L'option billboard évalue une primitive orientée vers la caméra pour les rayons primaires afin de rapprocher raster et ray tracing ; les rayons secondaires conservent l'évaluation ellipsoïdale. Disponibilité propre à l'échantillon NVIDIA.

### Disponibilité du mode billboard

| Géométrie | All/pass | Stochastic pass | Stochastic any-hit |
|---|---|---|---|
| AABB | Oui | Oui | Oui |
| Icosahedron | Non | Non | Oui |
| Sphere | Non | Non | Oui |

## Exemple

```csharp
using System;

bool primary = true, billboardEnabled = true;
Console.WriteLine(primary && billboardEnabled ? "billboard" : "ellipsoid");
```

**Résultat mathématique attendu:** billboard.

**Sortie C# observée sous Windows (culture invariante):** `billboard`

## Exercice 1

Mettre primary=false. Quelle représentation ?

<details>
<summary>Solution</summary>

Ellipsoïde.

</details>

## Exercice 2

La sphère permet-elle l’évaluation billboard en mode déterministe all/pass dans cet échantillon ?

<details>
<summary>Solution</summary>

Non ; pour billboard, uniquement stochastic any-hit.

</details>

## Sources primaires

- [https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/billboard_ray_tracing/#availability](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/billboard_ray_tracing/#availability)
- [https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/hybrid_rendering_3d_gaussians/](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/hybrid_rendering_3d_gaussians/)
