---
title: "3 - Nuage, ordinateur et QA"
description: "Nuage, ordinateur et QA"
sidebar:
  order: 3
---

Revue statique, rejeu CPU, comparaison GPU et essais physiques apportent des preuves différentes. Vérifier disponibilité réelle, disque, mémoire, révision exacte, commande et code de sortie. Sans accès local, continuer le travail nuage indépendant sans inventer de preuve native.

## Petite échelle de preuves

| Niveau | À relever | Limite |
|---|---|---|
| Source | Diff exact, fichier et ligne | Non exécuté |
| CPU | Commande, code de sortie, cas et résultat | Pas de preuve d'image ou de physique |
| Natif | Identité build/ressources, matériel, pose et capture réelle | Pas de certification physique |
| Restauration | État initial et nouvelle capture | Pas de promotion automatique |

Une preuve native exige un appareil disponible ; une étiquette d'état ne suffit pas.

## Exercice

Un film dans le nuage est beau, mais l'application interactive ne correspond pas.

<details>
<summary>Solution</summary>

Capturer A/B/A avec même caméra, lumière, définition et GPU. Comparer pixels et performances ; restaurer puis vérifier l'original. Un rendu logiciel ne démontre pas la parité native.

</details>
