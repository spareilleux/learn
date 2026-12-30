---
title: "4 - Coordonner un autre assistant"
description: "Coordonner un autre assistant"
sidebar:
  order: 4
---

[Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) et [ChatGPT Dots](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) sont des outils distincts. Le coordinateur émet un mandat borné, le producteur fournit une révision exacte et ses preuves, un relecteur indépendant évalue. C'est une convention de travail, pas une interopérabilité intégrée. Éviter de partager l'historique privé.

Le [laboratoire de collaboration](../../duet-dots/05-factory/) propose un exercice synthétique de relais ; il ne prouve pas une intégration native.

## Un relais reproductible

- Coordinateur : cible, révision, actions autorisées, exclusions et critères.
- Producteur : empreinte du livrable, commandes, sorties, échecs connus.
- Relecteur : verdict indépendant, premier blocage et prochain test.
- Humain : trancher les actes conséquents ; ne pas transformer une revue en déploiement.

Ne pas accepter une révision périmée. Garder un seul responsable actif pour toute ressource partagée.

## Exercice

Deux producteurs ont modifié le même rendu ; l'un annonce des tests verts.

<details>
<summary>Solution</summary>

Geler les deux révisions, choisir un responsable, réconcilier sur une copie et rejouer les contrôles de l'intégration. Le relecteur n'écrit pas le changement combiné.

</details>
