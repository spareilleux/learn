---
title: "4 — Contrats et totalité"
description: "Contrats et totalité"
sidebar:
  order: 4
---

## Exemple commenté

Ce calcul de ressources pur évite un résultat négatif non représentable avec sa précondition et reconstitue le solde initial avec sa postcondition. Les clauses AnTT sont des propositions mathématiques. `#[total]` ajoute l'absence de panique et la terminaison, si aucun thread n'est privé de progrès, dans le modèle formel. Il ne garantit ni l'absence d'épuisement de pile/tas, ni un délai absolu ou une borne mémoire. Les entrées-sorties et les validations externes sont séparées.

```text
#[total]
fn remaining(balance: u8, amount: u8) -> u8
    requires { amount ≤ balance }
    ensures { result + amount ≡ balance }
{
    balance - amount
}
```

Fragment pédagogique original, syntaxe relue dans les sources épinglées ; NOT_RUN. Le pseudocode n'est pas du Rattle exécutable.

## Exercice

Solde=30, montant=12, puis montant=31. Lequel est admis ? Quelle mutation doit échouer ?

<details>
<summary>Solution</summary>

12 laisse 18 ; 31 viole le domaine et la frontière doit refuser. Renvoyer le solde inchangé viole la postcondition pour un montant positif (30,12). Une règle plus faible `result ≤ balance` manquerait le défaut.

</details>

## Sources primaires

[Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

[Language reference](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/REFERENCE.md)
