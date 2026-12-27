---
title: 2 - Outcomes avant tâches
description: Transformer une demande ouverte en mandat borné, avec résultat observable et contraintes.
sidebar:
  order: 2
---

Un *outcome* décrit la différence observable pour le lecteur ou l'utilisateur. « Créer cinq tâches » décrit de l'activité. « La fonction est désactivée par défaut et refuse un actif manquant lorsqu'on l'active » décrit un résultat vérifiable.

Un contrat minimal :

| Champ | Exemple pédagogique |
|---|---|
| Identifiant stable | outcome-1 |
| Résultat / critères | OFF au démarrage; ON vérifie l'actif exact; refus explicite |
| Propriétaire / relecteur | Builder / Reviewer, distincts |
| Révision | head, base, test-merge |
| Périmètre | Copie de travail; aucune modification stable |
| Budget / arrêt | Trois voies au plus; arrêt au refus ou preuve absente |
| Preuve | Commande de test, entrée, digest, résultat, limites |

L'architecture proposée est une application des principes de [Building effective agents](https://www.anthropic.com/research/building-effective-agents) : commencer avec le flux le plus simple qui satisfait la demande, puis déléguer les parties indépendantes. Un bon mandat précise aussi ce qui est **hors** du résultat : visualiser une surface n'atteste ni mouvement, ni collision, ni propriété mécanique. Le choix de l'exécution reste au producteur à l'intérieur du contrat.

Avant de planifier une nouvelle tâche, vérifie si un mandat actif couvre déjà cet outcome. Un seul écrivain possède chaque artefact. Deux propositions peuvent être étudiées en parallèle seulement si elles ont des espaces de travail distincts et un même test d'acceptation.

## Exercice

Réécris « améliorer les réglages du rendu » sous forme de mandat. Inclus une fonctionnalité nouvelle et une exclusion.

<details>
<summary>Solution</summary>

Développer une lecture générique de trois types (booléen, enum, entier borné) à partir d'un catalogue, dans une copie. Ajouter un réglage déjà lié au moteur uniquement en JSON doit le faire apparaître sans modifier le code de l'interface. Une valeur inconnue, une dépendance non satisfaite ou une tentative d'écriture sur un réglage de démarrage doit échouer. La configuration par défaut ne change pas. Aucun nouvel environnement, chemin de fichier arbitraire ou commande système n'est exposé.
</details>
