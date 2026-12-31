---
title: "Rig d'un explorateur articulé simple"
sidebar:
  order: 6
---

## Concept

[Blender](https://docs.blender.org/manual/en/5.0/animation/armatures/index.html) — Un rig est une hiérarchie de transformations contrôlables. Les os déforment un maillage par des poids de sommets ; une pièce mécanique rigide peut suivre un seul os ou parent. La cinématique directe propage les rotations ; l'inverse détermine des articulations à partir d'une extrémité souhaitée.

<img src="../../../blender-visuals/fr-06-rig.svg" alt="Schéma pédagogique original, pas une capture: Rig d&apos;un explorateur articulé simple" loading="lazy">

*Schéma pédagogique original, pas une capture.*

## Pas à pas

1. Créez deux blocs rigides, lien haut et bas, comme démonstrateur de table original, pas plan de robot.
2. Placez les origines sur la charnière, parentez le lien inférieur au supérieur via Object parenting.
3. Tournez haut puis bas.
4. Sur une copie distincte ajoutez Armature, extrudez un second os en édition, passez en Pose Mode et tournez chacun.
5. Pour un maillage déformable testez Armature Modifier et les poids ; inspectez les influences involontaires.
6. Gardez les pièces mécaniques rigides.

## Exemple raisonné (attendu, non mesuré)

Un sommet de poids normalisés 0,75 et 0,25 suit un mélange des deux transformations. Un lien rigide utilise une influence de 1 ou un parent rigide approprié.

## Exercices

1. Quelles pièces se déforment progressivement ?

<details>
<summary>Solution 1</summary>

Une peau flexible, pas deux pièces rigides autour d'une charnière.

</details>

2. Que ne prouve pas le rig visuel ?

<details>
<summary>Solution 2</summary>

Couple, équilibre, contact, faisabilité ou sûreté du contrôle réel.

</details>

## Dans notre véritable flux de travail

[L'expérience publique des robots fictifs originaux](https://github.com/GuitarAlchemist/planetary-expeditions/blob/71c99e909db11be0bbab85086080ae379a1150c3/experiments/fictional-robots/README.md) documente des pièces procédurales Blender 5.2, puis l'export des triangles évalués, normales et informations de matière dans le format du moteur. Ce ne sont pas des robots NASA. Le bras de table du cours est indépendant, volontairement simple ; une animation d'auteur ne prouve ni mouvement simulé ni mouvement physique.

## Référence officielle

- [Rig d'un explorateur articulé simple](https://docs.blender.org/manual/en/5.0/animation/armatures/index.html)


[Retour à la mission](../) · [Leçon précédente](../05-pbr/) · [Leçon suivante](../07-animation/)
