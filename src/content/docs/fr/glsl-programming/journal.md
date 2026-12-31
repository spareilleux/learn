---
title: "Journal et vérifications"
description: "Contrôles statiques du contenu et calculs CPU fournis. glslang/spirv-val absents du PATH de préparation, non exécutés ; Vulkan natif, navigateur visuel et mesures device NOT_RUN. Labo illustratif CPU/navigateur, ni frame native, géométrie mesurée, ni benchmark."
sidebar:
  order: 11
---

2026-12-31 — Première édition dédiée GLSL, indépendante du cours Slang. Exemples d’étapes originaux et modèles CPU déterministes. Approche inspirée de Planetary pour ABI exacte, filtrage dérivé et séparation ombres/profondeur ; aucun asset privé, capture utilisateur ou code moteur distribué. Aucun rendu Planetary réel revendiqué.

Prochain jalon : compiler toutes les étapes avec glslang et spirv-val figés, relire l’interface reflétée et créer un hôte minimal. Ensuite capture native A/B/A à vue fixe pour matériau, ombres et zoom. Ne transforme pas calcul analytique/labo navigateur en preuve native.

## État des vérifications

Contrôles statiques du contenu et calculs CPU fournis. glslang/spirv-val absents du PATH de préparation, non exécutés ; Vulkan natif, navigateur visuel et mesures device NOT_RUN. Labo illustratif CPU/navigateur, ni frame native, géométrie mesurée, ni benchmark.

## Sources primaires

- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Khronos glslang](https://github.com/KhronosGroup/glslang)
- [SPIRV-Tools](https://github.com/KhronosGroup/SPIRV-Tools)
- [Vulkan Guide: Depth](https://docs.vulkan.org/guide/latest/depth.html)
- [Vulkan Guide: Shader memory layout](https://docs.vulkan.org/guide/latest/shader_memory_layout.html)
- [Vulkan Guide: Synchronization examples](https://docs.vulkan.org/guide/latest/synchronization_examples.html)
- [Slang SPIR-V target specifics](https://docs.shader-slang.org/en/latest/external/slang/docs/user-guide/a2-01-spirv-target-specific.html)
- [Slang matrix layout differences](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/a1-01-matrix-layout.html)

[Mission](../)
