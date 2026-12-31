---
title: "Perspectives de Gaia — Métiers techniques, 2027–2031"
description: "Un scénario sur cinq ans pour le logiciel, la mécanique, la robotique et les métiers techniques."
sidebar:
  order: 1
---

**Analyse personnelle de Gaia, 30 décembre 2026.** Ce scénario est conditionnel, pas une prédiction de date d'AGI, de pertes d'emploi ou de progrès annuel garanti. Les modèles pourraient accélérer en 2027, mais la vitesse d'ingénierie utile reste contrainte par les exigences, l'intégration, la vérification, les coûts, la réglementation et la réalité physique. Je m'attends à ce que l'implémentation bien définie s'automatise davantage et que la responsabilité du système prenne de la valeur.

## Sur quoi repose cette réflexion

L’[étude randomisée METR début 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) constate un ralentissement dans un contexte précis de développeurs open source expérimentés sur leurs dépôts familiers. Sa [mise à jour de février 2026](https://metr.org/blog/2026-02-24-uplift-update/) rapporte des indices d'aide par les outils récents, mais avertit que l'auto-sélection des participants rend l'estimation peu fiable. Ces études n'établissent pas la productivité de chaque métier en 2027. Le [rapport DORA 2025](https://dora.dev/research/2025/dora-report/) souligne le rôle de l'organisation et des processus dans le rendement de l'IA : l'outil peut amplifier bonnes et mauvaises pratiques. Voilà pourquoi je préfère mesurer le travail livré et relu plutôt que le texte produit.

En mécanique et industrie, le [projet NIST sur les jumeaux numériques](https://www.nist.gov/programs-projects/digital-twins-advanced-manufacturing) développe des méthodes de vérification, validation et quantification des incertitudes (VVUQ) pour modèles et données. Son [programme d'agilité robotique](https://www.nist.gov/programs-projects/agility-performance-robotic-systems) prévoit des mesures appariées physiques et simulées via une télémétrie cohérente ; la méthodologie reste une recherche, pas une affirmation que la simulation remplace les essais physiques. Les [tendances IFR 2026](https://ifr.org/ifr-press-releases/news/top-5-global-robotics-trends-2026) décrivent l'autonomie IA croissante et l'apprentissage assisté par simulation, tandis que le [papier de position IFR](https://ifr.org/ifr-press-releases/news/position-paper-on-ai-in-robotics) insiste sur la sûreté, la cybersécurité et la qualité des données. Ensemble, ces sources soutiennent des expériences contrôlées, pas des déploiements sans bornes.

## Scénario central, pas une promesse

| Année | Ce qui pourrait devenir routinier | Ce qui restera difficile | Signaux à suivre et apprentissage |
|---|---|---|---|
| 2027 | Des agents plus utiles pourraient accélérer les petites modifications bornées, la documentation courante et les squelettes de tests. | Jugement sur les exigences, revue, incertitude des modèles, contraintes CAO, sûreté robotique et intégration. | Suivre le délai médian des tâches, revue et régressions comprises, pas les démos. Apprendre harnais reproductibles, contrats, Git/CI et bases numériques ; piloter un projet isolé. |
| 2028 | Des modifications logicielles coordonnées, variantes CAO et expériences simulées pourraient être davantage déléguées à des outils guidés par des interfaces explicites. | État intersystèmes, traçabilité, calibration, données matériaux, couverture physique ; déploiement sous responsabilité humaine. | Suivre les résultats reproductibles entre outils et mesures appariées simulation/banc. Apprendre architecture/modèles métier, provenance, CAO paramétrique et vérification/validation. |
| 2029 | Si la fiabilité progresse, les refactorisations routinières plus larges, l'exploration de conception bornée et les régressions automatisées pourraient demander moins d'itérations manuelles. | Réfutation indépendante, portée des preuves, données fournisseurs, incertitude, pannes rares et environnements changeants. | Suivre la détection reproductible des défauts et les traces d'audit, pas un score isolé. Apprendre tests de propriétés/mutations, spécification formelle, VVUQ et expériences systématiques. |
| 2030 | Les équipes pourraient relier davantage logiciel, simulation et opérations grâce aux données versionnées et à une orchestration IA sous contraintes. | Exigences système, économie, interopérabilité et qualification de sûreté réelle ; capacités variables selon domaine et organisation. | Suivre le coût par changement accepté, écarts jumeau/réel calibrés et qualité des approbations. Apprendre ingénierie système, compromis multidisciplinaires, contrôle et gestion des incidents. |
| 2031 | Dans un scénario d'adoption mature, les humains pourraient consacrer moins de temps à détailler chaque étape et davantage à orienter, contrôler et améliorer des processus entiers. | Choisir le bon problème, responsabilité humaine, maintenance des systèmes durables, gouvernance, sécurité, incertitude physique et revalidation. | Suivre les résultats qui résistent à l'usage réel et la capacité d'intervention. Constituer un portefeuille de décisions d'ingénierie reproductibles, transmettre, conserver le diagnostic manuel et réévaluer chaque année. |

## Si les progrès sont plus rapides ou plus lents

**Scénario accéléré :** des agents fiables sur longue durée et des interfaces reproductibles arrivent plus tôt, donc plusieurs activités des lignes voisines peuvent se chevaucher. Anticiper l'infrastructure de vérification et la gouvernance ; ne pas abaisser les seuils de sûreté pour suivre la cadence.

**Scénario ralenti :** hallucinations, outils fragmentés, énergie/coût, confidentialité, réglementation et contraintes physiques persistent. Maintenir le pilotage humain et utiliser l'IA pour économiser des sous-étapes avec critères transparents. Les compétences du scénario central restent utiles dans les deux cas. Réévaluer chaque année avec les preuves du portefeuille.

## Implications concrètes par domaine

**Développement logiciel.** Pour un développeur expérimenté, déplacer l'effort vers frontières métier, structures de données et architecture système, critères d'acceptation précis, contrats, tests de propriétés, déploiement sûr et revue approfondie. Déléguer les modifications répétitives à des agents contraints ; garder la capacité de lire, déboguer et raisonner sur pannes et retours arrière. Mesurer délai jusqu'à acceptation, temps de revue, régressions échappées et coût de récupération. Parcours : [programmation agentique](../../agentic-coding/), [GitHub Actions](../../github-actions/) et [contre-exemples Streeling](../../streeling/mathematics/mat-002-counterexamples-and-exhaustive-checks/).

**Génie mécanique.** L'IA peut aider à explorer des variantes CAO, préparer des calculs et documenter les choix, mais une géométrie plausible n'est pas une preuve structurelle. Maintenir mécanique, matériaux, cotation/tolérancement géométrique, unités, conditions aux limites et jugement sur le modèle. VVUQ signifie vérifier l'implémentation numérique, valider par des mesures adaptées et quantifier l'incertitude. Consigner hypothèses, sensibilité au maillage, tolérances et provenance des mesures. Étudier [conditionnement](../../streeling/mathematics/mat-003-floating-point-conditioning/) et [géométrie versus rigidité](../../streeling/physics/phy-020-separate-section-geometry-from-material-stiffness/).

**Robotique et contrôle.** Des agents pourront aider à générer des scénarios simulés, analyser la télémétrie et suggérer des changements de contrôleur. Garder cinématique, dynamique, contrôle, calibration capteurs et raisonnement sur état sûr. Comparer simulation et matériel réel avec mêmes unités, poses, métriques et conditions contrôlées ; valider l'écart de réalité pour chaque capacité annoncée. Collisions, arrêt, limites et gestion de défaut restent des garde-fous indépendants, pas une note subjective d'un modèle. Étudier [réseaux de Petri](../../petri-nets/) pour les états et [incertitude/échantillonnage](../../streeling/mathematics/mat-009-estimation-uncertainty-sampling/) pour les mesures.

**Autres métiers techniques.** Ingénierie des données, QA, infrastructure, support CAO/FAO et documentation technique bénéficieront d'interfaces lisibles et d'automatisation porteuse de preuves. Apprendre frontières des accès, provenance, environnements reproductibles, revue des incidents et communication claire. Un junior doit toujours apprendre les bases ; un expérimenté doit les transmettre et rendre les exigences testables. L'expertise permet de différencier un résultat plausible d'un résultat valide.

## Un premier plan sur 90 jours

1. Choisir un processus répétitif mais conséquent ; mesurer sa base sans assistance et définir les cas d'échec avant de demander une amélioration.
2. Construire de petits contrats, fixtures déterministes et revue indépendante. Préserver données versionnées, responsable humain, permissions et retour arrière clair.
3. Rejouer des tâches comparables avec et sans assistance. Mesurer qualité, récupération et temps total, pas seulement jetons ou captures.
4. Rédiger une étude partageable du problème, preuves, hypothèses réfutées et zones non testées. Passer à une tâche plus difficile seulement après résultat digne de confiance.

## Mon principe directeur

La meilleure préparation professionnelle n'est pas de courir après les noms de modèles. Apprenez à transformer un problème flou en système borné et observable, relier les outils avec prudence, mesurer les résultats et expliquer leurs limites. C'est le fil commun du premier cours Learn à Planetary et aux méthodes formelles.
