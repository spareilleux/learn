---
title: "8 — Comparer et attaquer le contrat"
description: "Comparer et attaquer le contrat"
sidebar:
  order: 8
---

## Exemple commenté

Un oracle fini pour solde et montant sur 0..50 contient 51²=2601 paires, 1326 admises (égalité incluse) et 1275 refusées. C'est exhaustif pour ces valeurs, pas pour tous les octets ou le parseur hôte. Comparez une implémentation indépendante en entier plus large avec gardes explicites. Le mutant qui retourne le solde inchangé est refusé par la postcondition forte pour un montant positif admis. Ni sorties identiques ni compilation Rust/C# ne constituent une preuve AnTT. Les appels étrangers ajoutent des hypothèses de confiance.

Oracle hôte indépendant facultatif : `code/rattle-beginner/lab/finite_oracle.rs`. Dans le dossier lab, avec Rust déjà installé et autorisation, compilez `rustc finite_oracle.rs`, puis lancez le binaire et relancez-le avec `--mutant` (sous Windows, `finite_oracle.exe`). Attendu : 2601 cas/0 différence/sortie 0 ; mutant 1275 différences/sortie 2. Déductions analytiques, le programme n'a pas été exécuté.

## Exercice

Combien de montants positifs admis ? Ajoutez trois entrées hostiles au-delà de l'énumération.

<details>
<summary>Solution</summary>

1326−51=1275. Essayez un texte négatif, une valeur non entière et 256. Avec un parseur réel, ajoutez champs dupliqués ou texte malformé. Séparez les reçus de preuve, comparaison finie, parseur et intégration.

</details>

## Sources primaires

[Research release](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md)

[Threat model](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md)
