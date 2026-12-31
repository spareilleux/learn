---
title: "Journal du projet"
sidebar:
  order: 5
---

## Progression

- [x] Jalon public du relief de Jezero
- [x] Code documenté des démonstrations régionales et robotiques
- [x] Médias historiques Mars et Terre sélectionnés après revue des droits
- [ ] Qualification des mondes interactifs, de la robotique et de la chaîne de recherche
- [ ] Validation native et scientifique indépendante des variantes

## 2026-12-20 — Du moteur de rendu à un lieu

**Question :** un vrai relief peut-il devenir explorable ? **Méthode :** import HiRISE, coordonnées locales, traversée de tuile et vérification des données manquantes. **Résultat :** le [jalon Jezero](https://github.com/GuitarAlchemist/planetary-expeditions/commit/dad91bd99db3526300945b3837d0615024fa99f1) documente le terrain Vulkan et un contrôle NoData étiqueté ; la [compilation depuis les sources GLSL](https://github.com/GuitarAlchemist/planetary-expeditions/commit/e74d3a3f14a261e5d8b97b3f2253350786c1d95a) a été séparée le même jour. **Apprentissage :** la crédibilité commence par les coordonnées et les données. **Suite :** terrains voisins, caméra, qualité visuelle.

## 2026-12-25 — Régions et expérimentation robotique

**Question :** terrains et code de démonstration robotique peuvent-ils partager cette démarche ? **Méthode :** modifications régionales et véhicules, statut des essais explicite. **Résultat :** l’[intégration publique #17](https://github.com/GuitarAlchemist/planetary-expeditions/commit/4377547874f2aff551d24a58f05a22a971f4bf2b) enregistre ces fonctions et NOT_MEASURED pour les dépendances facultatives absentes. Histoire du code, pas qualification physique. **Apprentissage :** locomotion, graphisme et performance nécessitent des preuves distinctes. **Suite :** essais simulés isolés de mission et de retour.

## 2026-12-25 — La silhouette canine avant le mouvement et les matériaux

**Question :** le quadrupède fictif d’inspection civile évoque-t-il un chien, avant finition et animation ? **Méthode :** la [revue publique de conception](https://github.com/GuitarAlchemist/planetary-expeditions/blob/4377547874f2aff551d24a58f05a22a971f4bf2b/experiments/fictional-robots/DESIGN-REVIEW.md) rapporte deux relectures indépendantes Claude Fable 5.2 et une synthèse Astra. La silhouette existante était trop générique. La nouvelle direction artistique distingue tête, poitrine, taille et membres ; les vues de profil et trois-quarts en matériau neutre, caméra et lumière identiques, précèdent mouvement et matériaux.

**Résultat et apprentissage :** une planche conceptuelle approuvée exprime une intention visuelle, pas un asset du moteur, un rendu GPU ni une validation physique. Les [notes publiques de l’exportateur](https://github.com/GuitarAlchemist/planetary-expeditions/blob/4377547874f2aff551d24a58f05a22a971f4bf2b/experiments/fictional-robots/README.md) décrivent des pièces Blender procédurales originales, conversion d’axes, orientation des triangles, paramètres de matières et contrôles CPU bornés de la copie de travail historique. Elles laissent explicitement l’apparence GPU native et la dynamique physique non qualifiées ; cette preuve historique ne certifie pas la distribution publique actuelle.

**Mini-exercice (original, analytique ; sans moteur) :** en coordonnées Blender latéral/avant/haut, prendre A=(0,0,0), B=(1,0,0), C=(0,1,0). Le produit vectoriel pointe vers +Z. L’exportateur documenté applique (x,y,z) vers (x,z,y), donc A=(0,0,0), B=(1,0,0), C=(0,0,1). Le nouveau produit vectoriel pointe vers −Y alors que la normale transformée doit être +Y. Échanger B et C rétablit +Y. Une permutation d’axes de déterminant −1 exige ainsi une inversion de l’ordre des sommets ; ce n’est pas la preuve de l’exportateur complet ni du maillage.

**Suite :** reproduire l’exercice de coordonnées avec [Blender dans Planetary](../../blender-planetary/) et étudier [BRUTAL graphique](../../brutal-graphics/). Le [jalon public Jezero](https://github.com/GuitarAlchemist/planetary-expeditions/blob/dad91bd99db3526300945b3837d0615024fa99f1/docs/first-milestone.md) illustre la méthode scientifique distincte de contrôle des données de terrain manquantes. Aucune de ces sources ne constitue un reçu d’exécution Claude 3D Build ou Science ; aucune invocation de plugin n’est déduite, aucun enregistrement privé de robot ni modèle brut n’est distribué.

## 2026-12-30 — Réalisme visuel entre mondes

**Question :** les études Mars et Terre peuvent-elles rendre l’exploration vivante en préservant la provenance ? **Méthode :** comparer les rendus historiques et sélectionner les médias aux droits vérifiés. **Preuve visuelle/résultat :** [film Mars 18 secondes et neuf vues logicielles de Gavarnie](../../demos/), non du jeu interactif. **Apprentissage :** forme, couleur, échelle et détail s’évaluent indépendamment. **Suite :** comparaisons télescope/niveaux de détail, pierres procédurales à graines, variantes hybrides maillage/splats/RT et déploiement compact, avec essais natifs avant affirmation.

## 2026-12-30 — La recherche devient collaborative

**Question :** comment humains et agents testent-ils les idées de façon fiable ? **Méthode :** travail par domaine, entrées figées, comparaison référence/variante et relecture indépendante. **Résultat :** le [cours public Duet/Dots](../../duet-dots/) documente une méthode ; missions robotisées, variantes hybrides et prédiction JEPA restent des pistes de recherche distinctes. **Apprentissage :** preuves et responsabilités restent visibles. **Suite :** relier expériences vérifiées et code public ; aucun déploiement ni usage de plugin sans preuve correspondante.

## À vérifier

Sites interactifs natifs, télescope, permanence du détail procédural, coût GPU ; contacts des robots simulés, perception, missions et robustesse des modèles appris ; droits des médias et exécution des outils de recherche.

## Questions ouvertes

Comment partager des modules de rendu en préservant les données scientifiques de chaque monde ? Quelles représentations compactes améliorent le réalisme sans compromettre géométrie, stabilité et coût ? La coopération et l’éducation peuvent-elles rendre la recherche accessible sans présenter un prototype comme un produit validé ?
