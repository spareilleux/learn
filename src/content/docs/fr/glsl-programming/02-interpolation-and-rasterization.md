---
title: "Interfaces sommet-fragment et interpolation"
description: "Un triangle rouge, vert, bleu rend visible une règle : les fragments reçoivent des valeurs interpolées."
sidebar:
  order: 2
---

Un triangle rouge, vert, bleu rend visible une règle : les fragments reçoivent des valeurs interpolées.

<img src="../../../glsl-lab/fr/pipeline.svg" alt="Du clip à la couleur" loading="lazy">

*Schéma illustratif ; pas de mesure GPU native ou physique.*

[Ouvrir le laboratoire interactif](../../../glsl-lab/fr/)

## Concept

gl_Position fournit une coordonnée clip homogène. Le rasteriseur découpe, divise par w, applique le viewport aux NDC et détermine la couverture ; le shader de fragment reçoit les attributs interpolés. location identifie un emplacement d’interface, pas une adresse CPU. Dans ce cours, conserve types et locations identiques ; il existe des exceptions avancées dépendantes des fonctionnalités. smooth est l’interpolation perspective-correcte par défaut ; noperspective est linéaire écran ; flat utilise le sommet provoquant. Les valeurs entières exigent flat. La sortie location 0 correspond à une pièce jointe couleur compatible ; blending, profondeur/stencil et multisampling relèvent de l’état pipeline.

Pour des poids écran b_i, la valeur perspective-correcte vaut sum(b_i*a_i/w_i)/sum(b_i/w_i). Si w_i=1, c’est la moyenne pondérée. Ne confonds pas couverture, alpha et coordonnées du monde.

## Exemple résolu

Avec poids écran 0,2 ; 0,3 ; 0,5 et w=1, la couleur RGB vaut (0,2 ; 0,3 ; 0,5). Avec w=(1,2,4), les facteurs normalisés deviennent (0,4211 ; 0,3158 ; 0,2632), division par 0,475. Ce sont des interpolants idéaux, pas des pixels mesurés. Modifie w dans le labo visuel sans toucher les couleurs des sommets.

### Exemple source `triangle.vert`

```glsl
#version 450
layout(location=0) out vec3 color;
const vec2 positions[3]=vec2[3](vec2(-0.7,-0.6),vec2(0.7,-0.6),vec2(0.0,0.7));
const vec3 colors[3]=vec3[3](vec3(1,0,0),vec3(0,1,0),vec3(0,0,1));
void main(){
    gl_Position=vec4(positions[gl_VertexIndex],0.5,1.0);
    color=colors[gl_VertexIndex];
}
```

### Exemple source `triangle.frag`

```glsl
#version 450
layout(location=0) in vec3 color;
layout(location=0) out vec4 outColor;
void main(){outColor=vec4(color,1.0);}
```

## Contrôles d’acceptation

Vérifie location 0 vec3 des deux étapes, format couleur, viewport/scissor, ordre et profondeur. Une image à w différent nécessite un nouveau test natif.

## Exercices — prédis avant d’ouvrir le corrigé

**1. Avec w=1 et poids 0,25 ; 0,25 ; 0,5, quelle couleur ?**

<details>
<summary>Voir le corrigé</summary>

(0,25 ; 0,25 ; 0,5), avant transfert de sortie/blending.

</details>

**2. Comment transmettre un identifiant de matériau int sans mélanger les IDs ?**

<details>
<summary>Voir le corrigé</summary>

Déclare flat out/in int avec location identique. La convention du sommet provoquant est déterminée par le pipeline/hôte ; les IDs sont catégoriels.

</details>

## Sources primaires

- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)

[Mission](../) · [Précédent](../01-language-and-toolchain/) · [Suite](../03-spaces-matrices-and-depth/)
