---
title: "5 — AnTT et les buts de preuve"
description: "AnTT et les buts de preuve"
sidebar:
  order: 5
---

## Exemple commenté

Le compilateur produit des obligations pour une fonction ; AnTT vérifie les termes qui les acquittent. Le record généré `needs` décrit les buts et les faits locaux indiquent ce qui est connu. Un trou `?` aide à explorer un but mais n'est pas une preuve. Le guide officiel présente `grind_qf` pour certains buts d'égalité ou arithmétiques, et une tactique par défaut via proofs/Lib.antt. Ni tactique ni modèle ne rendent vraie une proposition fausse. Lisez les buts avant d'écrire un terme manuel.

## Un petit terme AnTT

Ce minuscule fragment AnTT autonome traite un type comme proposition et un terme comme preuve. Ce n'est ni une preuve Rattle générée ni un exécutable vérifié. Remplacez `refl` par `?` pour explorer le but dans un projet AnTT configuré ; la vérification complète finale doit refuser les trous. Les opérateurs Unicode et les espaces sont significatifs.

```text
from std.Nat use ℕ
from std.Path use ◌≡◌, refl

pub unchanged : (n : ℕ) → n ≡ n
unchanged n = refl
```

**NOT_RUN**

## Exercice

Une preuve de remaining échoue. Supprimer la postcondition est-il une réparation ? Quels faits faut-il ?

<details>
<summary>Solution</summary>

Non. La soustraction est représentable car amount≤balance ; il faut prouver (balance−amount)+amount=balance sous cette relation. Réparez raisonnement ou implémentation, pas le besoin. Trou ou preuve désactivée signifie HOLD.

</details>

## Sources primaires

[AnTT primer](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/primer.md)

[Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)
