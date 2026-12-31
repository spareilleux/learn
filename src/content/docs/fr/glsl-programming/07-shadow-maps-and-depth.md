---
title: "Cartes d’ombres, biais et contact"
description: "Un télescope distant peut grossir un texel d’ombre de3 cm sur des dizaines de pixels. Ombres, z-fighting et matériaux exigent des tests distincts."
sidebar:
  order: 7
---

Un télescope distant peut grossir un texel d’ombre de3 cm sur des dizaines de pixels. Ombres, z-fighting et matériaux exigent des tests distincts.

<img src="../../../glsl-lab/fr/shadow.svg" alt="Empreinte d’ombre" loading="lazy">

*Schéma illustratif ; pas de mesure GPU native ou physique.*

[Ouvrir le laboratoire interactif](../../../glsl-lab/fr/)

## Concept

Shadow mapping : profondeur des casters depuis la lumière, puis comparaison récepteur. Exemple suppose projection lumière orthographique/compatible w positif, z/w Vulkan [0,1], mapping UV depuis xy clip conforme au viewport, compare LESS_OR_EQUAL (référence ≤ profondeur = éclairé). sampler2DShadow compare/filtre ; neuf taps avec taille inverse constituent PCF illustratif. Hôte choisit bord/adressage ; centre hors map éclairé ici, taps de bord suivent sampler.

Biais caster diffère du récepteur. Biais récepteur positif soustrait référence et réduit parfois acné ; excessif détache ombre (peter-panning). Taille, zone, pente, projection influencent. N’éteins pas ombres comme correctif permanent. Carte120m/4096=0,0293m par texel. À1018px/m (scope136× illustratif à250m), ~29,8px/texel ; PCF3×3≈89px avant effets géométriques. Grossissement carte d’ombre distinct du z principal.

## Exemple résolu

Fournis vraie passe et sampler comparatif ; inverseMapSizeBias.xy=(1/4096,1/4096), z positif choisi par A/B mesuré. Si7 taps sur9 éclairés en comparaison ponctuelle, visibilité7/9≈0,778. Comparatif linéaire : chaque tap peut déjà être fractionnaire. Plan/bloc suspendu puis même caméra ON/OFF/ON. Au labo change largeur/résolution et lis empreinte monde/écran.

### Exemple source `shadow.frag`

```glsl
#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
layout(std140,set=2,binding=0) uniform ShadowData {
    mat4 lightViewProjection;
    vec4 inverseMapSizeBias; // xy inverse size, z depth bias; w unused
} shadowData;
layout(set=2,binding=1) uniform sampler2DShadow depthMap;
float visibility(vec3 p){
    vec4 clip=shadowData.lightViewProjection*vec4(p,1.0);
    if(clip.w<=1e-6)return 1.0;
    vec3 q=clip.xyz/clip.w;
    vec2 uv=q.xy*0.5+0.5;
    if(any(lessThan(uv,vec2(0)))||any(greaterThan(uv,vec2(1)))||q.z<0||q.z>1)return 1.0;
    float ref=q.z-shadowData.inverseMapSizeBias.z;
    float result=0;
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
        vec2 tap=uv+vec2(x,y)*shadowData.inverseMapSizeBias.xy;
        result+=texture(depthMap,vec3(tap,ref));
    }
    return result/9;
}
void main(){
    float v=visibility(world);
    outColor=vec4(vec3(0.37,0.23,0.12)*(0.18+0.82*v),1.0);
}
```

## Contrôles d’acceptation

Enregistre passe/état comparaison réellement exécutés, pas CLI. ON/OFF/ON même pose/lumière/shader/géométrie/matériau ; silhouette/unlit et ROI ombre. Défaut persiste OFF : géométrie, profondeur principale ou matériau. Image sans preuve frame/état ne prouve pas cause.

## Exercices — prédis avant d’ouvrir le corrigé

**1. Biais récepteur trop grand ?**

<details>
<summary>Voir le corrigé</summary>

Détache ombre du caster/contact ; masque acné mais introduit peter-panning.

</details>

**2. Largeur120m résolution2048 vs4096 : texel monde ?**

<details>
<summary>Voir le corrigé</summary>

À 2048 : 0,05859375 m par texel ; à 4096 : 0,029296875 m par texel. Diviser la résolution par deux double la taille du texel monde. L’effet visuel dépend aussi de la projection, du PCF et des casters.

</details>

## Sources primaires

- [Vulkan Guide: Depth](https://docs.vulkan.org/guide/latest/depth.html)
- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)

[Mission](../) · [Précédent](../06-linear-light-and-materials/) · [Suite](../08-compute-and-synchronization/)
