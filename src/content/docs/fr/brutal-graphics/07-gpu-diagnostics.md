---
title: "Profilage GPU et diagnostic reproductible"
sidebar:
  order: 7
---

## Ce que tu vas apprendre

Temps frame ≠ temps GPU. Mesurer séparément CPU update/record/submit, attentes, acquisition, passes GPU et cadence écran. Timestamps Vulkan exigent bits valides, période, disponibilité, placement et gestion wrap. Valeur indisponible n’est pas zéro. Deux timestamps ne prouvent ni scanout ni latence totale.

<img src="../../../brutal-graphics-lab/fr/07.svg" alt="Schéma original, pas une capture moteur: Scène pinée → Temps CPU → Timestamps GPU → A / B / A → Reçu" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principe et conception

Figer build, pilote, résolution, caméra, seed, réglages, hashes source/scène. Même charge, chauffe, A/B/A randomisés, médiane/p95/frames perdues plutôt que FPS max. Inspecter validation layers/RenderDoc documentés. Lier identité frame ; OFF→ON→OFF. Différences hors zone, preuves périmées ou inconnues ⇒ HOLD.

## Cas public documenté

Scripts publics Planetary : hot reload, resize, ombres, marche, couture et ombres relief ; shader check hors GPU. Distinguer compilation, CPU, vraie frame GPU, temps ou modèle mathématique. README Colossus sépare historique et preuve fraîche.

## Miniature CPU originale (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
using System.Globalization;
long start=1000,end=7000;double nsPerTick=2;
Console.WriteLine(((end-start)*nsPerTick/1e6).ToString("F3",CultureInfo.InvariantCulture)+" ms");
var ms=new[]{10,11,11,12,50};
Console.WriteLine($"median={ms[2]}, p95={ms[(int)Math.Ceiling(.95*ms.Length)-1]}");
```

Sortie analytique attendue, non observée:

```text
0.012 ms
median=11, p95=50
```

## Exercice

6000 ticks à 2 ns ? Pourquoi p95=50 sur 10,11,11,12,50 au rang supérieur ?

<details>
<summary>Solution</summary>

12 000 ns = 0,012 ms. Rang ceil(0,95×5)=5 donne 50 ; médiane cache pic. Plus d’échantillons et validité explicite.

</details>

## Sources primaires

- [Khronos Vulkan timestamp tutorial](https://docs.vulkan.org/samples/latest/samples/api/timestamp_queries/README.html)
- [Vulkan query specification](https://docs.vulkan.org/spec/latest/chapters/queries.html)
- [BRUTAL samples](https://github.com/ahwootech/BRUTAL/blob/main/samples/README.md)
- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)

[Accueil du cours](../) · [Leçon suivante](../08-hybrid-capstone/)
