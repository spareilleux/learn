---
title: "Textures, dérivées et détail projeté"
description: "Les rayures fines produisent du moiré quand les pixels échantillonnent trop peu. Mesure l’empreinte plutôt que la seule distance."
sidebar:
  order: 5
---

Les rayures fines produisent du moiré quand les pixels échantillonnent trop peu. Mesure l’empreinte plutôt que la seule distance.

<img src="../../../glsl-lab/fr/footprint.svg" alt="Empreinte du motif" loading="lazy">

*Schéma illustratif ; pas de mesure GPU native ou physique.*

[Ouvrir le laboratoire interactif](../../../glsl-lab/fr/)

## Concept

texture(sampler2D,uv) échantillonne selon l’état du sampler et dérivées implicites du fragment. Les niveaux mip réduisent les hautes fréquences en minification ; bilinéaire interpole entre texels, trilinéaire entre mips, anisotropie aide les empreintes allongées à incidence rasante si disponible. Grossissement et minification diffèrent : anisotropie ne corrige pas conflit de profondeur ou géométrie absente. dFdx/dFdy/fwidth mesurent dérivée écran locale ; leur comportement de quad peut être indéfini dans un branchement non uniforme : calcule avant divergence. textureGrad reçoit gradients explicites ; textureLod niveau explicite selon besoin.

Le détail procédural doit rester ancré au monde. Une période fixe devient sous-pixel au loin ou faible zoom ; atténue le contraste vers une période/pixel pour éviter alias. Le télescope change la taille projetée à distance identique : dérivées écran plutôt que distance seule. Matériau limité illustratif, pas de pierres mesurées ni collision.

## Exemple résolu

footprint.frag multiplie world.xz par 8 périodes/m. fwidth(p) estime la phase couverte par un pixel. Maximum0,125 : contraste1 ; maximum1,0 : contraste0, ton moyen0,5. Entre0,25 et1,0 la transition est douce. Motif sinusoïdal original, ni texture de Mars ni filtre analytique exact. Compare brut/filtré au labo en changeant échelle ; regarde scintillement temporel aussi.

### Exemple source `footprint.frag`

```glsl
#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
// Illustrative world-space stripes. When a pixel covers many periods, fade to the mean.
void main(){
    vec2 p=world.xz*8.0;
    vec2 footprint=fwidth(p);
    float footprintMax=max(footprint.x,footprint.y);
    float contrast=1.0-smoothstep(0.25,1.0,footprintMax);
    float wave=0.5+0.5*sin(6.2831853*p.x)*sin(6.2831853*p.y);
    float tone=mix(0.5,wave,contrast);
    vec3 base=mix(vec3(0.24,0.13,0.075),vec3(0.52,0.34,0.19),tone);
    outColor=vec4(base,1.0);
}
```

## Contrôles d’acceptation

Fige vue/zoom, empreinte texture/mips/filtre/adressage/source. Capture zoom faible, fort, et même taille apparente à caméra proche. Contrôle déplacement et aller-retour de zoom ; une image seule ne prouve pas absence de scintillement.

## Exercices — prédis avant d’ouvrir le corrigé

**1. Empreinte de phase1,2 période/pixel : contraste ?**

<details>
<summary>Voir le corrigé</summary>

0, smoothstep est à1 et le ton converge vers0,5.

</details>

**2. Pourquoi ne pas utiliser seulement la distance ?**

<details>
<summary>Voir le corrigé</summary>

À distance fixe le télescope change l’empreinte ; les dérivées écran la saisissent. La distance ignore aussi l’incidence rasante.

</details>

## Sources primaires

- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)

[Mission](../) · [Précédent](../04-descriptors-and-memory-layout/) · [Suite](../06-linear-light-and-materials/)
