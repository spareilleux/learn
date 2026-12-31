---
title: "Import des assets et conventions de maillage"
sidebar:
  order: 2
---

## Ce que tu vas apprendre

Un importeur glTF/GLB lit nœuds, buffers, accessors, attributs, indices, matériaux, textures et animations éventuelles. glTF utilise repère droitier Y vers le haut en mètres ; convertir explicitement une source externe en cm, pas deux fois un glTF conforme. Une réflexion inverse le winding. Respecter ordre des transformations parent/enfant.

<img src="../../../brutal-graphics-lab/fr/02.svg" alt="Schéma original, pas une capture moteur: Métadonnées → Axes / unités → Valider indices → Upload GPU → Retraite" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principe et conception

Vérifier positions finies, indices, stride, matériaux, hiérarchie, animations et extensions avant allocation GPU. Empreinte source et boîte englobante immuables. Staging vers buffers GPU, retraite après achèvement. Décoder couleurs sRGB en linéaire ; normales/métal/rugosité sont des données. Refuser extension non prise en charge.

## Cas public documenté

BRUTAL fournit glTF et outils de mesh séparément. Le dépôt public Planetary exclut modèles rover, relief et images. Les droits CAO et textures sont distincts de l’accès au code ; données inventées ici.

## Miniature CPU originale (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
var centimetres=new[]{0,100,200};
var indices=new[]{0,1,2};
Console.WriteLine(centimetres[2]/100);
Console.WriteLine(indices.All(i=>i>=0 && i<centimetres.Length));
```

Sortie analytique attendue, non observée:

```text
2
True
```

## Exercice

Mettre dernier indice à 3. Pourquoi refuser ? Si unités déjà mètres ?

<details>
<summary>Solution</summary>

3 hors [0,2]. Refus avant upload. En mètres facteur 1 ; contrôler séparément matériel et hiérarchie.

</details>

## Sources primaires

- [BRUTAL upstream framework](https://github.com/ahwootech/BRUTAL)
- [Khronos glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)

[Accueil du cours](../) · [Leçon suivante](../03-lego-composition/)
