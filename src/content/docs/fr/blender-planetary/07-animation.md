---
title: "Animation et synchronisation"
sidebar:
  order: 7
---

## Concept

[Blender](https://docs.blender.org/manual/en/5.0/animation/introduction.html) — Une image clé enregistre une propriété à un instant ; l'interpolation fournit les valeurs intermédiaires. Une Action regroupe des canaux animés. Un clip en boucle doit raccorder pose et, si nécessaire, vitesse. Root motion déplace un objet ou une racine désignée, pas une preuve d'appui.

<img src="../../../blender-visuals/fr-07-animation.svg" alt="Schéma pédagogique original, pas une capture: Animation et synchronisation" loading="lazy">

*Schéma pédagogique original, pas une capture.*

## Pas à pas

1. Animez le démonstrateur de la leçon 6 à 24 i/s.
2. À l'image 1, rotation neutre, insérez une clé Rotation via menu contextuel de la propriété.
3. À 13, inclinaison modérée, insérez Rotation ; à 25, répétez la pose initiale.
4. Inspectez les clés dans Dope Sheet et comparez Linear/Bezier dans Graph Editor.
5. Lisez le clip ; l'image 25 est la couture dupliquée.
6. Pour une boucle d'une seconde à 24 i/s, utilisez les images 1–24 si le pipeline le permet.

## Exemple raisonné (attendu, non mesuré)

Temps entre images 1 et 25 : (25−1)/24 = 1 s. Une interpolation Linear permet de calculer la valeur intermédiaire ; Bézier n'impose pas une vitesse constante.

## Exercices

1. Pourquoi un clip peut-il saccader malgré des poses finales identiques ?

<details>
<summary>Solution 1</summary>

Les dérivées aux extrémités peuvent différer ; vérifiez tangentes et raccord.

</details>

2. Une boucle de marche prouve-t-elle la locomotion ?

<details>
<summary>Solution 2</summary>

Non ; appuis, stabilité et déplacement exigent preuves simulées distinctes.

</details>

## Référence officielle

- [Animation et synchronisation](https://docs.blender.org/manual/en/5.0/animation/introduction.html)


[Retour à la mission](../) · [Leçon précédente](../06-rig/) · [Leçon suivante](../08-gltf/)
