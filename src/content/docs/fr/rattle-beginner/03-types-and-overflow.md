---
title: "3 — Arithmétique et bornes non signées"
description: "Arithmétique et bornes non signées"
sidebar:
  order: 3
---

## Exemple commenté

Un entier non signé `u8` représente 0..255. En Rattle ordinaire, le compilateur produit une obligation de preuve pour une arithmétique susceptible de déborder, au lieu de dépendre d'un contrôle implicite à l'exécution. Le dialecte Rust diffère. L'exemple spécifie l'addition mathématique, que le calcul machine doit respecter sur le domaine permis. La précondition n'est pas un contrôle d'entrée.

```text
#[total]
fn increase(x: u8) -> u8
    requires { x < 255 }
    ensures { result ≡ x + 1 }
{
    x + 1
}
```

Fragment pédagogique original, syntaxe relue dans les sources épinglées ; NOT_RUN. Le pseudocode n'est pas du Rattle exécutable.

## Exercice

Que se passe-t-il à 254 et 255 ? Comment traiter 255 dans un appelant externe ?

<details>
<summary>Solution</summary>

254 donne 255. L'entrée 255 viole la précondition : l'appelant non vérifié doit contrôler puis refuser ou choisir explicitement saturation ou modulo. `x ≤ 255` est trop faible. Aucune preuve réelle n'a été exécutée.

</details>

## Sources primaires

[Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

[Language reference](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/REFERENCE.md)
