---
title: "7 — Boucles, induction et mesures"
description: "Boucles, induction et mesures"
sidebar:
  order: 7
---

## Exemple commenté

Un invariant de boucle est vrai au début et après chaque étape. Pour le pseudocode, choisissez 0≤count≤limit, avec limit octet. Une mesure naturelle décroissante limit−count établit le progrès. À la sortie, la garde fausse et l'invariant imposent l'égalité. En Rattle réel, les invariants et mesures sont dans proofs/Invariants.antt avec les noms générés ; consultez l'exemple officiel plutôt que d'inventer les identifiants.

```text
// Pseudocode — not Rattle or AnTT syntax
count := 0
while count < limit:
    count := count + 1
// goal: count = limit
```

Fragment pédagogique original, syntaxe relue dans les sources épinglées ; NOT_RUN. Le pseudocode n'est pas du Rattle exécutable.

## Exercice

Prouvez initialisation, maintien, sortie et terminaison. Pourquoi l'invariant seul ne suffit-il pas ?

<details>
<summary>Solution</summary>

Initialement count=0. Sous la garde count<limit ; ajouter un reste ≤limit≤255. La différence diminue de un. À la sortie count≥limit et count≤limit, donc égalité. Une boucle qui n'incrémente jamais préserve l'invariant mais viole la mesure décroissante.

</details>

## Sources primaires

[Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

[Language reference](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/REFERENCE.md)
