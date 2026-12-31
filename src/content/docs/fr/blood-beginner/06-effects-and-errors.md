---
title: "6. Effets, erreurs et services"
description: "Déclarer des dépendances et tester sans horloge réelle."
sidebar:
  order: 6
---

:::note[État des vérifications]
Sources et commandes [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) : **NOT_RUN** dans ce cours. La syntaxe a été confrontée aux guides et exemples officiels épinglés, pas à un compilateur local. Les résultats attendus et les refus ne sont pas des sorties capturées.
:::

## Notion

Le paquet du cours déclare uniquement `.Stdio` en production et `test_caps: [.Clock]` pour les tests ; voir le [guide des capacités épinglé](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/packages.md). Cette déclaration de test ne justifie pas d'utiliser l'horloge réelle dans l'exercice. Le test fournit Fixed, pas Live ; le contrôle du compilateur et l'exécution restent NOT_RUN.

Une signature needs annonce les services utilisés; fails annonce les types d'erreur que la fonction peut lever. checked_sample n'a besoin d'aucun service, mais refuse une magnitude hors limite. ? propage l'erreur et catch permet de la traiter.

provide choisit une implémentation pour un service. Le test de l'horloge utilise la couche Fixed documentée; il ne lit pas l'heure de l'ordinateur. C'est utile pour des tests reproductibles et des dépendances explicites.

## Exemple proposé (NOT_RUN)

`code/blood-beginner/06-effects-and-errors.blood`

```text
namespace blood_beginner

@derive(Copy, Show)
pub struct OutsideLimit { n: i64 }

pub fn checked_sample(n: i64) -> i64 fails { OutsideLimit } {
    if n < -1000 || n > 1000 {
        fail OutsideLimit { n }
    }
    n
}

test "typed rejection" {
    assert checked_sample(1000)? == 1000
    assert (try {
        let _ = checked_sample(1001)?
        false
    } catch { OutsideLimit { n } => n == 1001 })
}

test "fixed clock without host time" {
    provide { std.sys.Clock.Fixed } {
        assert std.sys.Clock.now() == 0
    }
}
```

## Comportement et résultat attendus

La borne 1000 est inclusive; 1001 déclenche OutsideLimit. Le guide officiel donne exactement le motif d'horloge Fixed. Le code du cours n'a pas été exécuté.

## Piège fréquent

catch qui transforme toutes les erreurs en zéro peut créer un faux succès. needs et caps sont des mécanismes de langage, non un bac à sable de sécurité : le code natif et les services transmis doivent être considérés comme fiables selon la politique amont.

## Exercice

Que doit faire checked_sample(-1001) ? Pourquoi une horloge fixe est-elle préférable dans ce test ?

<details>
<summary>Solution</summary>

Refuser avec OutsideLimit contenant -1001. La valeur fixe rend le scénario indépendant de l'heure et permet de vérifier le comportement voulu sans dépendre de la machine.

</details>

## Sources primaires épinglées

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/effects.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/effects.md)
- [docs/guide/packages.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/packages.md)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
