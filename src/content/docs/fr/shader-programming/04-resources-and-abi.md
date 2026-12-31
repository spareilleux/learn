---
title: "Textures, samplers et ABI des descripteurs"
description: "L’application lie les données plutôt que de recopier chaque pixel dans le shader. Le shader décrit l’accès ; Vulkan décrit l’objet mémoire et le type de descripteur qui occupent le slot."
sidebar:
  order: 4
---

L’application lie les données plutôt que de recopier chaque pixel dans le shader. Le shader décrit l’accès ; Vulkan décrit l’objet mémoire et le type de descripteur qui occupent le slot.

## L’idée

Set et binding ne sont pas de simples noms. Pour l’exemple Slang, utilise set 1 binding 0 SAMPLED_IMAGE (vue 2D), binding 1 SAMPLER, visibles au fragment. L’exemple GLSL ci-dessous utilise un COMBINED_IMAGE_SAMPLER au set 1 binding 0. Les couleurs peuvent être équivalentes alors que l’ABI diffère. Le fichier texture-separate.frag exprime des descripteurs GLSL Vulkan séparés, mais sa compilation GLSL autonome est à vérifier. Notre frontal GLSL Slang a refusé l’écriture du sampler séparé ; cela ne prouve pas que le GLSL Vulkan soit invalide. Texture2DArray exige une vue tableau et une coordonnée de couche.

## Exemple expliqué

Associe le fragment à uv.slang ou uv.vert. À UV=(0.5,0.5), l’échantillonnage dépend des texels, du sampler, du mip et des coordonnées. Une texture uniforme (0.2,0.4,0.8,1) devrait renvoyer ce RGBA dans une convention linéaire si son format est linéaire. L’outil hors ligne a reflété les bindings Slang [(1,0),(1,1)], GLSL combiné [(1,0)] et le bit Arrayed du variant tableau. Ce contrôle limité n’est pas une validation SPIR-V complète.

### `texture.slang`

```hlsl
[[vk::binding(0,1)]] Texture2D<float4> albedo;
[[vk::binding(1,1)]] SamplerState linearSampler;
struct FragmentIn {
    [[vk::location(0)]] float2 uv : TEXCOORD0;
};
[shader("fragment")]
float4 main(FragmentIn input) : SV_Target0 {
    return albedo.Sample(linearSampler,input.uv);
}
```

### `texture.frag`

```glsl
#version 450
layout(set=1,binding=0) uniform sampler2D albedo;
layout(location=0) in vec2 uv;
layout(location=0) out vec4 color;
void main() { color = texture(albedo,uv); }
```

### `array-texture.slang`

```hlsl
[[vk::binding(0,1)]] Texture2DArray<float4> tileLayers;
[[vk::binding(1,1)]] SamplerState linearSampler;
struct FragmentIn {
    [[vk::location(0)]] float2 uv : TEXCOORD0;
};
[shader("fragment")]
float4 main(FragmentIn input) : SV_Target0 {
    return tileLayers.Sample(linearSampler,float3(input.uv,1));
}
```

## Vérification

Portée : compilation hors ligne et contrôles ABI structurels, aucune exécution GPU native. Les commandes ci-dessous partent du dossier code/shader-programming.

Les exécutables sont sur PATH. La commande glslangValidator autonome est à vérifier localement. Utilise le contrôleur pour reproduire notre voie frontale Slang/GLSL testée.

```sh
slangc examples/texture.slang -entry main -stage fragment -target spirv -I examples -o texture.spv
glslangValidator -V --target-env vulkan1.2 examples/texture.frag -o texture.frag.spv
slangc examples/array-texture.slang -entry main -stage fragment -target spirv -I examples -o array-texture.spv
python check.py --slangc slangc
```

## Exercices

**1.** Le fragment migré utilise maintenant set 1 binding 1 séparément. L’ancien descripteur combiné suffit-il ?

<details>
<summary>Solution</summary>

Non. Crée les types/layouts correspondants, écris les deux descripteurs et vérifie le pipeline layout et les stage flags.

</details>

**2.** Comment sélectionner la couche 2 plutôt que 1 ?

<details>
<summary>Solution</summary>

Change la troisième coordonnée en 2. La vue doit exposer au moins trois couches ; ne change pas le nombre de descripteurs pour imiter les couches.

</details>

## Ressources

- [Mapping data to shaders](https://docs.vulkan.org/guide/latest/mapping_data_to_shaders.html)
- [Descriptor sets](https://docs.vulkan.org/spec/latest/chapters/descriptorsets.html)
- [Slang reflection](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/09-reflection.html)

[Leçon précédente](../03-spaces-and-transforms/) · [Leçon suivante](../05-light-and-materials/)
