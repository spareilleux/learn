---
title: "1. Premier programme et outils"
description: "Lire une fonction et distinguer calcul, sortie et erreur."
sidebar:
  order: 1
---

:::note[État des vérifications]
Sources et commandes [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) : **NOT_RUN** dans ce cours. La syntaxe a été confrontée aux guides et exemples officiels épinglés, pas à un compilateur local. Les résultats attendus et les refus ne sont pas des sorties capturées.
:::

Cette leçon adapte l'[exemple officiel hello.blood](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/skills/blood/examples/hello.blood), Copyright © 2026 Anomaly, sous [licence MIT](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/LICENSE). La licence complète et l'attribution accompagnent le code du cours (LICENSE-BLOOD.txt et NOTICE.md).

## Notion

Blood compile des fichiers .blood. Un paquet regroupe les fichiers dans un espace de noms; il n'y a pas de directives import comme en C#. Le point d'entrée main ici utilise le service Stdio et peut propager une erreur d'entrée-sortie. greeting ne demande aucun service : une même entrée produit la même chaîne.

Sur une machine de laboratoire où 0.0.25 est déjà installé, vérifie la version, puis place-toi dans le dossier code/blood-beginner. Ne lance pas d'installateur sur le PC de production. Les commandes ci-dessous sont à essayer, pas un transcript.

```sh
blood --version
blood check
blood test
blood run
```

## Exemple proposé (NOT_RUN)

`code/blood-beginner/01-first-program.blood`

```text
namespace blood_beginner

pub fn greeting(name: str) -> str {
    "hello, $name"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("${greeting("world")}\n")?
}

test "greeting is pure" {
    assert greeting("Mars") == "hello, Mars"
}
```

## Comportement et résultat attendus

Le programme devrait écrire hello, world suivi d'un saut de ligne; le test vérifie séparément hello, Mars. Cette sortie est attendue, non capturée. La syntaxe et les motifs de service viennent de l'exemple officiel.

## Piège fréquent

Ne remplace pas ? par un retour silencieux sous prétexte que le programme est court : une sortie peut échouer. Ne confonds pas un test qui compile avec un test qui a effectivement été joué.

## Exercice

Quelle partie calcule un résultat sans dépendre du terminal ? Quel changement faut-il pour saluer Mars depuis main ?

<details>
<summary>Solution</summary>

greeting est le calcul pur. Dans main, appelle greeting("Mars"); le service et la propagation ? restent nécessaires.

</details>

## Sources primaires épinglées

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [skills/blood/examples/hello.blood](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/skills/blood/examples/hello.blood)
- [docs/guide/packages.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/packages.md)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
