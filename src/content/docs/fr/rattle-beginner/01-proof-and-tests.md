---
title: "1 — Pourquoi écrire des preuves ?"
description: "Pourquoi écrire des preuves ?"
sidebar:
  order: 1
---

## Exemple commenté

Un test choisit des entrées. Une preuve établit une proposition pour toute entrée qui satisfait ses hypothèses, dans le modèle formel. Aucun ne garantit que la proposition exprime la vraie règle métier. Pour une fonction retournant le plus petit de deux octets, tester f(2,7)=2 et f(9,3)=3 donne deux observations. Le contrat proposé `result ≤ a × result ≤ b` autorise zéro partout. Il faut renforcer la spécification, pas la confiance dans une règle faible.

## Exercice

f(a,b)=0 satisfait-elle les inégalités ? Quelle condition supplémentaire l'exclut ?

<details>
<summary>Solution</summary>

Oui, les octets sont positifs ou nuls. Exigez aussi que le résultat soit une entrée : ajoutez `(result ≡ a ⊎ result ≡ b)`. Pour a=2,b=7, zéro démontre l'inutilité du contrat faible. Matériel et intention restent hors de la proposition.

</details>

## Sources primaires

[Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

[Language reference](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/REFERENCE.md)
