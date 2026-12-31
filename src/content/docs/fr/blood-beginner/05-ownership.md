---
title: "5. Possession, emprunts et transfert"
description: "Comprendre qui lit, modifie et possède une valeur."
sidebar:
  order: 5
---

:::note[État des vérifications]
Sources et commandes [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) : **NOT_RUN** dans ce cours. La syntaxe a été confrontée aux guides et exemples officiels épinglés, pas à un compilateur local. Les résultats attendus et les refus ne sont pas des sorties capturées.
:::

## Notion

Le guide d'ownership distingue un paramètre lu, un emprunt exclusif mut et un transfert move. Blood n'écrit pas de paramètres de durée de vie comme Rust; le vérificateur suit l'origine des vues. Cela ne constitue pas une preuve de sécurité mémoire.

increment reçoit le droit de modifier n et le rend à l'appelant. consume_count reçoit le vecteur lui-même; après move, l'ancien nom ne doit plus servir avant réaffectation. Un clone crée une nouvelle possession et peut allouer.

## Exemple proposé (NOT_RUN)

`code/blood-beginner/05-ownership.blood`

```text
namespace blood_beginner

pub fn increment(mut n: u64) {
    n += 1
}

pub fn consume_count(move xs: Vec<i64>) -> u64 {
    xs.len()
}

test "exclusive borrow and transfer" {
    let n: u64 = 2
    increment(mut n)
    assert n == 3
    let xs: Vec<i64> = [4, 5, 6]
    assert consume_count(move xs) == 3
}
```

## Comportement et résultat attendus

Les résultats attendus sont n=3 et un compte de 3. Nous n'avons pas joué le code ni les refus du compilateur.

## Piège fréquent

Une vue n'est pas une copie : elle emprunte le stockage du propriétaire. Une vue encore utilisée peut empêcher une mutation. Les diagnostics use_after_move ou live_view sont documentés, pas capturés ici. Le checker 0.0.25 a des lacunes reconnues.

## Exercice

Après consume_count(move xs), peut-on demander xs.len() ? Si l'on veut simplement connaître la taille, comment éviter le transfert ?

<details>
<summary>Solution</summary>

Non selon les règles documentées. Une fonction count prenant xs: Vec<i64> sans move emprunterait le vecteur et laisserait le propriétaire disponible.

</details>

## Sources primaires épinglées

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/ownership.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/ownership.md)
- [skills/blood/examples/tour.blood](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/skills/blood/examples/tour.blood)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
