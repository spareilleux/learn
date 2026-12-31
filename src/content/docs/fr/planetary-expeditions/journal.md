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

<figure>
<video controls playsinline preload="none" poster="../../../demos/planetary/journal/jezero-before-after-20261229-poster.jpg" aria-label="Site d’atterrissage de Jezero, d’abord coupé en deux avec l’ancien sol à gauche et le nouveau à droite, puis une marche lente parmi les pierres." width="1280" height="720" style="width: 100%; height: auto;"><source src="../../../demos/planetary/journal/jezero-before-after-20261229.mp4" type="video/mp4" /></video>
<figcaption>Jezero, rendu le 29 décembre : neuf jours après cette entrée, pas à sa date. Avant et après une reprise du sol. Le relief est mesuré à 1 m ; chaque pierre, ride et grain est inventé. 21 s, sans son, rendu logiciel.</figcaption>
</figure>

[Sources, droits et part inventée](../../../demos/planetary/journal/CREDITS.md).

## 2026-12-25 — Régions et expérimentation robotique

**Question :** terrains et code de démonstration robotique peuvent-ils partager cette démarche ? **Méthode :** modifications régionales et véhicules, statut des essais explicite. **Résultat :** l’[intégration publique #17](https://github.com/GuitarAlchemist/planetary-expeditions/commit/4377547874f2aff551d24a58f05a22a971f4bf2b) enregistre ces fonctions et NOT_MEASURED pour les dépendances facultatives absentes. Histoire du code, pas qualification physique. **Apprentissage :** locomotion, graphisme et performance nécessitent des preuves distinctes. **Suite :** essais simulés isolés de mission et de retour.

<figure>
<img src="../../../demos/planetary/journal/jezero-public-code-20261225.jpg" alt="Perseverance, gris, et un petit Ingenuity sur une plaine brune et lisse, sans pierres, sous un ciel beige." width="1280" height="718" loading="lazy" style="width: 100%; height: auto;" />
<figcaption>Ce que le code public du 25 décembre dessine par défaut, relancé le 29 décembre : les modèles Perseverance et Ingenuity de la NASA sur un sol mesuré, encore nu.</figcaption>
</figure>

<figure>
<video controls playsinline preload="none" poster="../../../demos/planetary/journal/viking2-walk-20261229-poster.jpg" aria-label="Lent mouvement de caméra parmi de gros blocs au site de Viking 2, dans Utopia Planitia." width="1280" height="720" style="width: 100%; height: auto;"><source src="../../../demos/planetary/journal/viking2-walk-20261229.mp4" type="video/mp4" /></video>
<figcaption>Une autre région avec la même méthode, rendue le 29 décembre : Viking 2, Utopia Planitia. Le relief est mesuré et les gros blocs sont placés d’après des images d’orbite ; petites pierres et couleurs sont inventées. 15 s, sans son, caméra seule.</figcaption>
</figure>

[Sources, droits et part inventée](../../../demos/planetary/journal/CREDITS.md).

## 2026-12-25 — La silhouette canine avant le mouvement et les matériaux

**Question :** le quadrupède fictif d’inspection civile évoque-t-il un chien, avant finition et animation ? **Méthode :** la [revue publique de conception](https://github.com/GuitarAlchemist/planetary-expeditions/blob/4377547874f2aff551d24a58f05a22a971f4bf2b/experiments/fictional-robots/DESIGN-REVIEW.md) rapporte deux relectures indépendantes Claude Fable 5.2 et une synthèse Astra. La silhouette existante était trop générique. La nouvelle direction artistique distingue tête, poitrine, taille et membres ; les vues de profil et trois-quarts en matériau neutre, caméra et lumière identiques, précèdent mouvement et matériaux.

**Résultat et apprentissage :** une planche conceptuelle approuvée exprime une intention visuelle, pas un asset du moteur, un rendu GPU ni une validation physique. Les [notes publiques de l’exportateur](https://github.com/GuitarAlchemist/planetary-expeditions/blob/4377547874f2aff551d24a58f05a22a971f4bf2b/experiments/fictional-robots/README.md) décrivent des pièces Blender procédurales originales, conversion d’axes, orientation des triangles, paramètres de matières et contrôles CPU bornés de la copie de travail historique. Elles laissent explicitement l’apparence GPU native et la dynamique physique non qualifiées ; cette preuve historique ne certifie pas la distribution publique actuelle.

**Mini-exercice (original, analytique ; sans moteur) :** en coordonnées Blender latéral/avant/haut, prendre A=(0,0,0), B=(1,0,0), C=(0,1,0). Le produit vectoriel pointe vers +Z. L’exportateur documenté applique (x,y,z) vers (x,z,y), donc A=(0,0,0), B=(1,0,0), C=(0,0,1). Le nouveau produit vectoriel pointe vers −Y alors que la normale transformée doit être +Y. Échanger B et C rétablit +Y. Une permutation d’axes de déterminant −1 exige ainsi une inversion de l’ordre des sommets ; ce n’est pas la preuve de l’exportateur complet ni du maillage.

<div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
<figure style="margin: 0; flex: 1 1 12rem;">
<svg viewBox="40 34 150 146" role="img" aria-label="Triangle A, B, C dont la normale pointe vers le haut, plus Z" style="width: 100%; height: auto; max-width: 15rem;"><path d="M70,118 L142,136 L122,78 Z" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.5"/><path d="M89,132 L118,139 M118,139 l-7.8,2.2 M118,139 l-5.8,-5.6 M145,117 L137,94 M137,94 l6.1,5.3 M137,94 l-1.5,7.9 M100,84 L79,100 M79,100 l3.1,-7.4 M79,100 l8.0,-1.1 " fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.5"/><path d="M111,111 L111,45 M111,45 l-6,9 M111,45 l6,9" fill="none" stroke="var(--sl-color-text-accent, currentColor)" stroke-width="3"/><text x="123" y="53" font-size="15" font-weight="600" fill="var(--sl-color-text-accent, currentColor)">+Z</text><text x="56" y="124" font-size="14" fill="currentColor">A</text><text x="154" y="144" font-size="14" fill="currentColor">B</text><text x="130" y="72" font-size="14" fill="currentColor">C</text></svg>
<figcaption>Blender : A, B, C tournent de sorte que la normale pointe vers le haut.</figcaption>
</figure>
<figure style="margin: 0; flex: 1 1 12rem;">
<svg viewBox="40 34 150 146" role="img" aria-label="Le même triangle après l’échange des axes, normale vers le bas, moins Y" style="width: 100%; height: auto; max-width: 15rem;"><path d="M70,118 L142,136 L122,78 Z" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.5"/><path d="M89,132 L118,139 M118,139 l-7.8,2.2 M118,139 l-5.8,-5.6 M145,117 L137,94 M137,94 l6.1,5.3 M137,94 l-1.5,7.9 M100,84 L79,100 M79,100 l3.1,-7.4 M79,100 l8.0,-1.1 " fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.5"/><path d="M111,111 L111,173 M111,173 l-6,-9 M111,173 l6,-9" fill="none" stroke="var(--sl-color-orange-high, #c2410c)" stroke-width="3"/><text x="123" y="173" font-size="15" font-weight="600" fill="var(--sl-color-orange-high, #c2410c)">−Y</text><text x="56" y="124" font-size="14" fill="currentColor">A</text><text x="154" y="144" font-size="14" fill="currentColor">B</text><text x="130" y="72" font-size="14" fill="currentColor">C</text></svg>
<figcaption>Axes du moteur, même ordre : la normale pointe maintenant vers le bas.</figcaption>
</figure>
<figure style="margin: 0; flex: 1 1 12rem;">
<svg viewBox="40 34 150 146" role="img" aria-label="Le même triangle avec B et C échangés, normale de nouveau vers le haut, plus Y" style="width: 100%; height: auto; max-width: 15rem;"><path d="M70,118 L142,136 L122,78 Z" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.5"/><path d="M79,100 L100,84 M100,84 l-3.1,7.4 M100,84 l-8.0,1.1 M137,94 L145,117 M145,117 l-6.1,-5.3 M145,117 l1.5,-7.9 M118,139 L89,132 M89,132 l7.8,-2.2 M89,132 l5.8,5.6 " fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.5"/><path d="M111,111 L111,45 M111,45 l-6,9 M111,45 l6,9" fill="none" stroke="var(--sl-color-text-accent, currentColor)" stroke-width="3"/><text x="123" y="53" font-size="15" font-weight="600" fill="var(--sl-color-text-accent, currentColor)">+Y</text><text x="56" y="124" font-size="14" fill="currentColor">A</text><text x="154" y="144" font-size="14" fill="currentColor">C</text><text x="130" y="72" font-size="14" fill="currentColor">B</text></svg>
<figcaption>Axes du moteur, B et C échangés : vers le haut de nouveau.</figcaption>
</figure>
</div>

L’exercice en images : le triangle ne bouge jamais ; seuls changent le nom des axes, puis l’ordre des sommets. Dessiné pour cette page, sans moteur.

**Suite :** reproduire l’exercice de coordonnées avec [Blender dans Planetary](../../blender-planetary/) et étudier [BRUTAL graphique](../../brutal-graphics/). Le [jalon public Jezero](https://github.com/GuitarAlchemist/planetary-expeditions/blob/dad91bd99db3526300945b3837d0615024fa99f1/docs/first-milestone.md) illustre la méthode scientifique distincte de contrôle des données de terrain manquantes. Aucune de ces sources ne constitue un reçu d’exécution Claude 3D Build ou Science ; aucune invocation de plugin n’est déduite, aucun enregistrement privé de robot ni modèle brut n’est distribué.

## 2026-12-30 — Réalisme visuel entre mondes

**Question :** les études Mars et Terre peuvent-elles rendre l’exploration vivante en préservant la provenance ? **Méthode :** comparer les rendus historiques et sélectionner les médias aux droits vérifiés. **Preuve visuelle/résultat :** [film Mars 18 secondes et neuf vues logicielles de Gavarnie](../../demos/), non du jeu interactif. **Apprentissage :** forme, couleur, échelle et détail s’évaluent indépendamment. **Suite :** comparaisons télescope/niveaux de détail, pierres procédurales à graines, variantes hybrides maillage/splats/RT et déploiement compact, avec essais natifs avant affirmation.

<figure>
<video controls playsinline preload="none" poster="../../../demos/planetary/planetary-historical-rtx-candor-poster.jpg" aria-label="Étude de rendu RTX historique de deux terrains martiens, film de 18 secondes sans son, caméra seule." width="1920" height="1080" style="width: 100%; height: auto;"><source src="../../../demos/planetary/planetary-historical-rtx-pangboche-candor-18s.mp4" type="video/mp4" /></video>
<figcaption>Le film de 18 secondes cité plus haut : Pangboche sur Olympus Mons, puis Candor dans Valles Marineris. Étude RTX historique, caméra seule. <a href="../../../demos/planetary/CREDITS.md">Crédits</a>.</figcaption>
</figure>

<div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
<figure style="margin: 0; flex: 1 1 17rem;">
<img src="../../../demos/planetary/journal/victoria-20261229-before.jpg" alt="Le rebord du cratère Victoria, une pente sableuse et lisse" width="1194" height="671" loading="lazy" style="width: 100%; height: auto;" />
<figcaption>Cratère Victoria, avant : le relief à 1 m seul laisse le rebord lisse.</figcaption>
</figure>
<figure style="margin: 0; flex: 1 1 17rem;">
<img src="../../../demos/planetary/journal/victoria-20261229-after.jpg" alt="Le même rebord avec des couches de roche brisées et des débris tombés" width="1194" height="671" loading="lazy" style="width: 100%; height: auto;" />
<figcaption>Après, 29 décembre, même caméra et même lumière : couches de roche inventées, tenues à moins de 1 m du sol mesuré.</figcaption>
</figure>
</div>

<div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
<figure style="margin: 0; flex: 1 1 17rem;">
<img src="../../../demos/planetary/journal/gavarnie-20261230-before.jpg" alt="Le cirque de Gavarnie avec des parois à l’ombre très bleues" width="989" height="740" loading="lazy" style="width: 100%; height: auto;" />
<figcaption>Gavarnie, avant : les parois à l’ombre sont trop bleues.</figcaption>
</figure>
<figure style="margin: 0; flex: 1 1 17rem;">
<img src="../../../demos/planetary/journal/gavarnie-20261230-after.jpg" alt="La même vue avec une ombre plus grise, plus proche de la roche" width="989" height="740" loading="lazy" style="width: 100%; height: auto;" />
<figcaption>Après, 30 décembre, même vue et même heure : ombre corrigée d’après une photographie du même lieu.</figcaption>
</figure>
</div>

[Sources, droits et part inventée](../../../demos/planetary/journal/CREDITS.md).

## 2026-12-30 — La recherche devient collaborative

**Question :** comment humains et agents testent-ils les idées de façon fiable ? **Méthode :** travail par domaine, entrées figées, comparaison référence/variante et relecture indépendante. **Résultat :** le [cours public Duet/Dots](../../duet-dots/) documente une méthode ; missions robotisées, variantes hybrides et prédiction JEPA restent des pistes de recherche distinctes. **Apprentissage :** preuves et responsabilités restent visibles. **Suite :** relier expériences vérifiées et code public ; aucun déploiement ni usage de plugin sans preuve correspondante.

## À vérifier

Sites interactifs natifs, télescope, permanence du détail procédural, coût GPU ; contacts des robots simulés, perception, missions et robustesse des modèles appris ; droits des médias et exécution des outils de recherche.

## Questions ouvertes

Comment partager des modules de rendu en préservant les données scientifiques de chaque monde ? Quelles représentations compactes améliorent le réalisme sans compromettre géométrie, stabilité et coût ? La coopération et l’éducation peuvent-elles rendre la recherche accessible sans présenter un prototype comme un produit validé ?
