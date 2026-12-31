---
title: "Matériaux procéduraux, LOD et anticrénelage"
description: "Un terrain peut paraître riche sans gigaoctets de textures. Détail matériel et relief géométrique sont distincts : une bande de couleur ne devient ni obstacle ni roche mesurée."
sidebar:
  order: 6
---


## Géométrie et matériau sont distincts

<img src="../../../shader-lab/fr/step-4.svg" alt="Contour et sommets identiques avec couleur uniforme ou grains procéduraux ; seuls les pixels changent." loading="lazy">

Un détail de couleur ne devient pas une bosse physique, un obstacle ou une mesure du terrain.

*Démonstration illustrative CPU/navigateur. Ni image Vulkan native, ni mesure NASA, ni benchmark.*

[Laboratoire interactif (sans installation)](../../../shader-lab/fr/)

Un terrain peut paraître riche sans gigaoctets de textures. Détail matériel et relief géométrique sont distincts : une bande de couleur ne devient ni obstacle ni roche mesurée.

## L’idée

Le shader ci-dessous utilise une sinusoïde déformée par une autre. C’est délibérément illustratif. Smoothstep avec une largeur issue des dérivées adoucit le seuil. La dérivée fragment fwidth estime la variation entre invocations proches ; elle s’utilise en fragment avec une exécution appropriée, pas dans un compute arbitraire. Ce n’est pas un filtre complet : plusieurs périodes par pixel peuvent scintiller. Limite la fréquence par l’empreinte projetée, atténue les octaves non résolues et utilise des mipmaps sur les textures.

## Exemple expliqué

Lorsque band=0.5, smoothstep renvoie 0.5 si width est positive : milieu des deux couleurs (0.30,0.23,0.155). À projection fixe, le calcul doit être déterministe. Les exemples tableau et vertex UV permettront de comparer images en couches et motif procédural. Un télescope peut agrandir un détail lointain : la distance caméra seule est un critère LOD insuffisant. Compare le même détail à taille pixel égale par zoom et par rapprochement.

### `terrain.slang`

```hlsl
struct FragmentIn {
    [[vk::location(0)]] float2 uv : TEXCOORD0;
};
float3 stone(float2 uv) {
    float band=0.5+0.5*sin(uv.y*24.0+sin(uv.x*5.0));
    float width=max(fwidth(band),0.001);
    float detail=smoothstep(0.5-width,0.5+width,band);
    return lerp(float3(0.16,0.12,0.09),float3(0.44,0.34,0.22),detail);
}
[shader("fragment")]
float4 main(FragmentIn input) : SV_Target0 {
    return float4(stone(input.uv),1);
}
```

### `terrain.frag`

```glsl
#version 450
layout(location=0) in vec2 uv;
layout(location=0) out vec4 color;
void main() {
    float band=0.5+0.5*sin(uv.y*24.0+sin(uv.x*5.0));
    float width=max(fwidth(band),0.001);
    float detail=smoothstep(0.5-width,0.5+width,band);
    color=vec4(mix(vec3(0.16,0.12,0.09),vec3(0.44,0.34,0.22),detail),1);
}
```

### `uv.slang`

```hlsl
struct VertexOut {
    float4 position : SV_Position;
    [[vk::location(0)]] float2 uv : TEXCOORD0;
};
[shader("vertex")]
VertexOut main(uint id : SV_VertexID) {
    const float2 positions[3]={float2(-1,-1),float2(3,-1),float2(-1,3)};
    VertexOut output;
    output.position=float4(positions[id],0.5,1);
    output.uv=positions[id]*0.5+0.5;
    return output;
}
```

## Vérification

Portée : compilation hors ligne et contrôles ABI structurels, aucune exécution GPU native. Les commandes ci-dessous partent du dossier code/shader-programming.

Les exécutables sont sur PATH. La commande glslangValidator autonome est à vérifier localement. Utilise le contrôleur pour reproduire notre voie frontale Slang/GLSL testée.

```sh
slangc examples/terrain.slang -entry main -stage fragment -target spirv -I examples -o terrain.spv
glslangValidator -V --target-env vulkan1.2 examples/terrain.frag -o terrain.frag.spv
slangc examples/uv.slang -entry main -stage vertex -target spirv -I examples -o uv.spv
python check.py --slangc slangc
```

## Exercices

**1.** Double la fréquence des bandes. Que peut-il se passer en dézoomant ?

<details>
<summary>Solution</summary>

Davantage de périodes par pixel causent aliasing et scintillement. Atténue ou moyenne les hautes fréquences au-delà de l’échelle projetée résoluble ; fwidth seul ne garantit pas tout le filtrage.

</details>

**2.** Une bosse procédurale peut-elle remplacer un MNT mesuré pour le contact robot ?

<details>
<summary>Solution</summary>

Non. Un shader couleur/normale modifie l’apparence, pas la collision. Garde séparés terrain mesuré, détails synthétiques et géométrie de collision autorisée.

</details>

## Ressources

- [Slang conventional features](https://shader-slang.org/slang/user-guide/conventional-features.html)
- [GLSL specification registry](https://registry.khronos.org/OpenGL/index_gl.php)

[Leçon précédente](../05-light-and-materials/) · [Leçon suivante](../07-compute-and-synchronization/)
