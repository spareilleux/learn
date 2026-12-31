---
title: "Diagnostic GLSL et mesure GPU"
description: "Triangle rouge, rayures ou hausse frametime sont observations, pas diagnostics. Une variable à la fois."
sidebar:
  order: 9
---

Triangle rouge, rayures ou hausse frametime sont observations, pas diagnostics. Une variable à la fois.

<img src="../../../glsl-lab/fr/depth.svg" alt="Profondeur et distance" loading="lazy">

*Schéma illustratif ; pas de mesure GPU native ou physique.*

[Ouvrir le laboratoire interactif](../../../glsl-lab/fr/)

## Concept

Preuves par couches : compile/spirv-val, réflexion/ABI hôte, pipeline natif, vues debug, images/temporalité et timestamps GPU. Compiler ne prouve fonctionnalités device, barrières, bindings. Debug normale RGB, UV et gl_FragCoord.z répondent à questions distinctes. Unlit supprimant défaut suggère lumière/matériau/ombre, sans identifier lequel. Si géométrie/IDs changent, inspecte recouvrements/transforms/clipping/z. Ne change pas near aveuglément sans test clipping.

Timestamps GPU : bits valides, période, étapes supportées ; overhead requêtes séparé, pas scanout. Cadence hôte inclut submit, attente, composition, présentation. 60 FPS=1000/60≈16,67ms ; p95/p99 et 1% low. Moins triangles ne prouve pas FPS. Caméra/lumière/scène fixes, chauffe, baseline/candidat/baseline, exclure capture/setup et sérialisation diagnostic du timing propre ; données brutes.

## Exemple résolu

Exemple p50 GPU19,75ms implique ~50,6images/s sur durée seule, pas FPS affiché. Cible16,67 exige≥3,08ms gain. Mesure passes avant shaders. DebugChoice mode1 normale RGB (N=(0,1,0)→(0,5 ; 1 ; 0,5)) ; mode2 UV ; mode0 profondeur encodée. Même pose exacte ; flags/viewport différents invalident parité.

### Exemple source `debug.frag`

```glsl
#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
layout(push_constant) uniform DebugChoice { int mode; } debug;
void main(){
    vec3 n=worldNormal*inversesqrt(max(dot(worldNormal,worldNormal),1e-12));
    if(debug.mode==1)outColor=vec4(0.5+0.5*n,1.0);
    else if(debug.mode==2)outColor=vec4(fract(texCoord),0.0,1.0);
    else outColor=vec4(vec3(gl_FragCoord.z),1.0);
}
```

## Contrôles d’acceptation

Variante, SHA source/binaire/hôte, device/extent, passe réelle et reçu. Répétition A/C sous tolérance fixée. Inconnues explicites ; pas benchmark public sans natif.

## Exercices — prédis avant d’ouvrir le corrigé

**1. Compile/spirv-val verts, image noire : couche suivante ?**

<details>
<summary>Voir le corrigé</summary>

Interface/ressources pipeline, bindings/layout, transforms, viewport/depth/cull, logs ; puis unlit/debug.

</details>

**2. GPU22ms et cadence hôte25ms :60 FPS ?**

<details>
<summary>Voir le corrigé</summary>

Non, dépassent16,67ms. GPU et cadence affichée diffèrent ; mesure goulet/distributions.

</details>

## Sources primaires

- [SPIRV-Tools](https://github.com/KhronosGroup/SPIRV-Tools)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)
- [Vulkan Guide: Depth](https://docs.vulkan.org/guide/latest/depth.html)

[Mission](../) · [Précédent](../08-compute-and-synchronization/) · [Suite](../10-terrain-capstone-and-slang-migration/)
