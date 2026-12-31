---
title: "3. Conditions, boucles et collections"
description: "Parcourir un Vec et accumuler une somme."
sidebar:
  order: 3
---

:::note[État des vérifications]
Sources et commandes [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) : **NOT_RUN** dans ce cours. La syntaxe a été confrontée aux guides et exemples officiels épinglés, pas à un compilateur local. Les résultats attendus et les refus ne sont pas des sorties capturées.
:::

## Notion

Une boucle for répète un bloc pour chaque élément. Le vecteur Vec<i64> possède ses éléments; xs est emprunté en lecture par sum_samples. total commence à zéro et change à chaque passage. if et match sont des expressions, pas seulement des instructions.

Trace à la main : 0 → 12 → 8 → 15. Pour le vecteur vide, aucune itération et la somme reste 0. Une somme qui ne modifie pas le vecteur est réutilisable dans plusieurs tests.

## Exemple proposé (NOT_RUN)

`code/blood-beginner/03-conditions-loops.blood`

```text
namespace blood_beginner

pub fn sum_samples(xs: Vec<i64>) -> i64 {
    let total: i64 = 0
    for x in xs {
        total += x
    }
    total
}

test "sum and empty vector" {
    let xs: Vec<i64> = [12, -4, 7]
    let empty: Vec<i64> = []
    assert sum_samples(xs) == 15
    assert sum_samples(empty) == 0
}
```

## Comportement et résultat attendus

Ces deux résultats sont calculés mathématiquement. Le programme reste à vérifier avec Blood. Dans ce petit exemple, les données sont choisies pour ne pas déborder.

## Piège fréquent

Une boucle qui accepte n'importe quelle taille peut coûter trop de mémoire ou de temps. Une fonction générale doit avoir une politique explicite de taille et de magnitude; la mission finale impose les deux.

## Exercice

Trace la somme de [5, -8, 3]. Quelle différence entre 0..3 et 0..=3 ?

<details>
<summary>Solution</summary>

0 → 5 → -3 → 0. 0..3 parcourt 0,1,2; 0..=3 inclut aussi 3.

</details>

## Sources primaires épinglées

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/language.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/language.md)
- [skills/blood/examples/tour.blood](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/skills/blood/examples/tour.blood)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
