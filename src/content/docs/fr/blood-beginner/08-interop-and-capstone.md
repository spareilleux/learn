---
title: "8. Interopérabilité et mini-projet"
description: "Construire un module de résumé numérique, comparer et vérifier ses limites."
sidebar:
  order: 8
---

:::note[État des vérifications]
Sources et commandes [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) : **NOT_RUN** dans ce cours. La syntaxe a été confrontée aux guides et exemples officiels épinglés, pas à un compilateur local. Les résultats attendus et les refus ne sont pas des sorties capturées.
:::

## Notion

Mission : un calcul de terrain synthétique renvoie compte, somme, minimum, maximum en millimètres. Le cœur refuse les listes vides, plus de 1024 valeurs et toute magnitude au-delà de ±1 000 000 mm. La somme absolue maximale est 1 024 000 000 mm, bien en deçà d'i64. Le module n'autorise ni robot, ni collision ni rendu.

Le contrat inter-processus proposé v1 est documenté dans code/blood-beginner/contract.md. Rust ou C# reste l'autorité; un worker Blood expérimental produit seulement des données comparées au même oracle. Un futur hôte devra limiter octets, temps, mémoire, processus enfants et droits, vérifier le binaire et rejeter toute sortie non conforme. Le cours ne contient pas ce parseur ni ce superviseur.

## Exemple proposé (NOT_RUN)

`code/blood-beginner/08-interop-and-capstone.blood`

```text
namespace blood_beginner

pub struct Summary { count: u64, total_mm: i64, min_mm: i64, max_mm: i64 }

@derive(Copy, Show)
pub struct InvalidCount { n: u64 }

@derive(Copy, Show)
pub struct InvalidSample { mm: i64 }

pub fn summarize(xs: Vec<i64>) -> Summary fails { InvalidCount, InvalidSample } {
    let n = xs.len()
    if n == 0 || n > 1024 { fail InvalidCount { n } }
    let total_mm: i64 = 0
    let min_mm: i64 = xs[0]
    let max_mm: i64 = xs[0]
    for x in xs {
        if x < -1000000 || x > 1000000 { fail InvalidSample { mm: x } }
        total_mm += x
        if x < min_mm { min_mm = x }
        if x > max_mm { max_mm = x }
    }
    Summary { count: n, total_mm, min_mm, max_mm }
}

test "terrain fixture" {
    let xs: Vec<i64> = [120, -40, 70]
    let s = summarize(xs)?
    assert s.count == 3
    assert s.total_mm == 150 && s.min_mm == -40 && s.max_mm == 120
}

test "terrain rejects empty input" {
    let xs: Vec<i64> = []
    assert (try {
        let _ = summarize(xs)?
        false
    } catch {
        InvalidCount { n } => n == 0,
        InvalidSample { .. } => false,
    })
}

test "terrain rejects excess magnitude" {
    let xs: Vec<i64> = [1000001]
    assert (try {
        let _ = summarize(xs)?
        false
    } catch {
        InvalidCount { .. } => false,
        InvalidSample { mm } => mm == 1000001,
    })
}

test "terrain count boundary" {
    let xs: Vec<i64> = []
    for _i in 0..1024u64 { xs.push(1000000) }
    let s = summarize(xs)?
    assert s.count == 1024 && s.total_mm == 1024000000
    xs.push(0)
    assert (try {
        let _ = summarize(xs)?
        false
    } catch {
        InvalidCount { n } => n == 1025,
        InvalidSample { .. } => false,
    })
}
```

## Comportement et résultat attendus

Pour [120,-40,70], compte=3, somme=150, minimum=-40, maximum=120. Les cas frontières sont vérifiés par l'oracle numérique séparé et listés dans la leçon. Le code Blood, quant à lui, reste NOT_RUN.

| case | count | total_mm | min_mm | max_mm |
|---|---:|---:|---:|---:|
| [120,-40,70] | 3 | 150 | -40 | 120 |
| [-5,5,-5,5] | 4 | 0 | -5 | 5 |
| 1024 × 1000000 | 1024 | 1024000000 | 1000000 | 1000000 |
| [] | InvalidCount | — | — | — |
| 1025 × 0 | InvalidCount | — | — | — |
| [1000001] | InvalidSample | — | — | — |

Sources et commandes [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25) : **NOT_RUN** dans ce cours. La syntaxe a été confrontée aux guides et exemples officiels épinglés, pas à un compilateur local. Les résultats attendus et les refus ne sont pas des sorties capturées.

## Piège fréquent

Le guide FFI décrit export et ABI C ainsi que WebAssembly; ils nécessitent une qualification distincte. Une bibliothèque chargée dans le processus partage ses risques et privilèges; ne la lance pas dans le moteur. On ne conclut ni vitesse ni sûreté à partir de nombres calculés. Mesure mêmes entrées, mêmes sorties, même machine, options d'overflow comparables, sépare démarrage et calcul, répète et rapporte médiane et p95.

## Exercice

Calcule les résultats pour [-5,5,-5,5], puis explique pourquoi [] doit être refusé. Quelle preuve faudrait-il avant une adoption du worker ?

<details>
<summary>Solution</summary>

Compte 4, somme 0, minimum -5, maximum 5. Une liste vide n'a pas de minimum ni maximum : InvalidCount. Exiger parité exacte sur cas acceptés/refusés, mutations, versions/empreintes, limites effectivement testées et mesures indépendantes. Un PASS numérique n'est pas une preuve visuelle, physique ou de sécurité.

</details>

## Sources primaires épinglées

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [docs/guide/ffi.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/ffi.md)
- [docs/guide/perf.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/perf.md)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
