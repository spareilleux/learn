---
title: "Journal"
description: "Apprendre Blood 0.0.25 en huit leçons progressives sourcées et un mini-projet numérique borné."
sidebar:
  order: 99
---

## Progression

- [x] 1. [Premier programme et outils](../01-first-program/) — source / NOT_RUN
- [x] 2. [Variables et types](../02-variables-and-types/) — source / NOT_RUN
- [x] 3. [Conditions, boucles et collections](../03-conditions-loops/) — source / NOT_RUN
- [x] 4. [Structures, enums et Option](../04-records-enums-options/) — source / NOT_RUN
- [x] 5. [Possession, emprunts et transfert](../05-ownership/) — source / NOT_RUN
- [x] 6. [Effets, erreurs et services](../06-effects-and-errors/) — source / NOT_RUN
- [x] 7. [Tests, propriétés et limites](../07-testing-and-properties/) — source / NOT_RUN
- [x] 8. [Interopérabilité et mini-projet](../08-interop-and-capstone/) — source / NOT_RUN
- [ ] Blood 0.0.25 — check / test / run
- [ ] Windows / Linux / macOS CI

## Expériences

| Question | Hypothesis | Result | Verdict |
|---|---|---|---|
| Integer reference | 12 expected synthetic fixtures | 12/12 Python 3.14.2 oracle | Arithmetic only; Blood NOT_RUN |

## 2026-12-30 - Premier cours sourcé et contrôle arithmétique

- [Blood v0.0.25](https://github.com/anomalyco/blood/releases/tag/v0.0.25), [427981f4d5a53da52eaa1f70b75170bd23c2de46](https://github.com/anomalyco/blood/commit/427981f4d5a53da52eaa1f70b75170bd23c2de46).
- Hypothèse écrite avant mesure : un oracle entier concorde avec 12 cas acceptés/refusés fixés manuellement. Exécuter l'oracle séparé, pas Blood. Le résultat est indiqué ci-dessous; il ne prouve ni performance ni compilateur.
- L'oracle Python séparé (bibliothèque standard) a retrouvé les 12 résultats attendus (12/12). Les 8 sources de leçons Blood et tous leurs tests restent NOT_RUN.
- Sources et commandes [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) : **NOT_RUN** dans ce cours. La syntaxe a été confrontée aux guides et exemples officiels épinglés, pas à un compilateur local. Les résultats attendus et les refus ne sont pas des sorties capturées.

## A vérifier

Jouer exactement Blood 0.0.25 dans un laboratoire jetable autorisé; noter version, OS, sorties effectives de check/test/run, diagnostics des refus, état du cache et mesures comparatives. Ne pas demander publication ni déclarer un test du compilateur vert sans preuve.

## Questions ouvertes

Le contrat versionné du worker reste-t-il utile après mesure du coût de démarrage? Quel contrat de données adopter seulement après parité indépendante? Quels chemins Windows sont effectivement pris en charge?
