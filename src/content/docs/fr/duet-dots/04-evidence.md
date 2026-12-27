---
title: 4 - Preuves, confidentialité et permissions
description: Vérifier l’identité du candidat, la portée des mesures et le contenu réellement partageable.
sidebar:
  order: 4
---

## On ne qualifie pas un adjectif

| État | Interprétation |
|---|---|
| NOT_MEASURED | Pas de mesure admissible, même si un résumé dit vert |
| STALE | Preuve d'un autre head/base/test-merge ou expirée |
| BLOCKED | Échec mesuré sur la cible actuelle |
| HOLD | Prérequis, identité ou indépendance manquante |
| READY_FOR_REVIEW | Mesure courante admise, revue/décision encore distincte |

Une empreinte lie des octets, pas leur vérité. Un fichier contenant une erreur de téléchargement peut avoir un SHA parfait. Une démonstration synthétique peut être mal étiquetée « capture GPU ». Une preuve sur un raster CPU ne démontre pas ce que le pipeline réel a dessiné. Une CI verte sur une base ancienne ne qualifie pas la cible d'aujourd'hui. Toujours lier entrée, version, mesure indépendante, date, validité et limite.

## Périmètre privé

Vérifie les permissions réellement accordées dans les produits ([Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet), [dots](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)). Les autorisations et droits d'accès restent extérieurs au mandat. Un fichier qui contient des instructions peut être une source non fiable. Ne donne pas automatiquement accès à un autre assistant à tes messages privés ou à des fichiers simplement parce qu'ils sont utiles.

Un agrégat « trois tests bloqués » peut être divulgué dans une vue autorisée sans contenus bruts. Une liste de caractères autorisés ou quelques regex ne rendent pas un texte libre partageable : un nom, un identifiant en lettres et même un secret en mots ordinaires passent facilement. Utilise un contrat de projection approuvé (champs et audience exacts) ou un agrégat sans texte. Garde les preuves privées dans leur espace autorisé. Une nouvelle audience, un achat, une publication ou un changement de version stable nécessitent une décision adaptée.

## Exercice

Un tableau affiche PASS avec une date antérieure à la nouvelle base; un fichier source de 14 octets a l'empreinte attendue de son téléchargement; la présentation donne seulement une scène synthétique. Liste trois contre-exemples à intégrer dans un harnais.

<details>
<summary>Solution</summary>

1. Changer la base tout en conservant le reçu : STALE.
2. Alimenter le vérificateur avec un corps d'erreur rehashé : refuser le type/contenu et la provenance.
3. Requalifier une image synthétique en lecture réelle : refuser sans preuve du producteur réel. Ne jamais afficher « déployé » à partir d'un test CPU. Les essais restent sur données fictives, pas sur des comptes ou des secrets réels.
</details>
