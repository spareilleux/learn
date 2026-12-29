---
title: 5 - Mini-usine logicielle et harnais
description: Construire un réducteur sans autorité qui teste les états, la déduplication et l’inbox.
sidebar:
  order: 5
---

Le harnais n'est pas seulement la CI : c'est l'ensemble qui rend chaque transition lisible et testable. Un plan de résultats, une file de mandats, des journaux immuables, des contrôles indépendants et une projection en lecture seule peuvent suffire. Un système de données ou un graphe de dépendances devient pertinent si le volume le justifie.

### Laboratoire local

Le code est dans [code/duet-dots](https://github.com/spareilleux/learn/tree/main/code/duet-dots). Depuis la racine du dépôt :

~~~sh
node --test code/duet-dots/lab.test.mjs
~~~

Exécuté sous Windows le 27 décembre 2026 : 18 tests, 18 réussis, 0 échec. Linux/macOS à vérifier. Ce laboratoire n'appelle **aucun** modèle, service ou API; il ne démarre aucun processus d'agent. Toute donnée est synthétique. Les tests utilisent [node:test](https://nodejs.org/api/test.html) et la bibliothèque standard.

Le réducteur qualifie un reçu sur le triplet head/base/merge. Il distingue obsolescence, mesure absente, refus et état prêt pour revue. La fonction handoff enregistre un seul événement par ID et empreinte; la projection ne renvoie que des comptes, jamais les reçus ou noms. La fonction inbox ne produit une décision que pour un état admissible qui requiert effectivement un accord. L'autorité de sortie est NONE_READ_ONLY.

Les chaînes qui identifient producteur et relecteur sont ici des valeurs de fixture, pas des identités authentifiées. Un harnais de production doit authentifier les acteurs, lier les octets réels et la politique de confiance, et imposer les permissions en dehors du réducteur.

### Exercice A (RED → GREEN)

Dans une copie de laboratoire, supprime provisoirement le contrôle de la base courante dans la fonction de comparaison. Lance le test. Quel échec attendrais-tu ? Remets le contrôle, relance. Il ne faut pas affaiblir l'acceptation pour obtenir du vert.

<details>
<summary>Solution</summary>

Le cas "changed base -> stale" détecte l'erreur. Après remise du contrôle, la mesure requalifie uniquement le triplet exact. Un test négatif garde la preuve d'un changement futur.
</details>

### Exercice B

Propose une vue de travail avec trois voies actives et un backlog de blocages. L'humain essaie d'approuver un échec mesuré.

<details>
<summary>Solution</summary>

Une voie par outcome et propriétaire, dépendances écrites, reçu à chaque transition. Le blocage technique reste dans la file technique. Une copie de la projection vers le téléphone ne contient que les comptes et l'autorité. Le passage d'un candidat à la scène stable reste une action séparée, sous permission, avec preuve de retour arrière.
</details>
