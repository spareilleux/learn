---
title: "Projet : matériau terrain et migration vers Slang"
description: "Construis matériau terrain réutilisable, pas moteur terrain. Préserve géométrie mesurée, valide présentation."
sidebar:
  order: 10
---

Construis matériau terrain réutilisable, pas moteur terrain. Préserve géométrie mesurée, valide présentation.

<img src="../../../glsl-lab/fr/footprint.svg" alt="Empreinte du motif" loading="lazy">

*Schéma illustratif ; pas de mesure GPU native ou physique.*

[Ouvrir le laboratoire interactif](../../../glsl-lab/fr/)

## Concept

Échelles planétaires : altitude publique mesurée → forme ; images/albédo sourcés → couleur grossière ; microtexture procédurale → détail visuel avec incertitude explicite. Ne remplace pas relief mesuré ou collision par normal map. Coordonnées monde stables et variation bornée crédible, pas mesure NASA. Règles lumière/matériau/filtrage réutilisables sur profils figés ; chaque site garde source, repère, comparaison.

Migration Slang : fixe contrat stage/entry, locations, set/binding/type descripteur, dimensions image/tableau, offsets/strides, push ranges, multiplication matrices, specialization constants. Compile même cible Vulkan, valide SPIR-V réel, compare interfaces et octets hôte. Syntaxe/attributs Slang structurent réutilisation, mais réécriture/compilateur ne doit pas changer silencieusement rendu. GLSL référence vs Slang candidat même hôte/caméra/temps/lumière/assets/flags/format/pipeline. A/B/A, mutant ABI négatif ; garde ancien jusqu’à preuve.

Méthode inspirée Planetary : triangle/normale/profondeur, couleur grossière sourcée, microcontraste filtré empreinte écran, éclairage/ombre. Image plus riche n’est ni physique ni navigable certifiée. Aucun code moteur privé nécessaire.

## Exemple résolu

Associe surface.vert et terrain.frag (UBO set0, coarseAlbedo set1/binding0, push constants fragment8 octets). detailStrength=0 témoin, puis0,12 et metresToPeriods=8. Micro±1, visible1 : multiplicateur∈[0,88,1,12]. Empreinte≥1 : visible0→multiplicateur1. Preuve : module réel+ABI, même vue zéro/détail/zéro, balayage zoom, sortie linéaire et état/mesh inchangés. Sans natif, bornes analytiques et NOT_RUN. Cours Slang associé pour migration, pas parité supposée.

### Exemple source `terrain.frag`

```glsl
#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
layout(set=1,binding=0) uniform sampler2D coarseAlbedo;
layout(push_constant) uniform Terrain { float detailStrength; float metresToPeriods; } terrain;
void main(){
    vec2 p=world.xz*terrain.metresToPeriods;
    vec2 fp=fwidth(p);
    float visible=1.0-smoothstep(0.25,1.0,max(fp.x,fp.y));
    float micro=sin(6.2831853*p.x)*sin(6.2831853*p.y);
    vec3 albedo=texture(coarseAlbedo,texCoord).rgb;
    albedo*=1.0+clamp(terrain.detailStrength,0.0,0.12)*visible*micro;
    vec3 n=worldNormal*inversesqrt(max(dot(worldNormal,worldNormal),1e-12));
    float light=0.18+0.82*max(dot(n,vec3(0.0,0.8,0.6)),0.0);
    outColor=vec4(albedo*light,1.0);
}
```

## Contrôles d’acceptation

Livre source originale, provenance, version/cible, reçu SPIR-V/ABI, éventuellement3 images mêmes poses et statut visuel/perf/collision séparé. Pas images/assets privés publiés sans droits. Mutant mauvais binding/type refusé avant pipeline.

## Exercices — prédis avant d’ouvrir le corrigé

**1. detailStrength=0,12, visible0,5, micro=-1 : multiplicateur ?**

<details>
<summary>Voir le corrigé</summary>

1+0,12×0,5×(-1)=0,94. Matériau seulement, pas géométrie.

</details>

**2. Preuve minimale pour remplacer GLSL par Slang en stable ?**

<details>
<summary>Voir le corrigé</summary>

ABI binaire/hôte compatible, device/pipeline validés, A/B/A natif même pose et retour stable, perf mesurée séparément ; pas juste traduction/compile.

</details>

## Sources primaires

- [Slang SPIR-V target specifics](https://docs.shader-slang.org/en/latest/external/slang/docs/user-guide/a2-01-spirv-target-specific.html)
- [Slang matrix layout differences](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/a1-01-matrix-layout.html)
- [Vulkan Guide: Shader memory layout](https://docs.vulkan.org/guide/latest/shader_memory_layout.html)
- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)

[Mission](../) · [Précédent](../09-diagnosis-and-performance/) · [Journal daté et périmètre](../journal/)
