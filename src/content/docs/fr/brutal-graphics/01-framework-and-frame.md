---
title: "Framework, moteur et propriétaire de frame"
sidebar:
  order: 1
---

## Ce que tu vas apprendre

BRUTAL apporte interop native, maths, mémoire, concurrence et bindings Vulkan. Il ne fournit pas de renderer général, graphe de scène ou éditeur. L’application choisit état de simulation, pipelines et durée de vie des ressources. Vulkan demande surface/périphérique, file, swapchain, vues d’image, profondeur et pipelines explicites. Choisir les capacités d’abord.

<img src="../../../brutal-graphics-lab/fr/01.svg" alt="Schéma original, pas une capture moteur: Entrée → Instantané → Acquérir / attendre → Enregistrer → Soumettre / présenter" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principe et conception

Figer état, acquérir une image, attendre le slot encore utilisé, préparer, enregistrer, soumettre, présenter. Indices image et slot diffèrent. Une fence permet le recyclage après achèvement ; sémaphores acquire/present et barrières restent des dépendances distinctes. La miniature modélise la retraite, pas Vulkan.

## Cas public documenté

Les exemples officiels montrent fenêtre et triangle. La scène publique synthétique Planetary change soleil/repère sans déplacer caméra ; édition invalide conserve dernier état valide. Compiler ne prouve pas l’exécution.

## Miniature CPU originale (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
var submitted = new[]{10,11};
var completed = new[]{10,9};
for(int i=0;i<submitted.Length;i++)
    Console.WriteLine(completed[i]>=submitted[i]?"reuse":"wait");
```

Sortie analytique attendue, non observée:

```text
reuse
wait
```

## Exercice

Quel slot réutiliser ? Si les deux terminent, cela suffit-il à présenter ?

<details>
<summary>Solution</summary>

Slot 0 seulement. Les deux peuvent se libérer, mais sémaphores, acquisition et validation Vulkan restent nécessaires.

</details>

## Sources primaires

- [BRUTAL upstream framework](https://github.com/ahwootech/BRUTAL)
- [BRUTAL samples](https://github.com/ahwootech/BRUTAL/blob/main/samples/README.md)
- [Khronos Vulkan swapchain tutorial](https://docs.vulkan.org/tutorial/latest/03_Drawing_a_triangle/01_Presentation/01_Swap_chain.html)

[BRUTAL upstream licence](https://github.com/ahwootech/BRUTAL/blob/main/LICENSE.txt) · [NOTICE](https://github.com/ahwootech/BRUTAL/blob/main/NOTICE.txt).

[Accueil du cours](../) · [Leçon suivante](../02-meshes-and-assets/)
