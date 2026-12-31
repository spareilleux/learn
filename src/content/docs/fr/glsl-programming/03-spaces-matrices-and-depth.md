---
title: "Espaces, matrices et précision de profondeur"
description: "Un télescope grossit l’image sans rapprocher la caméra. Les conventions déterminent découpage et conflit de profondeur."
sidebar:
  order: 3
---

Un télescope grossit l’image sans rapprocher la caméra. Les conventions déterminent découpage et conflit de profondeur.

<img src="../../../glsl-lab/fr/depth.svg" alt="Profondeur et distance" loading="lazy">

*Schéma illustratif ; pas de mesure GPU native ou physique.*

[Ouvrir le laboratoire interactif](../../../glsl-lab/fr/)

## Concept

Distingue espace objet, monde, vue, clip, NDC et écran. GLSL traite vec4 comme colonne dans M*v ; les constructeurs mat4 listent les colonnes. Un hôte en vecteurs lignes ou stockage row-major doit sérialiser les octets compatibles, pas transposer deux fois. La normale utilise l’inverse-transposée de la partie linéaire de la matrice modèle ; renormalise après interpolation. Ne mélange pas normale de vue et lumière monde. Vulkan utilise par défaut 0≤z≤w, contrairement à la profondeur clip OpenGL -w≤z≤w. Projection, viewport Y, orientation des faces, UV et projection d’ombre doivent être cohérents.

Profondeur perspective classique, distance d>0, proche n, loin f : z=f/(f-n)-fn/((f-n)d). Le pas flottant près de z=1 vaut environ 2^-24 ; donc delta distance ≈ ulp(z)*d²*(f-n)/(fn). À n=0,1 m, f=1600 m, d=250 m : environ 0,037 m. Le zoom change le champ, pas cette résolution. Des surfaces coplanaires peuvent scintiller. Reverse-Z exige projection, clear, compare et consommateurs cohérents, pas une rustine isolée.

## Exemple résolu

Le UBO scène contient 3 mat4 aux offsets 0,64,128 (192 octets). Commence avec identité et (1,2,3,1), puis une translation ; vérifie le point projeté. debug.frag mode 0 affiche la profondeur non linéaire, pas des mètres ; mode 1 encode la normale en RGB. À 50 m, pas nominal ≈1,49 mm ; à 250 m ≈37,25 mm. Modifie distance et zoom séparément au labo. Une carte d’ombre utilise une autre projection : pas de conclusion de contact à partir du seul z principal.

### Exemple source `surface.vert`

```glsl
#version 450
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 uv;
layout(std140,set=0,binding=0) uniform Scene {
    mat4 viewProjection;
    mat4 model;
    mat4 normalMatrix;
} scene;
layout(location=0) out vec3 world;
layout(location=1) out vec3 worldNormal;
layout(location=2) out vec2 texCoord;
void main(){
    vec4 p=scene.model*vec4(position,1.0);
    world=p.xyz;
    worldNormal=mat3(scene.normalMatrix)*normal;
    texCoord=uv;
    gl_Position=scene.viewProjection*p;
}
```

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

Fige matrices et octets, proche/loin, format profondeur, comparaison et clear. Compare taille projetée identique avec caméra proche puis zoom distant. Ne déduis pas un bug de robot de ce seul calcul.

## Exercices — prédis avant d’ouvrir le corrigé

**1. Le modèle étire x×2, y×1 ; pourquoi l’inverse-transposée pour une normale oblique ?**

<details>
<summary>Voir le corrigé</summary>

Les tangentes sont transformées par M. L’inverse-transposée préserve le produit scalaire nul avec ces tangentes ; normalise ensuite.

</details>

**2. Distance 50→250 m à n/f et ulp près de 1 fixes : facteur de croissance du pas ?**

<details>
<summary>Voir le corrigé</summary>

(250/50)^2=25. Le zoom seul ne corrige pas ; teste profondeur et faces en recouvrement.

</details>

## Sources primaires

- [Vulkan Guide: Depth](https://docs.vulkan.org/guide/latest/depth.html)
- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Slang matrix layout differences](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/a1-01-matrix-layout.html)

[Mission](../) · [Précédent](../02-interpolation-and-rasterization/) · [Suite](../04-descriptors-and-memory-layout/)
