---
title: "GLSL et la chaîne Vulkan"
description: "Écris un shader, pas un moteur de rendu. Distingue le langage, le compilateur, le binaire et le pipeline hôte."
sidebar:
  order: 1
---

Écris un shader, pas un moteur de rendu. Distingue le langage, le compilateur, le binaire et le pipeline hôte.

<img src="../../../glsl-lab/fr/pipeline.svg" alt="Du clip à la couleur" loading="lazy">

*Schéma illustratif ; pas de mesure GPU native ou physique.*

[Ouvrir le laboratoire interactif](../../../glsl-lab/fr/)

## Concept

GLSL ressemble au C, mais chaque invocation reçoit ses propres entrées. Un shader de sommet transforme un sommet ; un shader de fragment calcule une couleur ou profondeur candidate ; un shader de calcul travaille en groupes sans rasteriseur. Les exécutions sont parallèles et une variable globale ne synchronise pas les invocations. Vulkan ne consomme pas directement le texte GLSL : compile le dialecte Vulkan en SPIR-V, crée un module puis un pipeline compatible. Les règles d’OpenGL diffèrent ; une location d’uniforme OpenGL n’est pas un binding de descripteur Vulkan.

Déclare #version 450 et les extensions .vert/.frag/.comp. Le point d’entrée Vulkan est main. gl_VertexIndex est le nom Vulkan ; le triangle ci-dessous utilise un tableau constant de trois éléments. L’hôte doit dessiner exactement trois sommets, firstVertex=0. Un compilateur n’est ni le pilote graphique ni une preuve de justesse.

## Exemple résolu

Compile les deux sources séparément. Repère location 0 dans les deux étapes. Prédit les trois coordonnées clip et couleurs avant de créer un pipeline hôte. Ne dessine PAS six sommets : tu dépasserais le tableau. Ici w=1 et z=0,5 dans la profondeur clip Vulkan [0,w].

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

Enregistre exécutable/version, commande, SHA source et SHA SPIR-V. Outil absent : NOT_RUN. Validation du module, pipeline et image native sont distincts.

## Exercices — prédis avant d’ouvrir le corrigé

**1. Quel fichier contrôle la position, lequel la couleur ? Pourquoi compiler ne suffit-il pas ?**

<details>
<summary>Voir le corrigé</summary>

triangle.vert écrit gl_Position ; triangle.frag écrit outColor. L’hôte doit créer pipeline, ressources et cible, soumettre puis présenter.

</details>

**2. Peut-on dessiner vertexCount=4 avec firstVertex=0 ?**

<details>
<summary>Voir le corrigé</summary>

Non, la quatrième invocation lit l’indice 3 au-delà du tableau. Respecte les trois sommets ou modifie le contrat source/hôte.

</details>

## Sources primaires

- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Khronos glslang](https://github.com/KhronosGroup/glslang)
- [SPIRV-Tools](https://github.com/KhronosGroup/SPIRV-Tools)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)

[Mission](../) · [Suite](../02-interpolation-and-rasterization/)
