---
title: "Matériaux, ombres et atmosphère"
sidebar:
  order: 6
---

## Ce que tu vas apprendre

Surface convaincante : lumière linéaire cohérente, albédo, normales, rugosité et réponse métallique adaptés. Géométrie donne silhouette/occlusion ; rugosité forme reflets. Grain fin en bruit monde ou triplanaire exige filtrage à distance ; contraste ne remplace pas géométrie mesurée.

<img src="../../../brutal-graphics-lab/fr/06.svg" alt="Schéma original, pas une capture moteur: Albédo / normale → Direction lumière → Profondeur ombre → Direct + indirect → Exposition" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principe et conception

Shadow map produit profondeur vue lumière, compare profondeur du récepteur. Biais équilibre auto-ombrage parasite et ombre décollée ; cascades/résolution règlent détail proche/loin. Ombre contact, occlusion mesh et shading sont distincts. Comparer caméra/lumière/exposition identiques ; palette illustrative n’est pas observation astronomique. Miniature omet spéculaire, normalisation π, indirect et tone mapping.

## Cas public documenté

Scaffold public Planetary contrôle ombres et raccords. Gavarnie distingue relief mesuré, soleil/ombres calculés, teintes calcaires, eau et détails illustratifs. Améliorer visibilité sans modifier terrain.

## Miniature CPU originale (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
using System.Globalization;
double albedo=0.6,ndotl=0.5;
foreach(int visibility in new[]{1,0})
 Console.WriteLine((albedo*Math.Max(0,ndotl)*visibility).ToString("F2",CultureInfo.InvariantCulture));
```

Sortie analytique attendue, non observée:

```text
0.30
0.00
```

## Exercice

Albédo 0,6, cosinus 0,5, visibilité 1 puis 0 : contribution directe ? Que reste-t-il à l’ombre ?

<details>
<summary>Solution</summary>

0,30 puis 0,00 du modèle direct. Lumière indirecte/ambiante possible. Un pixel sombre ne prouve pas propriétaire d’ombre.

</details>

## Sources primaires

- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)
- [Earth Expeditions public source](https://github.com/GuitarAlchemist/earth-expeditions)
- [Khronos glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
- [NVIDIA hybrid lighting/shadows](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/lighting_and_shadows/)

[Accueil du cours](../) · [Leçon suivante](../07-gpu-diagnostics/)
