---
title: "4. Structures, enums et Option"
description: "Modéliser une donnée et distinguer absence et observation."
sidebar:
  order: 4
---

:::note[État des vérifications]
Sources et commandes [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) : **NOT_RUN** dans ce cours. La syntaxe a été confrontée aux guides et exemples officiels épinglés, pas à un compilateur local. Les résultats attendus et les refus ne sont pas des sorties capturées.
:::

## Notion

Une struct rassemble plusieurs champs sous un même nom. Un enum représente des cas disjoints; ici Empty et Observed. Un match exhaustif choisit le traitement pour chaque cas. Option représente une valeur présente (.Some) ou absente (.None), au lieu d'une valeur magique.

Count transporte deux compteurs; Status transporte uniquement ce qui caractérise son cas. Un état Observed ne prétend pas que tous les échantillons ont été acceptés : il indique un nombre observé.

## Exemple proposé (NOT_RUN)

`code/blood-beginner/04-records-enums-options.blood`

```text
namespace blood_beginner

pub struct Count { accepted: u64, refused: u64 }

pub enum Status { Empty, Observed { count: u64 } }

pub fn observed(c: Count) -> Status {
    let n = c.accepted + c.refused
    if n == 0 { .Empty } else { .Observed(n) }
}

pub fn status_count(s: Status) -> Option<u64> {
    match s {
        .Empty => .None,
        .Observed(n) => .Some(n),
    }
}

test "absence differs from a measured count" {
    assert status_count(observed(Count { accepted: 2, refused: 1 })) == .Some(3)
    assert status_count(observed(Count { accepted: 0, refused: 0 })) == .None
}
```

## Comportement et résultat attendus

Pour accepted=2 et refused=1, la valeur mathématique est .Some(3); pour les deux nuls, .None. Ces assertions n'ont pas encore été compilées en Blood.

## Piège fréquent

Le nombre total peut déborder si ses deux composantes sont sans limite. L'exemple enseigne la forme des types, pas une politique d'acceptation complète. Ne transforme jamais .None en zéro sans décision explicite.

## Exercice

Ajoute un exemple avec accepted=0 et refused=2. Que représente le résultat ? Pourquoi ne pas retourner 0 pour tous les échecs ?

<details>
<summary>Solution</summary>

Le résultat attendu est .Some(2) : deux observations, toutes refusées. .None distingue absence d'observations d'un nombre mesuré; une erreur typée sera introduite ensuite.

</details>

## Sources primaires épinglées

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/language.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/language.md)
- [skills/blood/examples/tour.blood](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/skills/blood/examples/tour.blood)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
