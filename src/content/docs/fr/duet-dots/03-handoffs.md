---
title: 3 - Relais, ACK et boîte de décisions
description: Produire un handoff vérifiable, rejouer sans doublon et escalader uniquement les vraies décisions.
sidebar:
  order: 3
---

Un handoff est un petit reçu technique, pas un résumé de conversation. Les [harnesses d'agents longs](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) montrent l'intérêt d'artefacts durables pour reprendre le travail après une interruption. Notre convention :

| Champ | Sens |
|---|---|
| outcome, delivery ID | Clé stable du résultat et de cette livraison |
| writer, reviewer | Identités autorisées distinctes |
| kind | DELIVERED ou BLOCKED |
| receipt | SHA-256 du reçu, jamais simplement « vert » |
| limits | CPU_ONLY, source seulement, non déployé, etc. |
| ACK | Reçu même ID et même empreinte : pas de nouveau travail |

~~~mermaid
flowchart LR
  A[Producteur] -->|Livraison ou blocage| B[Coordinateur]
  B -->|ACK idempotent| A
  B --> C[Relecteur]
  C --> D{Preuve suffisante ?}
  D -->|Non| A
  D -->|Oui - décision nécessaire| E[Humain]
~~~

Une livraison peut arriver deux fois. Même ID et même empreinte : acquitter, sans écrire une seconde entrée. Même ID, empreinte différente : conflit, ne pas écraser. Une absence d'ACK n'autorise ni à envoyer une seconde fois une action extérieure ni à contourner la permission. Enregistrer les transitions utiles, plutôt que des messages à chaque seconde.

Le coordinateur prépare une inbox de décisions : choix réel entre options, impact, preuve et propriétaire. Un échec CI est un blocage technique; l'humain ne doit pas être invité à « approuver » le faux vert. Un résultat positif peut nécessiter un accord de promotion, séparé de la qualification.

## Exercice

Le reçu arrive deux fois, puis une troisième fois avec le même ID mais un autre digest. La première revue constate une preuve obsolète. Quelle action prendre ?

<details>
<summary>Solution</summary>

ACK initial, ALREADY_ACKED au rejeu exact, CONFLICT pour le troisième. L'entrée originale reste immuable. Le coordinateur ouvre une reprise technique de qualification du candidat courant et ne demande pas d'accord de promotion. Le laboratoire de la [leçon 5](../05-factory/) teste précisément ces transitions.
</details>
