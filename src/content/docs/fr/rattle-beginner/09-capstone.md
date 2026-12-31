---
title: "9 — Projet final : une admission de ressources contrôlée"
description: "Projet final : une admission de ressources contrôlée"
sidebar:
  order: 9
---

## Exemple commenté

Concevez un registre fictif hors ligne : crédits courants et demandés 0..50, sortie ADMIS avec reste exact ou REFUSÉ sans changement. Le parseur a ses propres raisons de refus. Appelez la fonction pure conditionnelle après admission dynamique et comparez la version hôte à un oracle indépendant. Relisez contrat exact, dépendances et hypothèses. Séparez registre d'origine et résultat candidat. Le modèle est pédagogique, pas une autorité de pilotage ou de déploiement.

Relais : `code/rattle-beginner/lab/README.md` explique les commandes Bazel et Rust proposées ainsi que l'exercice de mutation. Préservez le registre initial et la révision exacte des sources ; séparez les reçus de preuve et de comparaison externe. Aucun de ces fichiers n'a été publié ou exécuté ici.

## Exercice

Préparez un tableau de preuves : build vérifié, mutant refusé, rejeu fini, intégration non essayée. Le déploiement est-il GO ?

<details>
<summary>Solution</summary>

Consignez révisions des sources et compilateur, spécification, commandes, sorties, axiomes et base de confiance. Le mutant doit échouer pour la bonne raison ; le rejeu documente les 2601 cas et exclusions ; l'intégration reste NOT_RUN. GO recherche bornée si les preuves existent réellement ; HOLD déploiement. Le cours n'a lancé aucune preuve ni outillage.

</details>

## Sources primaires

[Research release](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md)

[Threat model](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md)
