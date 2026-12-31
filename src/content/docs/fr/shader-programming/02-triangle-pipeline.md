---
title: "Sommets, fragments et interpolation"
description: "Imagine un triangle : trois invocations vertex produisent positions et couleurs ; le rasterizer crée des fragments ; chaque invocation fragment lit les valeurs interpolées."
sidebar:
  order: 2
---


## Des trois sommets aux fragments

<img src="../../../shader-lab/fr/step-1.svg" alt="Trois points colorés forment un triangle ; la grille montre les fragments et couleurs interpolées." loading="lazy">

Positions et couleurs des sommets sont les entrées. À l'intérieur du triangle, les couleurs se mélangent ; à l'extérieur, aucun fragment.

*Démonstration illustrative CPU/navigateur. Ni image Vulkan native, ni mesure NASA, ni benchmark.*

[Laboratoire interactif (sans installation)](../../../shader-lab/fr/)

Imagine un triangle : trois invocations vertex produisent positions et couleurs ; le rasterizer crée des fragments ; chaque invocation fragment lit les valeurs interpolées.

## L’idée

La position du sommet est dans l’espace clip homogène. La location 0 en sortie du vertex et en entrée du fragment doit avoir le même type et la même interpolation. Vulkan configure aussi le culling, le viewport, le scissor et la profondeur. Utilise vkCmdDraw avec 3 sommets, 1 instance, firstVertex 0 et firstInstance 0. Les tableaux sont indexés par VertexID ; au-delà de trois sommets, on sort des limites.

## Exemple expliqué

Au barycentre, les trois poids valent 1/3. Tous les W clip valent 1 : l’interpolation perspective donne ici (1/3,1/3,1/3). Sur un sommet, la couleur correspond à celle attribuée. C’est une attente mathématique CPU, pas une capture. Compile vertexMain et fragmentMain séparément ; les équivalents GLSL se trouvent dans triangle.vert et triangle.frag.

### `triangle.slang`

```hlsl
struct VertexOut {
    float4 position : SV_Position;
    [[vk::location(0)]] float3 tint : COLOR0;
};
[shader("vertex")]
VertexOut vertexMain(uint id : SV_VertexID) {
    const float2 positions[3] = {float2(-0.6,-0.5),float2(0.6,-0.5),float2(0,0.6)};
    const float3 colors[3] = {float3(1,0,0),float3(0,1,0),float3(0,0,1)};
    VertexOut output;
    output.position = float4(positions[id],0.5,1);
    output.tint = colors[id];
    return output;
}
[shader("fragment")]
float4 fragmentMain(VertexOut input) : SV_Target0 {
    return float4(input.tint,1);
}
```

### `triangle.vert`

```glsl
#version 450
layout(location = 0) out vec3 tint;
const vec2 positions[3] = vec2[](vec2(-0.6,-0.5),vec2(0.6,-0.5),vec2(0,0.6));
const vec3 colors[3] = vec3[](vec3(1,0,0),vec3(0,1,0),vec3(0,0,1));
void main() {
    gl_Position = vec4(positions[gl_VertexIndex],0.5,1);
    tint = colors[gl_VertexIndex];
}
```

### `triangle.frag`

```glsl
#version 450
layout(location=0) in vec3 tint;
layout(location=0) out vec4 color;
void main() { color = vec4(tint,1); }
```

## Vérification

Portée : compilation hors ligne et contrôles ABI structurels, aucune exécution GPU native. Les commandes ci-dessous partent du dossier code/shader-programming.

Les exécutables sont sur PATH. La commande glslangValidator autonome est à vérifier localement. Utilise le contrôleur pour reproduire notre voie frontale Slang/GLSL testée.

```sh
slangc examples/triangle.slang -entry vertexMain -stage vertex -target spirv -o triangle-vert.spv
slangc examples/triangle.slang -entry fragmentMain -stage fragment -target spirv -o triangle-frag.spv
glslangValidator -V --target-env vulkan1.2 examples/triangle.vert -o triangle.vert.spv
glslangValidator -V --target-env vulkan1.2 examples/triangle.frag -o triangle.frag.spv
python check.py --slangc slangc
```

## Exercices

**1.** Pour des poids 0,5, 0,25, 0,25, calcule la couleur linéaire.

<details>
<summary>Solution</summary>

(0.5,0.25,0.25). Alpha reste 1.

</details>

**2.** La location 0 peut-elle être float2 au fragment et float3 au vertex ?

<details>
<summary>Solution</summary>

Ne suppose pas une compatibilité. Fais correspondre explicitement type et location et valide le pipeline. Une interface UV n’est pas une interface couleur.

</details>

## Ressources

- [Graphics pipeline](https://docs.vulkan.org/tutorial/latest/03_Drawing_a_triangle/02_Graphics_pipeline_basics/00_Introduction.html)
- [Shader modules](https://docs.vulkan.org/tutorial/latest/03_Drawing_a_triangle/02_Graphics_pipeline_basics/01_Shader_modules.html)
- [Vulkan shader interfaces](https://docs.vulkan.org/spec/latest/chapters/interfaces.html)

[Leçon précédente](../01-first-shader/) · [Leçon suivante](../03-spaces-and-transforms/)
