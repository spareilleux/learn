---
title: "GLSL pour Vulkan — des pixels au terrain"
description: "Dix leçons dédiées à GLSL, laboratoire visuel, shaders originaux et 20 exercices corrigés."
sidebar:
  order: 0
---

Tu connais un peu la programmation (C#, Rust, Go, Java ou similaire) et veux comprendre ce que fait vraiment un shader. Aucune expérience 3D requise. Observe, prédis les valeurs, puis inspecte le code. Mission finale : matériau terrain réutilisable et borné pour un pipeline Vulkan, puis comparaison disciplinée GLSL→Slang. Ce cours complète le cours général/Slang et approfondit sémantique GLSL, ABI hôte, textures, ombres, profondeur et validation.

<img src="../../glsl-lab/fr/pipeline.svg" alt="Du clip à la couleur" loading="lazy">

[Ouvrir le laboratoire interactif](../../glsl-lab/fr/)

## État des vérifications

Contrôles statiques du contenu et calculs CPU fournis. glslang/spirv-val absents du PATH de préparation, non exécutés ; Vulkan natif, navigateur visuel et mesures device NOT_RUN. Labo illustratif CPU/navigateur, ni frame native, géométrie mesurée, ni benchmark.

Éditeur et terminal. Facultatif : Vulkan SDK ou glslang/spirv-val déjà installés, pilote compatible et application hôte Vulkan pour dessiner. Aucun installateur lancé. Sources originales, pas application hôte complète. Modèles CPU et labo navigateur indépendants du GPU ; compilation réelle et rendu natif restent NOT_RUN.

Chaîne de compilation facultative (si outils déjà installés) :

```sh
glslangValidator -V --target-env vulkan1.0 triangle.vert -o triangle.vert.spv
spirv-val --target-env vulkan1.0 triangle.vert.spv
spirv-dis triangle.vert.spv -o triangle.vert.spvasm
```

Contrats : chaque listing correspond à une étape autonome originale dans code/glsl-programming. Relie vertex/fragment seulement avec interfaces compatibles. Les fragments matériau, empreinte, ombre, debug et terrain s’associent à surface.vert ; les deux étapes triangle vont ensemble. Les compute sont séparés. Configuration hôte/pipeline réellement validée nécessaire.

## Les dix leçons

1. [GLSL et la chaîne Vulkan](01-language-and-toolchain/)
2. [Interfaces sommet-fragment et interpolation](02-interpolation-and-rasterization/)
3. [Espaces, matrices et précision de profondeur](03-spaces-matrices-and-depth/)
4. [Descripteurs, std140/std430 et ABI SPIR-V](04-descriptors-and-memory-layout/)
5. [Textures, dérivées et détail projeté](05-textures-derivatives-and-lod/)
6. [Lumière linéaire, normales et matériaux](06-linear-light-and-materials/)
7. [Cartes d’ombres, biais et contact](07-shadow-maps-and-depth/)
8. [Shaders de calcul, buffers et synchronisation](08-compute-and-synchronization/)
9. [Diagnostic GLSL et mesure GPU](09-diagnosis-and-performance/)
10. [Projet : matériau terrain et migration vers Slang](10-terrain-capstone-and-slang-migration/)

[Cours associé : Slang, GLSL et Vulkan](../shader-programming/)

[Journal daté et périmètre](journal/)

## Sources primaires

- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Khronos glslang](https://github.com/KhronosGroup/glslang)
- [SPIRV-Tools](https://github.com/KhronosGroup/SPIRV-Tools)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)
- [Slang SPIR-V target specifics](https://docs.shader-slang.org/en/latest/external/slang/docs/user-guide/a2-01-spirv-target-specific.html)

- [Journal du projet Planetary](../planetary-expeditions/journal/)
