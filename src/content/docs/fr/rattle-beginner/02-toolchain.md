---
title: "2 — L’outillage et le premier crate"
description: "L’outillage et le premier crate"
sidebar:
  order: 2
---

## Exemple commenté

La préversion épinglée documente Linux x86-64 avec AVX2. Construire le compilateur demande environ quatre à six heures sur la machine décrite, 32 Gio de RAM ; Windows et macOS ne sont pas des cibles promises. Commencez sur papier ou avec une chaîne Linux préexistante et autorisée. Un crate sépare code .rt, définitions mathématiques specs/, preuves AnTT proofs/ et BUILD.bazel. Le module externe officiel sert de point de départ reproductible. Une vérification complète reste nécessaire après les étapes incrémentales.

Le paquet source proposé se trouve dans `code/rattle-beginner/lab/`. Lisez son README avant de le copier sous le paquet `lab` dans un espace Bazel externe autorisé, à partir de l'exemple amont. Commande attendue (NOT_RUN) :

```sh
bazel build //lab:credits
```

## Exercice

Une compilation Rust de 15 minutes sous Windows peut-elle remplacer une vérification Rattle ?

<details>
<summary>Solution</summary>

Non. Préparez les sources et indiquez NOT_RUN. Sur Linux autorisé, enregistrez révision du compilateur, commande de preuve, cible exacte et sortie. `rattle build --unproved` ne donne aucune garantie Rattle.

</details>

## Sources primaires

[Compiler and build](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/README.md)

[External crate example](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/tests/outside/MODULE.bazel)
