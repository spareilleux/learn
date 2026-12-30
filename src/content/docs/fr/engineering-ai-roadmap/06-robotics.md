---
title: "6 - Robotique simulée"
description: "Robotique simulée"
sidebar:
  order: 6
---

## Concept

Un repère fixe directions et unités. La cinématique décrit le mouvement, la dynamique tient compte de la masse, de la force et du contact. Capteurs simulés et incertitudes doivent être explicites.

## Exemple

Un rover virtuel s'arrête sur un parcours plat dans un rejeu nominal, mais une deuxième trace montre un saut de position à l'arrêt. Aucun robot physique n'a été testé.

## Exercice

Proposer un oracle indépendant de simulation pour le mouvement et l'arrêt.

<details>
<summary>Solution</summary>

Relever pose, vitesse et contact horodatés ; exiger une continuité de position bornée et un arrêt conforme aux entrées contrôlées, répéter avec surface simulée et incertitude capteur perturbées. Séparer acceptation virtuelle et validation matérielle.

</details>

[Journal d'apprentissage](../journal/)
