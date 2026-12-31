---
title: "Lumière linéaire, normales et matériaux"
description: "Une surface peut paraître mate, métallique ou poussiéreuse sans ajouter de triangles. Distingue illustration et réalisme physique."
sidebar:
  order: 6
---

Une surface peut paraître mate, métallique ou poussiéreuse sans ajouter de triangles. Distingue illustration et réalisme physique.

<img src="../../../glsl-lab/fr/light.svg" alt="Éclairage linéaire" loading="lazy">

*Schéma illustratif ; pas de mesure GPU native ou physique.*

[Ouvrir le laboratoire interactif](../../../glsl-lab/fr/)

## Concept

Travaille en lumière linéaire. Une couleur de base sRGB doit être décodée une seule fois, souvent par le format GPU ; normales, rugosité, métallicité et profondeur sont des données, sans sRGB. Éclairage et blending dans l’espace linéaire prévu. Une cible HDR préserve les valeurs supérieures à1 avant exposition/tone mapping ; transfert d’affichage séparé. Ne réencode pas si le swapchain effectue déjà sRGB.

Lambert diffuse=max(dot(N,L),0) avec vecteurs unitaires dans le même espace. Le demi-vecteur H=normalize(L+V) fournit un lobe Blinn-Phong pédagogique ; safeUnit évite NaN près du vecteur nul. Ici rugosité change exposant, pas une distribution microfacettes mesurée. Un vrai PBR tient compte de l’énergie diffuse, géométrie/distribution/Fresnel, métaux/diélectriques et environnement. Normal map exige une base tangente orientée (tangentes vérifiées ou dérivées UV) ; contrôle UV discontinues et triangles dégénérés.

## Exemple résolu

N=L=(0,1,0) : facteur couleur1 ; N,L orthogonaux : facteur0,12. Albedo=(0,4 ; 0,25 ; 0,1), sans spéculaire : (0,048 ; 0,03 ; 0,012). Shader borne paramètres et produit valeur linéaire ; ambiant/lobe illustratifs, pas PBR complet. Au labo change angle et facteur diffus ; géométrie fixe.

### Exemple source `material.frag`

```glsl
#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
layout(set=1,binding=0) uniform sampler2D baseColor;
layout(std140,set=1,binding=1) uniform Lighting {
    vec4 lightDirection; // surface to light, xyz
    vec4 eyePosition;    // xyz
    vec4 factors;       // x roughness proxy, y specular strength
} light;
vec3 safeUnit(vec3 p){return p*inversesqrt(max(dot(p,p),1e-12));}
void main(){
    vec3 N=safeUnit(worldNormal);
    vec3 L=safeUnit(light.lightDirection.xyz);
    vec3 V=safeUnit(light.eyePosition.xyz-world);
    vec3 H=safeUnit(L+V);
    float diffuse=max(dot(N,L),0.0);
    float exponent=mix(128.0,4.0,clamp(light.factors.x,0.0,1.0));
    float spec=diffuse>0.0?pow(max(dot(N,H),0.0),exponent)*clamp(light.factors.y,0.0,1.0):0.0;
    vec3 albedo=texture(baseColor,texCoord).rgb;
    outColor=vec4(albedo*(0.12+0.88*diffuse)+vec3(spec),1.0);
}
```

## Contrôles d’acceptation

Vérifie set1 bindings0 sampler et1 UBO, formats linéaire/sRGB, matrice normale, textures et paramètres. Compare normale constante, albedo non éclairé, diffuse puis spéculaire avec caméra/lumière identiques.

## Exercices — prédis avant d’ouvrir le corrigé

**1. Albedo linéaire0,4, diffuse0, ambiant0,12 : sortie sans spéculaire ?**

<details>
<summary>Voir le corrigé</summary>

0,048 linéaire, pas forcément0,048 encodé écran.

</details>

**2. Rugosité en sRGB ?**

<details>
<summary>Voir le corrigé</summary>

Non : donnée scalaire ; décodage changerait le paramètre.

</details>

## Sources primaires

- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)

[Mission](../) · [Précédent](../05-textures-derivatives-and-lod/) · [Suite](../07-shadow-maps-and-depth/)
