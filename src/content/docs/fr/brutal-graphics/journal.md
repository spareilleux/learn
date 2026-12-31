---
title: "Journal de progression"
sidebar:
  order: 99
---

## 2026-12-30 — première édition source seule

Lecture de la documentation BRUTAL et README publics. Le point clé : framework expose outils, mais propriété, provenance, validité renderer et preuves restent à concevoir. Huit miniatures et schémas originaux préparés ; aucun compilateur ni GPU exécuté.

- [1. Framework, moteur et propriétaire de frame](../01-framework-and-frame/) — SOURCE_READ / NOT_RUN
- [2. Import des assets et conventions de maillage](../02-meshes-and-assets/) — SOURCE_READ / NOT_RUN
- [3. Géométrie composable : briques de type Lego](../03-lego-composition/) — SOURCE_READ / NOT_RUN
- [4. Caméra, lunette et télémétrie](../04-camera-scope-telemetry/) — SOURCE_READ / NOT_RUN
- [5. Tuiles de relief, LOD et streaming](../05-terrain-lod-streaming/) — SOURCE_READ / NOT_RUN
- [6. Matériaux, ombres et atmosphère](../06-materials-shadows/) — SOURCE_READ / NOT_RUN
- [7. Profilage GPU et diagnostic reproductible](../07-gpu-diagnostics/) — SOURCE_READ / NOT_RUN
- [8. Meshes, Gaussian splats et capstone de recherche](../08-hybrid-capstone/) — SOURCE_READ / NOT_RUN

## Prochaine validation

Sur machine isolée autorisée : compiler les miniatures CPU originales, comparer stdout exact, puis exemples officiels fenêtre/triangle, validation layers, hot reload synthétique et une frame native. Noter versions, hashes, erreurs, avant/après. Un hybride natif exige autorisation et mesures GPU réelles et indépendantes.

[BRUTAL pour les développeurs 3D](../)
