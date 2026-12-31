---
title: "2. Variables et types"
description: "Comprendre let, entiers signés et non signés, booléens et choix d'un type."
sidebar:
  order: 2
---

:::note[État des vérifications]
Sources et commandes [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) : **NOT_RUN** dans ce cours. La syntaxe a été confrontée aux guides et exemples officiels épinglés, pas à un compilateur local. Les résultats attendus et les refus ne sont pas des sorties capturées.
:::

## Notion

Une variable let contient une valeur et peut être modifiée; le type reste fixe. u64 est entier non signé, i64 accepte les valeurs négatives, f64 représente un nombre flottant. La division d'entiers tronque ici au lieu de calculer une fraction. L'exemple traite explicitement une entrée vide, mais 0 comme sentinelle peut être ambigu.

Pour les nombres de trames ou d'échantillons, u64 est naturel; pour un écart d'altitude signé en millimètres, i64 convient. Le choix d'une unité fait partie du contrat. Le guide indique que les débordements arithmétiques ordinaires déclenchent un trap par défaut, même en release.

## Exemple proposé (NOT_RUN)

`code/blood-beginner/02-variables-and-types.blood`

```text
namespace blood_beginner

pub fn whole_average(total: u64, count: u64) -> u64 {
    if count == 0 { 0 } else { total / count }
}

test "integer average and empty input" {
    let total: u64 = 9
    total += 1
    assert whole_average(total, 3) == 3
    assert whole_average(total, 0) == 0
}
```

## Comportement et résultat attendus

Le calcul mathématique donne 10 divisé par 3, quotient 3 et reste 1. Le second test vérifie la branche vide. Aucun compilateur Blood n'a été exécuté pour ces assertions.

## Piège fréquent

Une valeur absente n'est pas forcément zéro. Dans la leçon 4, un Option permettra de représenter cette distinction. Un entier borné peut quand même déborder; les bornes doivent être vérifiées avant l'opération.

## Exercice

Que donne whole_average(11, 4) ? Quel type choisir pour un écart de -20 mm ?

<details>
<summary>Solution</summary>

Le quotient entier est 2, reste 3. Choisis i64 pour permettre la valeur négative; conserve l'unité dans le nom ou le contrat.

</details>

## Sources primaires épinglées

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/language.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/language.md)
- [docs/guide/perf.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/perf.md)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
