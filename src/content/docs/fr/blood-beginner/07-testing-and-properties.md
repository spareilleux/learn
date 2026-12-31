---
title: "7. Tests, propriétés et limites"
description: "Passer d'un exemple à un ensemble de cas."
sidebar:
  order: 7
---

:::note[État des vérifications]
Sources et commandes [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) : **NOT_RUN** dans ce cours. La syntaxe a été confrontée aux guides et exemples officiels épinglés, pas à un compilateur local. Les résultats attendus et les refus ne sont pas des sorties capturées.
:::

## Notion

Un test d'exemple compare quelques entrées connues. Un test de propriété vérifie une relation sur des entrées générées; ici, la capacité des pages couvre les lignes. La graine et le mécanisme de replay permettent de reproduire un cas trouvé par le test, mais ne remplacent pas les cas limites.

Le premier test fixe 0, 25 et 26; le second utilise le motif seed et std.Tape de la documentation amont, avec des valeurs bornées. Une propriété ne prouve pas tous les u64 : la multiplication pages(rows)*25 peut déborder pour de grandes entrées; ici le générateur est borné.

## Exemple proposé (NOT_RUN)

`code/blood-beginner/07-testing-and-properties.blood`

```text
namespace blood_beginner

pub fn pages(rows: u64) -> u64 {
    let full = rows / 25
    if rows % 25 == 0 { full } else { full + 1 }
}

test "pagination boundaries" {
    assert pages(0) == 0
    assert pages(25) == 1
    assert pages(26) == 2
}

test "all bounded rows fit" (seed: u64, mut random: std.Tape) {
    let rows = random.pick(1000)
    assert pages(rows) * 25 >= rows
}
```

## Comportement et résultat attendus

Hypothèse falsifiable : rows / 25 seul échoue dès 1 ligne. Le cas 1 constitue un contre-exemple calculé; le correctif utilise quotient et reste pour arrondir au supérieur sans ajouter 24 à rows. Blood NOT_RUN.

## Piège fréquent

Les contrats requires et ensures sont vérifiés à l'exécution selon la politique officielle, pas des preuves. Le paquet verify traite des modèles finis; il ne rend pas tout le logiciel correct. N'annonce pas une couverture ou performance sans receipt.

## Exercice

Quel contre-exemple pour 49 / 25 ? Quel test ajouter pour un multiple exact et sa valeur suivante ?

<details>
<summary>Solution</summary>

49 lignes réclament 2 pages, pas 1. Essaie pages(50)==2 et pages(51)==3. Ce sont des assertions proposées; valide-les ensuite avec le compilateur.

</details>

## Sources primaires épinglées

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/testing.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/testing.md)
- [docs/compiler-workflow.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/compiler-workflow.md)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
