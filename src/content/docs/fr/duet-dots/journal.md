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
- [x] Build complet et publication du site (GitHub Pages).
- [x] Contrôles du laboratoire et de navigation sous Windows, Linux et macOS en CI.
- [ ] Pilote sur deux comptes réels avec permissions explicites et mesure du temps humain gagné (NOT_RUN).

## Expériences

| Question | Hypothèse avant mesure | Résultat | Verdict |
|---|---|---|---|
| Le réducteur refuse-t-il les preuves obsolètes et les doublons ? | À triplet changé, preuve STALE; à reçu rejoué, aucun nouvel événement. | 18 tests, 18 réussis, 0 échec ([code](https://github.com/spareilleux/learn/tree/main/code/duet-dots)). | Confirmé dans la fixture CPU, pas dans les produits ni un moteur. [Entrée](#2026-12-27---laboratoire-déterministe) |

## 2026-12-27 - Concevoir une coopération explicite

Lecture des docs [Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) et [dots](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot). La convention de relais avec outcome, digest, limites et ACK n'est pas une intégration interop native. Employer un producteur et un relecteur séparés. Cas rendus fictifs : tests d'asset, contrôle de qualité, projection de blocages, vérification d'origine d'un fichier. Un test CPU ne doit jamais devenir un badge de rendu. Une projection historique ne devient pas « live ».

## 2026-12-27 - Laboratoire déterministe

Commande Node.js de la [leçon 5](../05-factory/) exécutée sous Windows. Dix-huit contrôles passent; zéro appel modèle ou API. Les contre-exemples head/base/test-merge, données non mesurées, expiration, auto-revue et reprise idempotente donnent des résultats distincts. La sortie agrégée n'inclut aucun nom ou reçu réel. Le laboratoire ne prouve ni des contrôles utilisateurs natifs ni une économie de temps réelle.

Relecture indépendante : trois tests de mutation initialement en échec (identités non textuelles, date impossible, identifiant de reçu objet) passent après validation stricte des types et de l'heure UTC. Cinq contrôles de navigation passent aussi.

## 2026-12-29 - Publication du cours et build du site

[PR #226](https://github.com/spareilleux/learn/pull/226) fusionnée au commit [d5a2ac6](https://github.com/spareilleux/learn/commit/d5a2ac6323c679d55d504b4a582e0faba0651135). Les [contrôles du cours](https://github.com/spareilleux/learn/actions/runs/52453214125) après fusion ont réussi sous Windows, Ubuntu et macOS pour le laboratoire et la navigation. Le [contrôle des liens internes](https://github.com/spareilleux/learn/actions/runs/52453214167) a exécuté le build complet et vérifié les liens ; le [déploiement Pages](https://github.com/spareilleux/learn/actions/runs/52453214283) a réussi. Ce sont uniquement des résultats de publication du cours et de CI. La coopération réelle sur deux comptes et le gain de temps humain restent non mesurés.

## Synthèse utile

1. [Outcome](../02-outcomes/) : garder un résultat stable, pas une file infinie.
2. [Relais](../03-handoffs/) : une livraison, un ACK, une seule autorité d'écriture.
3. [Preuve](../04-evidence/) : lier la mesure au candidat, à la portée et à la date; séparer provenance, droits et réalité native.
4. [Harnais](../05-factory/) : cas RED/vert, vue agrégée et inbox humaine réduite.
5. [Expérience](../06-learning/) : comparer avant de retirer les règles; la recherche ne fixe pas le nombre idéal d'agents ni un gain universel.

## A vérifier

- Revérifier le laboratoire et les routes aux futures révisions concernées ; le build du site et la CI des trois OS ont déjà réussi.
- Disponibilité et permissions réelles des produits selon compte; pas de démonstration de connecteur ni de transfert en arrière-plan dans ce cours.
- Vidéo : lien et repères de discussion conservés; pas de vérification directe du contenu audiovisuel complet.
- Mesure du temps humain gagné et des interruptions dans un petit pilote avec accord explicite.

## Questions ouvertes

- Quel seuil justifie de passer d'une à deux voies indépendantes ?
- Quelle preuve minimale permet une revue sans exposer le contenu privé ?
- Comment mesurer le taux de mandats bloqués sans demander au coordinateur de s'auto-noter ?
