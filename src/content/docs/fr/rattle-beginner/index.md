---
title: "Rattle pour débutants — Mission"
description: "Apprendre contrats, obligations, invariants et preuves indépendantes."
sidebar:
  order: 0
---

## Mission

Apprenez à lire et rédiger de petits contrats relisibles avant d'expérimenter la programmation système assistée par la preuve. Neuf leçons suivent un registre fictif. Des bases de programmation et d'arithmétique suffisent, sans Rust. Chaque leçon comporte explication, exercice et solution.

**Préversion de recherche, pas de production :** Rattle initial d'Anthropic, 17 décembre 2026, commit `3237c1496bb7566637d2bacf51c67d8c984d4e56`. Le frontal source→MIR est de confiance ; le théorème du backend s'applique sous les hypothèses du modèle formel et sans code étranger. Failles de solidité connues, épuisement des ressources, confiance compilateur/AnTT restent des limites. Exemples SOURCE_READ / NOT_RUN ; aucune compilation vérifiée, preuve certifiée ni publication annoncée.

## Parcours

1. [Pourquoi écrire des preuves ?](01-proof-and-tests/)
2. [L’outillage et le premier crate](02-toolchain/)
3. [Arithmétique et bornes non signées](03-types-and-overflow/)
4. [Contrats et totalité](04-contracts/)
5. [AnTT et les buts de preuve](05-proof-assistant/)
6. [Invariants et propriété](06-invariants/)
7. [Boucles, induction et mesures](07-loops/)
8. [Comparer et attaquer le contrat](08-mutation-and-boundaries/)
9. [Projet final : une admission de ressources contrôlée](09-capstone/)

## Sources primaires

- [Research release](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md)
- [Compiler and build](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/README.md)
- [Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)
- [Language reference](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/REFERENCE.md)
- [AnTT primer](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/primer.md)
- [External crate example](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/tests/outside/MODULE.bazel)
- [Threat model](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md)

[Journal](journal/)
