---
title: "Blood pour débutants - Mission"
description: "Apprendre Blood 0.0.25 en huit leçons progressives sourcées et un mini-projet numérique borné."
sidebar:
  label: Mission
  order: 0
---

:::note[État des vérifications]
Sources et commandes [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) : **NOT_RUN** dans ce cours. La syntaxe a été confrontée aux guides et exemples officiels épinglés, pas à un compilateur local. Les résultats attendus et les refus ne sont pas des sorties capturées.
:::

## Pourquoi ce cours

[Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) — Blood, le langage d'Anomaly/OpenCode, compile vers du code natif et WebAssembly. Il explore la déclaration des services utilisés, les erreurs typées, la possession sans paramètres de durée de vie explicites et les tests intégrés. Ce cours s'adresse aux débutants et aux développeurs C#/Rust qui veulent comparer les modèles. Il ne recommande pas de remplacer les systèmes stables. La version 0.0.25 est pré-alpha, sujette aux ruptures avant 1.0; le vérificateur de possession présente des lacunes connues et la cryptographie/TLS n'est pas auditée. ([security](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)).

## Mission et objectifs

Lire et écrire de petites fonctions, choisir les types et unités, modéliser l'absence, raisonner sur la possession, expliciter les effets, tester une propriété et concevoir un composant numérique borné comparable à Rust ou C#. Le mini-projet porte sur des statistiques de terrain synthétique : aucun accès au moteur, GPU, véhicule physique ni terrain réel.

## Prérequis et premier environnement

Utilise un laboratoire jetable ou une CI revue, avec Blood 0.0.25 déjà installé. Prérequis publiés : macOS 15+ Apple Silicon avec Xcode Command Line Tools; Linux x86-64 (Haswell/Zen ou plus récent), Linux arm64, glibc 2.27+ et Clang 16+; Windows 10/11 x86-64 est expérimental et demande son outillage documenté. Suis la version et le guide de plateforme, inspecte les installateurs et sommes de contrôle publiées avant usage. Ne lance pas d'installateur non revu ni n'accorde des privilèges supplémentaires pour suivre la leçon. Sans compilateur compatible, suis les explications et exercices mathématiques hors ligne. [Windows](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/windows-bootstrap.md) · [Package/toolchain](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/packages.md).

## Comment suivre les leçons

Chaque leçon comporte un petit exemple Blood proposé, un comportement attendu, un piège fréquent et une solution repliable. Les fichiers dans code/blood-beginner sont des candidats source. Utilise blood check, blood test, puis blood run uniquement dans un laboratoire autorisé en conservant la version épinglée. Sépare les journaux réels des attentes. L'oracle entier indépendant ne vérifie que des cas arithmétiques synthétiques, pas Blood.

## Plan

| # | Plan |
|---|---|
| 1 | [Premier programme et outils](01-first-program/) |
| 2 | [Variables et types](02-variables-and-types/) |
| 3 | [Conditions, boucles et collections](03-conditions-loops/) |
| 4 | [Structures, enums et Option](04-records-enums-options/) |
| 5 | [Possession, emprunts et transfert](05-ownership/) |
| 6 | [Effets, erreurs et services](06-effects-and-errors/) |
| 7 | [Tests, propriétés et limites](07-testing-and-properties/) |
| 8 | [Interopérabilité et mini-projet](08-interop-and-capstone/) |
| - | [Journal](journal/) |

## Ressources primaires

- [Release v0.0.25](https://github.com/anomalyco/blood/releases/tag/v0.0.25) · [Commit 427981f4d5a53da52eaa1f70b75170bd23c2de46](https://github.com/anomalyco/blood/commit/427981f4d5a53da52eaa1f70b75170bd23c2de46)
- [README](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md) · [Guide index](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/README.md) · [Examples](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/examples/README.md)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
- [Compiler workflow](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/compiler-workflow.md)
- [Windows bootstrap](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/windows-bootstrap.md)
