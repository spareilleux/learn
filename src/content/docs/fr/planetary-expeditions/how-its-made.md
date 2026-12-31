---
title: "Comment Planetary Expeditions est réalisé"
description: "Les méthodes d'ingénierie et d'IA collaborative derrière Planetary Expeditions, avec des périmètres de preuve explicites."
sidebar:
  order: 1
---


[Journal du projet](../journal/)

[Revenir à la vision du projet](../) · [Regarder la démonstration historique](../../demos/#planetary-expeditions)

Earth Expeditions explore le transfert des techniques de terrain planétaire vers les paysages terrestres. [Voir l’étude historique des neuf vues de Gavarnie](../../demos/) · [Dépôt public du code source](https://github.com/GuitarAlchemist/earth-expeditions).

## Pile technique et relief scientifique

Le dépôt public décrit une application native C#/.NET 11 et Vulkan, dérivée d'une expérience BRUTAL. L'importateur convertit des produits d'altitude orbitaux en coordonnées locales et le moteur charge de petites tuiles plutôt que d'embarquer les données brutes des missions. Le premier jalon documente les contrôles d'orientation, de données manquantes, de jonction, d'ombres et de caméra. Il existe aussi une vérification GLSL hors GPU. La migration vers [Slang](https://docs.shader-slang.org/en/stable/) est une piste de recherche, pas l'affirmation d'une migration publique complète.

## Rendu hybride et déploiement compact

Une piste hybride associe rendu classique par maillage pour la géométrie et la visibilité, Gaussian splatting pour enrichir localement l'apparence et lancer de rayons sélectif pour certaines interactions lumineuses. La [démonstration de recherche hybride Vulkan de NVIDIA](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/hybrid_rendering_3d_gaussians/) illustre pourquoi ces techniques peuvent se compléter. C'est une piste technologique à évaluer, pas l'affirmation que l'application publique intègre ce pipeline ou atteint les performances de l'échantillon NVIDIA.

La vidéo historique des deux sites démontre une étude graphique en caméra seule. Elle montre une reconstruction de Pangboche et Candor, pas des photographies, du jeu interactif, un benchmark de performance ou un événement physique observé. Pierres, grain du sol, lumière et ciel illustratifs ne sont pas des mesures géologiques.

La deuxième question est celle du poids de déploiement. Au lieu de distribuer d'énormes quantités de détails construits à la main, on étudie des recettes de tuiles compactes, textures compressées, graines déterministes, génération de matériaux à la demande et petits modèles appris susceptibles de restituer des détails fins plausibles. La géométrie et les données scientifiques restent distinctes. Mesurer démarrage à froid, disque, mémoire, stabilité temporelle, qualité d'image et percentiles du temps d'image face à une référence analytique. Ce sont des pistes proposées ou expérimentales ; aucun ratio de compression ni gain final n'est revendiqué.

## IA collaborative et outils expérimentaux

[IX](https://github.com/GuitarAlchemist/ix) offre un écosystème algorithmique et de gouvernance avec un exécuteur de pipelines/DAG. Une utilisation expérimentale consiste à orchestrer des essais comparables de micro-modèles : figer empreintes des entrées et vues réservées, exécuter référence et variante séparément, comparer leurs reçus sous des seuils prédéclarés, produire un verdict destiné à une relecture humaine. C'est une proposition d'orchestration, pas la preuve de l'intégration d'IX-Pipelines au moteur publié. Blood et Rattle sont des pistes de recherche distinctes pour des calculs bornés ou des expérimentations de règles/contrats. Leur exécution dans le moteur public Planetary est NOT_RUN ; aucune interopérabilité de langage ni certification formelle n'est revendiquée.

Les échanges de développement utilisent ChatGPT Dots (Gaia) et Claude/Duet comme collaborateurs : clarifier un objectif, proposer une petite modification, la faire relire indépendamment et examiner les preuves avant de l'accepter. Le jugement humain garde l'autorité finale sur le périmètre et la publication. Les échanges vocaux peuvent faciliter cette collaboration ; contrôler les robots à la voix, associer l'intention à une commande sûre et reconnaître français et anglais sont d'autres objectifs de recherche en simulation, pas des fonctions de gameplay publiées.

BRUTAL est la base graphique native. Delta constitue une piste complémentaire d’interaction conversationnelle centrée sur l’humain : réunir questions, explications, exploration visuelle et résultats de tests dans une même expérience. Une intégration BRUTAL/Delta livrée n’est pas établie.

## Learn et Streeling University

Learn relie ces domaines : mathématiques du graphisme, shaders, Gaussian splatting, architecture, provenance des données, IA collaborative et tests reproductibles. Une bonne expérience pour débutant montre d'abord un principe visuellement, implémente un petit exemple, le mesure indépendamment et consigne ses limites. Cette démarche compte davantage qu'une capture impressionnante non vérifiée.

[Streeling University](../../streeling/) est la couche de connaissances de Demerzel, organisée en départements de recherche dont les modules sont rédigés par IA. C’est une carte de concepts utile, mais l’université indique que ces contenus générés n’ont pas encore été relus indépendamment ni testés sur machine. Associer un module théorique à un petit essai pratique : sa présence ne constitue pas un reçu d’exécution.

| Sujet | Cours pratique de Learn | Théorie de Streeling |
|---|---|---|
| Rendu et intuition visuelle | [Three.js](../../threejs/) et [C# pour débutants](../../csharp-beginner/) | [Informatique visuelle](../../streeling/visual-computing/) |
| Géométrie et mouvements | [C# avancé](../../csharp-advanced/) | [Physique](../../streeling/physics/) et [Informatique](../../streeling/computer-science/) |
| Représentations compactes et micro-modèles | [Rust pour développeurs C# et Java](../../rust-for-csharp-java/) | [Théorie de l’information](../../streeling/information-theory/) et [Recherche IX](../../streeling/ix-research/) |
| Orchestration, rétroaction et ressources | [Réseaux de Petri](../../petri-nets/) et [GitHub Actions](../../github-actions/) | [Cybernétique](../../streeling/cybernetics/) et [Science des réseaux](../../streeling/network-science/) |
| Développement collaboratif et relecture indépendante | [Développement agentique](../../agentic-coding/) et [Claude Duet et ChatGPT Dots](../../duet-dots/) | [Informatique](../../streeling/computer-science/) |

## Ce qui est réellement démontré

La même démonstration historique, avec ses limites de droits et ses attributions, est accessible depuis la page de vision. [Lire le produit et la vision](../)
