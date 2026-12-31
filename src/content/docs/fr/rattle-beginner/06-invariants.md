---
title: "6 — Invariants et propriété"
description: "Invariants et propriété"
sidebar:
  order: 6
---

## Exemple commenté

Le champ ghost de ce type illustratif exige au plus 50 crédits. Il existe dans l'espace des preuves, pas à l'exécution. Toute construction ou mutation vérifiée doit le préserver. Les valeurs linéaires par défaut de Rattle ont des règles de consommation différentes du Rust ordinaire ; dériver Drop permet ici de laisser sortir la valeur de portée. Model peut exposer la valeur mathématique plutôt que sa représentation.

```text
#[derive(Drop)]
struct Credits {
    available: u8,
    ghost bounded: { available ≤ 50 },
}
```

Fragment pédagogique original, syntaxe relue dans les sources épinglées ; NOT_RUN. Le pseudocode n'est pas du Rattle exécutable.

## Exercice

Un constructeur de 40 ou 60 est-il valide ? Une allocation ajoute 15 à 40 : que faire ?

<details>
<summary>Solution</summary>

40 satisfait l'invariant, 60 non. 55 est un octet mais viole le domaine. Refusez l'opération ou spécifiez un plafond justifié, et contrôlez les entrées non vérifiées à l'exécution. N'affaiblissez pas l'invariant pour cacher une erreur.

</details>

## Sources primaires

[Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

[Language reference](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/REFERENCE.md)
