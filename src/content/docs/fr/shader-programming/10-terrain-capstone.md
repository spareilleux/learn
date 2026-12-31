---
title: "Projet final : un matériau de terrain reproductible"
description: "Construis un petit laboratoire de matériau bilingue shader : distingue maillage connu et matériau procédural, valide les interfaces hors ligne et conçois un vrai test natif sans prétendre l’avoir exécuté."
sidebar:
  order: 10
---

Construis un petit laboratoire de matériau bilingue shader : distingue maillage connu et matériau procédural, valide les interfaces hors ligne et conçois un vrai test natif sans prétendre l’avoir exécuté.

## L’idée

Phase 1 : compile vertex UV et fragment terrain dans les deux langages. Enregistre version, empreintes et réflexion des interfaces. Phase 2 : déclare un plan test à UV connus, caméra et lumière fixes, cible linéaire, exposition fixe, pas d’aléatoire. Phase 3 : intègre dans un hôte existant avec un flag indépendant ON/OFF. Phase 4 : visualise référence, migration et retour et compare les mêmes conditions. Phase 5 : améliore uniquement si chiffres et images concordent ; pas de promotion automatique ni reconstruction de terrain non observé. Distingue provenance : géométrie relevée, palette artistique, grain procédural ; aucun ne remplace la physique.

## Exemple expliqué

Grille d’acceptation : 1) tous cas hors ligne verts et négatif refusé, 2) ressources conformes à une fiche ABI indépendante et validation runtime, 3) A et A restauré identiques si déterministes ; compare B avec tolérances pixels et zone déclarées avant essai, 4) performances par timestamps GPU réels (chauffe, même pose, pas de capture pendant la mesure) et p95, 5) retour sûr sans perte de ressources/état, 6) provenance et limites explicites. 4K = 8 294 400 pixels ; 60 Hz = 16,67 ms/image, pas une promesse pour tout appareil. Cible de calcul : p95 référence 16,1 ms et +0,5 ms donnent 16,6 ms, sous 16,67 ms mais à mesurer réellement.

```text
A: baseline, exact mesh and camera
B: same mesh and camera, candidate material only
C: restored baseline
PASS only if identity, ABI, locality, visual quality, timing and return all pass
```

## Vérification

Portée : compilation hors ligne et contrôles ABI structurels, aucune exécution GPU native. Les commandes ci-dessous partent du dossier code/shader-programming.

```sh
python check.py --slangc slangc
```

## Exercices

**1.** Conçois un test négatif de la migration du matériau.

<details>
<summary>Solution</summary>

Change exprès set/binding ou 2D vers tableau 2D sur copie isolée. Le contrôle d’interface indépendant doit refuser avant draw/dispatch ; jamais de descripteur invalide dans la vraie scène. Restaure l’original exact.

</details>

**2.** Quel verdict si compilation et ABI passent, mais aucune capture GPU native ?

<details>
<summary>Solution</summary>

Compilation/ABI hors ligne PASS ; image native, qualité visuelle, performances et livraison HOLD/NOT_RUN. Publie source et reçus bornés, pas d’image fictive.

</details>

## Ressources

- [Vulkan shader interfaces](https://docs.vulkan.org/spec/latest/chapters/interfaces.html)
- [GPU timestamp queries](https://docs.vulkan.org/samples/latest/samples/api/timestamp_queries/README.html)
- [SPIR-V tools](https://github.com/KhronosGroup/SPIRV-Tools)

[Leçon précédente](../09-migration-and-validation/) · [Leçon suivante](../journal/)
