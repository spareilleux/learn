---
title: Journal - Duet et Dots
description: Progression, expériences, limites et prochaines vérifications du cours.
sidebar:
  order: 99
---

## Progression

- [x] Documentation officielle et rôles distincts.
- [x] Outcomes, mandats, handoffs et inbox humaine.
- [x] Preuves, confidentialité et permissions.
- [x] Laboratoire déterministe, 18 tests Windows.
- [x] Méthode expérimentale et lectures critiques.
- [ ] Démonstration sur deux comptes réels avec permissions explicites.
- [ ] Évaluer un véritable gain de temps et valider la publication du site.

## Expériences

| Question | Hypothèse avant mesure | Résultat | Verdict |
|---|---|---|---|
| Le réducteur refuse-t-il les preuves obsolètes et les doublons ? | À triplet changé, preuve STALE; à reçu rejoué, aucun nouvel événement. | 18 tests, 18 réussis, 0 échec ([code](https://github.com/spareilleux/learn/tree/main/code/duet-dots)). | Confirmé dans la fixture CPU, pas dans les produits ni un moteur. [Entrée](#2026-12-27---laboratoire-déterministe) |

## 2026-12-27 - Concevoir une coopération explicite

Lecture des docs [Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) et [dots](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot). La convention de relais avec outcome, digest, limites et ACK n'est pas une intégration interop native. Employer un producteur et un relecteur séparés. Cas rendus fictifs : tests d'asset, contrôle de qualité, projection de blocages, vérification d'origine d'un fichier. Un test CPU ne doit jamais devenir un badge de rendu. Une projection historique ne devient pas « live ».

## 2026-12-27 - Laboratoire déterministe

Commande Node.js de la [leçon 5](../05-factory/) exécutée sous Windows. Dix-huit contrôles passent; zéro appel modèle ou API. Les contre-exemples head/base/test-merge, données non mesurées, expiration, auto-revue et reprise idempotente donnent des résultats distincts. La sortie agrégée n'inclut aucun nom ou reçu réel. Le laboratoire ne prouve ni des contrôles utilisateurs natifs ni une économie de temps réelle.

Relecture indépendante : trois tests de mutation initialement en échec (identités non textuelles, date impossible, identifiant de reçu objet) passent après validation stricte des types et de l'heure UTC. Cinq contrôles de navigation passent aussi.

## Synthèse utile

1. [Outcome](../02-outcomes/) : garder un résultat stable, pas une file infinie.
2. [Relais](../03-handoffs/) : une livraison, un ACK, une seule autorité d'écriture.
3. [Preuve](../04-evidence/) : lier la mesure au candidat, à la portée et à la date; séparer provenance, droits et réalité native.
4. [Harnais](../05-factory/) : cas RED/vert, vue agrégée et inbox humaine réduite.
5. [Expérience](../06-learning/) : comparer avant de retirer les règles; la recherche ne fixe pas le nombre idéal d'agents ni un gain universel.

## A vérifier

- Parité des exercices sur Linux et macOS, build complet du site avant publication.
- Disponibilité et permissions réelles des produits selon compte; pas de démonstration de connecteur ni de transfert en arrière-plan dans ce cours.
- Vidéo : lien et repères de discussion conservés; pas de vérification directe du contenu audiovisuel complet.
- Mesure du temps humain gagné et des interruptions dans un petit pilote avec accord explicite.

## Questions ouvertes

- Quel seuil justifie de passer d'une à deux voies indépendantes ?
- Quelle preuve minimale permet une revue sans exposer le contenu privé ?
- Comment mesurer le taux de mandats bloqués sans demander au coordinateur de s'auto-noter ?
