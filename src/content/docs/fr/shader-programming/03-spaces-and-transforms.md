---
title: "Repères, matrices et normales"
description: "Un maillage commence dans le repère objet. L’hôte fournit la transformation modèle/vue/projection et le shader transmet les coordonnées clip au rasterizer."
sidebar:
  order: 3
---


## Les normales sont des directions

<img src="../../../shader-lab/fr/step-2.svg" alt="Des normales pointent hors de la surface ; la lumière est une direction indépendante." loading="lazy">

Une normale est une flèche, pas un déplacement. La direction de la lumière détermine le produit scalaire.

*Démonstration illustrative CPU/navigateur. Ni image Vulkan native, ni mesure NASA, ni benchmark.*

[Laboratoire interactif (sans installation)](../../../shader-lab/fr/)

Un maillage commence dans le repère objet. L’hôte fournit la transformation modèle/vue/projection et le shader transmet les coordonnées clip au rasterizer.

## L’idée

En notation vecteur-colonne, clip = P*V*M*position. Divise par W pour obtenir les NDC ; l’intervalle de profondeur Vulkan conventionnel est 0..1 après division. La convention Y dépend du viewport et de la projection ; n’inverse pas Y deux fois. Sous échelle non uniforme, transforme les normales par l’inverse transposée de la partie linéaire monde, puis normalise. L’ordre de stockage hôte et l’ordre mathématique sont des sujets distincts ; inspecte les décorations ABI et teste une transformation non symétrique. Une copie d’octets n’est pas une preuve.

## Exemple expliqué

L’exemple source est un vertex shader seul. Avec la matrice identité et (0.2,0.4,0.5), le clip vaut (0.2,0.4,0.5,1). Avec une translation colonne (0.1,0,0), attends (0.3,0.4,0.5,1). Nos listings SPIR-V contiennent réellement MatrixStride 16 ; le source Slang émet OpVectorTimesMatrix et l’entrée GLSL OpMatrixTimesVector, avec des décorations RowMajor. Voilà pourquoi il faut tester sémantique et layout ; aucun rendu natif de transformation n’a été exécuté.

### `transform.slang`

```hlsl
struct Camera { float4x4 mvp; };
[[vk::binding(0,0)]] ConstantBuffer<Camera> camera;
struct VertexIn {
    [[vk::location(0)]] float3 position : POSITION;
};
[shader("vertex")]
float4 main(VertexIn input) : SV_Position {
    return mul(camera.mvp,float4(input.position,1));
}
```

### `transform.vert`

```glsl
#version 450
layout(set=0,binding=0,std140) uniform Camera { mat4 mvp; } camera;
layout(location=0) in vec3 position;
void main() { gl_Position = camera.mvp * vec4(position,1); }
```

## Vérification

Portée : compilation hors ligne et contrôles ABI structurels, aucune exécution GPU native. Les commandes ci-dessous partent du dossier code/shader-programming.

Les exécutables sont sur PATH. La commande glslangValidator autonome est à vérifier localement. Utilise le contrôleur pour reproduire notre voie frontale Slang/GLSL testée.

```sh
slangc examples/transform.slang -entry main -stage vertex -target spirv -I examples -o transform.spv
glslangValidator -V --target-env vulkan1.2 examples/transform.vert -o transform.vert.spv
python check.py --slangc slangc
```

## Exercices

**1.** Avec clip=(1,2,3,4), calcule les NDC.

<details>
<summary>Solution</summary>

(0.25,0.5,0.75), dans l’intervalle de profondeur conventionnel.

</details>

**2.** Pourquoi l’identité seule ne détecte-t-elle pas une transposition erronée ?

<details>
<summary>Solution</summary>

L’identité est symétrique. Utilise translation, échelle non uniforme, rotation et matrice asymétrique, comparant le layout hôte et le résultat shader effectif.

</details>

## Ressources

- [Vulkan shader memory layout](https://docs.vulkan.org/guide/latest/shader_memory_layout.html)
- [Slang SPIR-V-specific features](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/a2-01-spirv-target-specific.html)

[Leçon précédente](../02-triangle-pipeline/) · [Leçon suivante](../04-resources-and-abi/)
