---
title: "Planetary Expeditions - Produit et vision"
description: Explorer des paysages planétaires réels, des missions robotiques et de futurs avant-postes imaginés au croisement des données scientifiques, du graphisme interactif et de l'IA collaborative.
sidebar:
  order: 0
---

[Regarder l'étude historique de rendu des terrains](../demos/#planetary-expeditions) · [Explorer le dépôt public du code source](https://github.com/GuitarAlchemist/planetary-expeditions)

## Explorer la vitrine

Planetary Expeditions veut être un trait d’union entre les incertitudes d’aujourd’hui et les futurs constructifs que la coopération rend possibles.

- [Comment le projet est réalisé](how-its-made/)
- [Mondes et robots](worlds-and-robots/)
- [Rendu, shaders et recherche scientifique](rendering-and-research/)
- [IA, évaluation et production collaborative](ai-and-collaboration/)
- [Journal du projet](journal/)
- [Démonstrations historiques](../demos/)

## Et si une carte planétaire devenait un monde à explorer ?

Depuis une carte orbitale, choisir un lieu sur Mars, descendre au sol, regarder l'horizon, puis marcher ou observer le relief au télescope. Prendre les commandes d'un robot pour examiner un détail ; revenir vers un futur avant-poste pour comparer des observations et préparer l'expédition suivante. Voilà la vision derrière Planetary Expeditions.

L'ambition n'est pas de fabriquer un désert rouge de plus. C'est de réunir observation de la Terre, sciences planétaires, graphisme, robotique et génie logiciel dans une expérience qui donne envie de comprendre. Le projet est un laboratoire de recherche et d'apprentissage évolutif, pas un jeu commercial fini ni un simulateur certifié.

## Une planète, des paysages très différents

Jezero est la première expédition. À terme, l'atlas réunirait des paysages distincts : les plaines autour des missions Viking et Pathfinder, Gusev (Spirit), Meridiani/Eagle et Victoria (Opportunity), Gale (Curiosity), Phoenix et InSight, les canyons de Valles Marineris et la région d'Olympus Mons.

Plutôt que de réutiliser un terrain générique, le but est de préserver l'échelle, l'horizon et le caractère de chaque lieu. La transition orbite-sol, la marche libre, le choix des sites et le télescope permettraient de découvrir ces différences à plusieurs échelles. Tous les lieux cités ne sont pas jouables publiquement ; la liste décrit le programme d'exploration au sens large.

Le code source public documente un petit prototype au sol à Jezero, utilisant une tuile de relief près du repère historique d'atterrissage de Perseverance. Son [premier jalon](https://github.com/GuitarAlchemist/planetary-expeditions/blob/main/docs/first-milestone.md) explique les contrôles de coordonnées, les vues au sol, les tuiles voisines, les ombres et ce qui reste à vérifier. La [carte de position de Perseverance de la NASA](https://science.nasa.gov/mission/mars-2020-perseverance/location-map/) est une autre référence ; le projet ne suit pas le rover en temps réel.

## De Jezero à un futur avant-poste

Imaginons une base où des robots reconnaissent le terrain avant l'arrivée des humains, transportent des échantillons et du matériel, reviennent se recharger et contribuent à l'étude de questions géologiques. Une mission pédagogique pourrait demander de comparer les indices en faveur de plusieurs interprétations d'une formation rocheuse, plutôt que de simplement ramasser un objet.

Rovers, aéronefs à rotor et formes robotiques plus expérimentales (à pattes, articulées ou à roues) posent des défis de navigation et de contact différents. Le but est d'explorer en simulation logicielle la locomotion, les capteurs et la planification, avec des limites explicites. Aucun robot présenté ou décrit ici n'est certifié pour un déploiement physique ; réussir un essai virtuel ne prouve pas ses performances réelles.

Les stations orbitales et d'éventuels points d'étape près de Phobos et Déimos constituent une autre piste de conception : comment relier opérations au sol, déplacements, habitat et science ? Ce sont des concepts d'architecture et de simulation imaginés, pas des installations déployées, des véhicules prêts au vol ni des plans d'ingénierie validés.

Un prototype web privé de recherche explore une expédition au tour par tour, sans combat, en 37 cases et quatre défis : trouver un indice, conserver une mémoire d'Ingenuity, prélever des échantillons dans quatre terrains et chercher un abri pendant une tempête. Ce concept de jeu n'est pas intégré à l'application BRUTAL publique. Son périmètre pourrait évoluer de la base à la colonie, puis à l'orbite, uniquement après validation de chaque étape.

## Jalons de recherche, pas dates de sortie

La recherche avance par étapes, avec des preuves entre chacune :

1. Préserver relief mesuré et attributions ; comparer les études graphiques à points de vue identiques et qualifier séparément qualité visuelle et performance.
2. Valider une expédition interactive à Jezero et des essais robotiques/simulés reproductibles, avec relecture humaine et limites explicites.
3. Élargir l'atlas site par site, puis évaluer le gameplay de l'avant-poste et de la colonie dans des expériences distinctes et bornées.
4. Explorer l'architecture orbitale et une collaboration plus approfondie entre agents, robots et apprenants ; relier les résultats aux ressources pédagogiques.

La distribution publique reste soumise à la vérification des droits, de la sécurité et de la publication. Il s'agit de jalons de recherche, pas de dates promises.

## Comment le projet est réalisé

[Comment le projet est réalisé](how-its-made/)

## Ce que vous pouvez examiner aujourd'hui

| Niveau de preuve | Ce que cela signifie ici |
|---|---|
| Code source et documentation publics | Le petit prototype de relief de Jezero, son processus documenté d'importation et de vérification, et du code à étudier. |
| Film de rendu historique | L'étude de Pangboche et Candor, 18 secondes sans son, caméra seule, liée plus haut. |
| Prototype de recherche | Des expériences de gameplay privées et des essais robotiques ou graphiques plus larges, en cours d'évaluation, pas une version jouable publique et intégrée. |
| Vision | Exploration en monde ouvert et télescope, futurs avant-postes, concepts orbitaux, robotique et IA collaborative approfondies. |

Learn est le pendant pédagogique : étudier les primitives graphiques, les shaders, la gestion de données scientifiques, les tests reproductibles et le génie logiciel assisté par IA avant d'aborder des simulations plus avancées. Partir des ressources publiques, reproduire une petite expérience, expliquer ce qui fonctionne et ce qui ne fonctionne pas.

## Sources, crédits et périmètre

- [Dépôt public de Planetary Expeditions et prototype de relief](https://github.com/GuitarAlchemist/planetary-expeditions).
- [Premier jalon public et limites des vérifications](https://github.com/GuitarAlchemist/planetary-expeditions/blob/main/docs/first-milestone.md).
- [Attributions complètes de la démonstration historique (anglais)](../../demos/planetary/CREDITS.md).
- [Notices tierces et contraintes de distribution](https://github.com/GuitarAlchemist/planetary-expeditions/blob/main/THIRD_PARTY.md).

La démonstration historique crédite NASA/JPL-Caltech/University of Arizona, USGS, NASA/GSFC et NASA/JPL-Caltech/MSSS selon son attribution complète. BRUTAL est Copyright (c) 2024 Ahwoo Limited, sous BRUTAL License v1.0. Aucun relief brut, modèle de rover, installateur d'application ni autre asset n'est proposé ici ; aucun droit de distribution d'une version jouable n'est revendiqué. Aucun soutien de la NASA ou des autres organisations citées n'est sous-entendu.
