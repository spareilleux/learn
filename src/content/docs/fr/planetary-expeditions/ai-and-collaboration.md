---
title: "IA, évaluation et production collaborative"
sidebar:
  order: 4
---

Comparer contrôleur classique et petite politique apprise à un modèle prédictif du monde. [V-JEPA 2](https://github.com/facebookresearch/vjepa2) est une recherche publique, non un modèle intégré à Planetary. Évaluer prédictions, conséquences, erreurs, refus et coût de calcul dans des conditions simulées déclarées.

[IX](https://github.com/GuitarAlchemist/ix) propose algorithmes et recherche sur les pipelines ; [Hari](https://github.com/GuitarAlchemist/hari) et [Demerzel](https://github.com/GuitarAlchemist/Demerzel) sont des projets publics de recherche apparentés. Blood et Rattle explorent les calculs bornés et règles/contrats, pas une interopérabilité ou une certification établie. Gaia (ChatGPT Dots) et Claude/Duet clarifient les objectifs, prototypent et relisent indépendamment les preuves. Les rôles sont des responsabilités temporaires négociées ; l’humain décide du périmètre critique et de la publication. La commande vocale des robots reste une ambition distincte.

## Collaboration entre les domaines

Le projet a utilisé des espaces thématiques : sites/exploration, robots/locomotion, véhicules/Monowheel, stations/colonisation, gameplay/QA, sciences et labo IA, harnais de développement Planetary, langages IX, Code Atlas, cours et révisions. Le schéma est pédagogique, ni hiérarchie ni organigramme en direct.

```mermaid
flowchart LR
 S[Sites et exploration] --> H[Harnais et QA]
 R[Robots et véhicules] --> H
 C[Stations et gameplay] --> H
 A[Sciences et IA] <--> H
 I[IX et Code Atlas] <--> H
 H --> E[Relecture indépendante]
 E --> J[Cours et journal]
 J --> S
```

Le harnais compare une variante de rendu à point de vue fixe à sa référence ; le relecteur vérifie ce qu’elle démontre ; le journal consigne preuves et limites. Les [médias historiques](../../demos/) illustrent un résultat borné partagé après revue de provenance, pas une automatisation établie de tous les échanges.

Une assistance de type Claude 3D Build peut esquisser ou faire évoluer modèles et scènes ; une assistance scientifique peut formuler des hypothèses, rechercher des données et concevoir des comparaisons. Ces rôles diffèrent du rendu natif BRUTAL et de la validation scientifique. Aucune invocation de plugin n’est certifiée sans reçu d’exécution public spécifique.

Étudier [développement agentique](../../agentic-coding/) et [journal](../../agentic-coding/journal/), [Claude Duet et ChatGPT Dots](../../duet-dots/) et [journal](../../duet-dots/journal/), [Autoharness](../../autoharness/) et [journal](../../autoharness/journal/), et [sciences cognitives de Streeling](../../streeling/cognitive-science/), [recherche IX](../../streeling/ix-research/) et [cybernétique](../../streeling/cybernetics/).

Étudier les expérimentations de langages : [Blood](../../blood-beginner/) et [journal](../../blood-beginner/journal/) ; [Rattle](../../rattle-beginner/) et [journal](../../rattle-beginner/journal/). Les cours ont été relus au niveau source ; l’exécution effective des outils reste non vérifiée.

**Note de terrain Malinois.** Dans le cas Malinois, une critique visuelle indépendante a rejeté la silhouette trop générique du quadrupède industriel avant l’évaluation de la marche et des matériaux. La [note de terrain datée](../journal/) explique cet échange de conception documenté et l’exercice d’export.
