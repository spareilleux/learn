---
title: "Journal — Rattle pour débutants"
description: "Progrès datés et limites des preuves."
sidebar:
  order: 99
---

## Progression

- [x] 1. [Pourquoi écrire des preuves ?](../01-proof-and-tests/) — source / NOT_RUN
- [x] 2. [L’outillage et le premier crate](../02-toolchain/) — source / NOT_RUN
- [x] 3. [Arithmétique et bornes non signées](../03-types-and-overflow/) — source / NOT_RUN
- [x] 4. [Contrats et totalité](../04-contracts/) — source / NOT_RUN
- [x] 5. [AnTT et les buts de preuve](../05-proof-assistant/) — source / NOT_RUN
- [x] 6. [Invariants et propriété](../06-invariants/) — source / NOT_RUN
- [x] 7. [Boucles, induction et mesures](../07-loops/) — source / NOT_RUN
- [x] 8. [Comparer et attaquer le contrat](../08-mutation-and-boundaries/) — source / NOT_RUN
- [x] 9. [Projet final : une admission de ressources contrôlée](../09-capstone/) — source / NOT_RUN
- [ ] Linux: Rattle / AnTT
- [ ] Rust finite oracle
- [ ] Learn site build

## 2026-12-17 - Publication amont

Le commit public initial introduit Rattle et AnTT comme outils de recherche. Les sources et limites documentées font foi. [Commit](https://github.com/anthropics/rattle/commit/3237c1496bb7566637d2bacf51c67d8c984d4e56)

## 2026-12-30 - Cours fondé sur les sources

Sources primaires épinglées relues ; neuf leçons en trois langues. Les exemples arithmétiques sont déduits analytiquement, pas des preuves exécutées ni des mesures. Aucun outillage, preuve formelle, oracle Rust ou build du site n'a tourné. Le dossier de code contient un laboratoire pur et un oracle fini indépendant.

## À vérifier

Utiliser une chaîne Linux existante autorisée et conserver le compilateur réel, les sorties de preuve, codes de retour et empreintes ; muter une copie isolée. Comparer les résultats de l'oracle Rust séparément et compiler Learn après relecture indépendante. Aucune prétention de production ou de déploiement.

## Questions ouvertes

Quand une vérification complète peut-elle être reproduite ? Les mutations et entrées hors domaine échouent-elles pour les raisons voulues ? Que montre la comparaison des frontières entre langages ?
