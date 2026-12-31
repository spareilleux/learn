---
title: "Lumière, couleurs et matériaux physiques"
description: "La même pierre change entre l’aube et midi. La géométrie décrit la surface, l’albédo la réflectance diffuse et l’éclairage ce qui atteint la caméra."
sidebar:
  order: 5
---


## Une forme, quatre aspects

<img src="../../../shader-lab/fr/step-3.svg" alt="La même sphère en aplat, couleurs de normales, lumière diffuse puis brillance." loading="lazy">

Le maillage ne change pas : seules couleur et lumière révèlent le volume et la brillance.

*Démonstration illustrative CPU/navigateur. Ni image Vulkan native, ni mesure NASA, ni benchmark.*

[Laboratoire interactif (sans installation)](../../../shader-lab/fr/)

La même pierre change entre l’aube et midi. La géométrie décrit la surface, l’albédo la réflectance diffuse et l’éclairage ce qui atteint la caméra.

## L’idée

Un modèle diffus minimal utilise max(0,dot(N,L)) pour N et L unitaires dans le même repère. Le terme ambiant de cette leçon est illustratif, non physiquement exact. Un PBR complet gère énergie diffuse et spéculaire microfacette, rugosité, métal et lumière d’environnement. La couleur de base peut être codée sRGB ; décode-la en linéaire avant éclairage. Normales, rugosité, métal et profondeur sont des données, pas du sRGB. Les cibles HDR conservent la plage lumineuse ; applique exposition/tone mapping et transfert écran une seule fois. Les ombres exigent leur propre profondeur/visibilité.

## Exemple expliqué

Le Lambert jouet utilise albédo=(0.3,0.5,0.2), lumière=(0,1,0). N=(0,1,0) donne facteur 1, couleur inchangée ; N=(1,0,0) donne .15 et (.045,.075,.03). N doit être non nul. Associe-le à normal.slang ou normal.vert et à un buffer de sommets dont les positions sont déjà en espace clip et les normales valides. Ce n’est ni un PBR complet ni un résultat visuellement mesuré.

### `lambert.slang`

```hlsl
struct Surface {
    [[vk::location(0)]] float3 normal : NORMAL;
};
float3 shade(float3 n,float3 l,float3 albedo) {
    float diffuse = max(0.0,dot(normalize(n),normalize(l)));
    return albedo * (0.15 + 0.85*diffuse);
}
[shader("fragment")]
float4 main(Surface input) : SV_Target0 {
    return float4(shade(input.normal,float3(0,1,0),float3(0.3,0.5,0.2)),1);
}
```

### `lambert.frag`

```glsl
#version 450
layout(location=0) in vec3 normal;
layout(location=0) out vec4 color;
void main() {
    float diffuse=max(0.0,dot(normalize(normal),vec3(0,1,0)));
    color=vec4(vec3(0.3,0.5,0.2)*(0.15 + 0.85*diffuse),1);
}
```

### `normal.slang`

```hlsl
struct VertexIn {
    [[vk::location(0)]] float3 position : POSITION;
    [[vk::location(1)]] float3 normal : NORMAL;
};
struct VertexOut {
    float4 position : SV_Position;
    [[vk::location(0)]] float3 normal : NORMAL;
};
[shader("vertex")]
VertexOut main(VertexIn input) {
    VertexOut output;
    output.position=float4(input.position,1);
    output.normal=input.normal;
    return output;
}
```

## Vérification

Portée : compilation hors ligne et contrôles ABI structurels, aucune exécution GPU native. Les commandes ci-dessous partent du dossier code/shader-programming.

Les exécutables sont sur PATH. La commande glslangValidator autonome est à vérifier localement. Utilise le contrôleur pour reproduire notre voie frontale Slang/GLSL testée.

```sh
slangc examples/lambert.slang -entry main -stage fragment -target spirv -I examples -o lambert.spv
glslangValidator -V --target-env vulkan1.2 examples/lambert.frag -o lambert.frag.spv
slangc examples/normal.slang -entry main -stage vertex -target spirv -I examples -o normal.spv
python check.py --slangc slangc
```

## Exercices

**1.** Que donne le terme diffus si N est opposée à L ?

<details>
<summary>Solution</summary>

dot=-1, ramené à zéro ; l’ambiance illustrative apporte encore 15 %.

</details>

**2.** Pourquoi décoder une texture de rugosité en sRGB est-il une erreur ?

<details>
<summary>Solution</summary>

La rugosité est une valeur de matériau. Une conversion non linéaire change sa valeur et donc la forme du lobe. Utilise un format de données linéaire.

</details>

## Ressources

- [Vulkan registry (formats and color spaces)](https://registry.khronos.org/vulkan/)
- [Vulkan pipeline](https://docs.vulkan.org/tutorial/latest/03_Drawing_a_triangle/02_Graphics_pipeline_basics/00_Introduction.html)

[Leçon précédente](../04-resources-and-abi/) · [Leçon suivante](../06-procedural-terrain/)
