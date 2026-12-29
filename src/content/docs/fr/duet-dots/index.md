---
title: Claude Duet et ChatGPT Dots - Mission
description: Apprendre à coordonner des assistants proactifs par objectifs, preuves et décisions humaines, sans confondre activité et livraison.
sidebar:
  label: Mission
  order: 0
---

## Mission

Faire avancer un portefeuille de projets sans passer la journée à relancer des conversations. Un assistant connaît le contexte et coordonne; un autre produit ou vérifie une tranche précise; l'humain conserve les décisions engageantes.

Ce cours complète la [programmation agentique](../agentic-coding/) et [Gaia, coordination avec preuves](../gaia/). Il ne demande ni abonnement supplémentaire, ni API, ni installation d'un agent. Les exercices sont reproductibles avec Node.js déjà installé. Toutes les données de laboratoire sont fictives; les cas suivent des formes de problèmes réellement rencontrées dans des projets de rendu et de suivi, sans publier leurs données, messages ou chemins.

:::note[Produits et méthode, 27 décembre 2026]
[Claude Duet](https://claude.com/product/claude-duet) et les [dots de ChatGPT](https://openai.com/index/introducing-dots/) sont documentés comme des assistants proactifs. Leurs capacités dépendent des comptes, connecteurs et permissions. Le protocole de coopération décrit ici est une **convention que nous construisons**, pas une intégration native entre les deux produits. Les exemples ne supposent ni accès réciproque aux conversations, ni transport automatique, ni contrôle permanent d'un ordinateur.
:::

### Prérequis

- Savoir lire une issue et un rapport de test; les notions de branche, commit et SHA-256 suffisent.
- Pour le laboratoire facultatif : [Node.js](https://nodejs.org/) avec le module de test intégré (aucune dépendance NPM).
- Disposer d'une copie de travail, pas d'une installation de production. Aucun accès aux comptes réels n'est nécessaire.

## Plan

| # | Leçon | Résultat |
|---|---|---|
| 1 | [Deux assistants, une responsabilité](01-roles/) | Choisir la bonne interface, limiter les accès. |
| 2 | [Outcomes et mandats](02-outcomes/) | Définir un résultat et un seul responsable. |
| 3 | [Relais, ACK et décisions](03-handoffs/) | Rejouer sans doubler le travail. |
| 4 | [Preuves et confidentialité](04-evidence/) | Refuser un faux vert et une fuite. |
| 5 | [Mini-usine et harnais](05-factory/) | Exécuter le laboratoire et suivre les blocages. |
| 6 | [Expérimenter les règles](06-learning/) | Mesurer ce qui aide, conserver les garde-fous. |

## Ressources

- [Prise en main Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) et [prise en main des dots](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot), documentation officielle.
- [Anthropic, harnesses for long-running agents](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) et [scaling agents](https://www.anthropic.com/institute/scaling-agents), recherche.
- [METR, évaluation des contrôles (22 décembre 2026)](https://metr.org/blog/2026-12-22-anthropic-control-assessment/) et [horizons de tâches](https://metr.org/time-horizons/), recherche indépendante.
- [Vidéo de Ray Amjad](https://youtu.be/XUOJmBQdM5E?is=YnZR__QxMpkDL3Ll) : support de discussion, pas une preuve des fonctionnalités d'un produit. Les idées repérées sont mises à l'épreuve dans les leçons, pas reproduites mot à mot.
- [Journal et synthèse](journal/) : résultats, réserves et questions ouvertes.
