---
title: "Migrer GLSL vers Slang en prouvant la parité"
description: "Conserve une référence GLSL lisible, puis porte un matériau ou une famille de shaders à la fois. Slang facilite types réutilisables, modules et réflexion, mais ne garantit pas automatiquement la même image."
sidebar:
  order: 9
---


## Comparer la même image

<img src="../../../shader-lab/fr/step-6.svg" alt="Deux images synthétiques équivalentes et une vue amplifiée des différences." loading="lazy">

A et B utilisent les mêmes entrées. Le gris signifie ici une différence nulle par construction ; aucune comparaison native n'a été mesurée.

*Démonstration illustrative CPU/navigateur. Ni image Vulkan native, ni mesure NASA, ni benchmark.*

[Laboratoire interactif (sans installation)](../../../shader-lab/fr/)

Conserve une référence GLSL lisible, puis porte un matériau ou une famille de shaders à la fois. Slang facilite types réutilisables, modules et réflexion, mais ne garantit pas automatiquement la même image.

## L’idée

Strata emploie GLSL mix/clamp et Slang lerp/saturate. Slang peut déplacer la logique partagée dans un module : palette.slang exporte une fonction, module-example.slang l’importe. Compile chaque point d’entrée pour la même cible voulue. Réfléchis descripteurs, dimensions de ressources, entrées/sorties, offsets, strides, matrices et plages push ; exécute spirv-val avec le bon environnement et les fonctions requises. Un validateur vert ne prouve ni layout hôte ni parité visuelle. Ne fais pas de l’égalité des tailles ou des octets SPIR-V une exigence entre compilateurs différents.

## Exemple expliqué

À t=.25 la palette procédurale donne (0.2925,0.2125,0.135). Les deux sources et le module ont compilé hors ligne ici (728/724/728 octets). Un essai reproductible A/B/A prend la référence inchangée, la nouvelle voie puis la référence restaurée ; épingle assets, exécutable, flags, viewport, caméra, lumière, temps, graines et matériel. Capture de véritables images fraîches, compare ROI et p95 GPU ; distingue rendu, qualité visuelle, compilation et simulation. La migration expérimentale d’une scène de terrain motive cette méthode : compilation et parité source-matériau ne valent pas qualité d’image ni débit GPU.

### `strata.slang`

```hlsl
struct FragmentIn {
    [[vk::location(0)]] float2 uv : TEXCOORD0;
};
[shader("fragment")]
float4 main(FragmentIn input) : SV_Target0 {
    float p = saturate(input.uv.x);
    float3 color = lerp(float3(0.18,0.12,0.08),float3(0.63,0.49,0.30),p);
    return float4(color,1);
}
```

### `strata.frag`

```glsl
#version 450
layout(location=0) in vec2 uv;
layout(location=0) out vec4 color;
void main() {
    float p=clamp(uv.x,0.0,1.0);
    color=vec4(mix(vec3(0.18,0.12,0.08),vec3(0.63,0.49,0.30),p),1);
}
```

### `palette.slang`

```hlsl
public float3 palette(float t) {
    return lerp(float3(0.18,0.12,0.08),float3(0.63,0.49,0.30),saturate(t));
}
```

### `module-example.slang`

```hlsl
import palette;
struct FragmentIn {
    [[vk::location(0)]] float2 uv : TEXCOORD0;
};
[shader("fragment")]
float4 main(FragmentIn input) : SV_Target0 {
    return float4(palette(input.uv.x),1);
}
```

## Vérification

Portée : compilation hors ligne et contrôles ABI structurels, aucune exécution GPU native. Les commandes ci-dessous partent du dossier code/shader-programming.

Les exécutables sont sur PATH. La commande glslangValidator autonome est à vérifier localement. Utilise le contrôleur pour reproduire notre voie frontale Slang/GLSL testée.

```sh
slangc examples/strata.slang -entry main -stage fragment -target spirv -I examples -o strata.spv
glslangValidator -V --target-env vulkan1.2 examples/strata.frag -o strata.frag.spv
slangc examples/module-example.slang -entry main -stage fragment -target spirv -I examples -o module-example.spv
python check.py --slangc slangc
```

## Exercices

**1.** Le nouveau pipeline compile, mais l’image est sombre. Quels sont les trois premiers contrôles ?

<details>
<summary>Solution</summary>

Vérifie descripteurs liés et identité du module effectif ; contrôle linéaire/sRGB et HDR/exposition ; compare les entrées caméra/lumière/matériau et les intermédiaires numériques. Inspecte ensuite capture native et erreurs de validation.

</details>

**2.** A p95 14,8 ms, B 16,4 ms, A restauré 14,9 ms. Avec une limite d’ajout de 0,5 ms, B passe-t-il ?

<details>
<summary>Solution</summary>

Non. En prenant la pire référence 14,9, B ajoute 1,5 ms ; il dépasse le budget incrémental même sous 16,67 ms. Ce sont des nombres d’exercice, pas des mesures.

</details>

## Ressources

- [Slang compiling](https://docs.shader-slang.org/en/latest/external/slang/docs/user-guide/08-compiling.html)
- [Slang reflection](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/09-reflection.html)
- [SPIR-V Tools](https://github.com/KhronosGroup/SPIRV-Tools)
- [GPU timestamp queries](https://docs.vulkan.org/samples/latest/samples/api/timestamp_queries/README.html)

[Leçon précédente](../08-vulkan-integration/) · [Leçon suivante](../10-terrain-capstone/)
