---
title: "Compute shaders et synchronisation"
description: "Les compute shaders transforment des données sans passer par le rasterizer graphique. Un workgroup regroupe des invocations, chacune ayant son identifiant de dispatch."
sidebar:
  order: 7
---

Les compute shaders transforment des données sans passer par le rasterizer graphique. Un workgroup regroupe des invocations, chacune ayant son identifiant de dispatch.

## L’idée

L’exemple a 64 invocations par groupe. L’hôte alloue count floats dans chaque buffer, configure les descripteurs, lie le pipeline compute et lance ceil(count/64) groupes. Le dernier groupe peut déborder ; la garde évite d’accéder hors limites. Avant une lecture de destination par un shader ou l’hôte, rends les écritures disponibles et visibles avec la dépendance appropriée. Une fence prouve l’exécution/vie d’une soumission ; elle ne décrit pas à elle seule tous les risques mémoire shader.

## Exemple expliqué

Pour [1,-2,3.5] et count=3, le calcul CPU prédit [2,-4,7]. Lance un groupe de 64 ; 61 invocations sortent sans accès. Pour count=130, trois groupes (192) ; 62 sortent. Les deux langages ont compilé et SPIR-V indique LocalSize (64,1,1) ; aucun dispatch GPU n’a été exécuté. Pour un test GPU vers CPU, utilise une voie readback visible hôte et respecte la cohérence mémoire.

### `double.slang`

```hlsl
struct Params { uint count; };
[[vk::binding(0,0)]] ConstantBuffer<Params> params;
[[vk::binding(1,0)]] StructuredBuffer<float> source;
[[vk::binding(2,0)]] RWStructuredBuffer<float> destination;
[shader("compute")]
[numthreads(64,1,1)]
void main(uint3 id : SV_DispatchThreadID) {
    if(id.x < params.count)
        destination[id.x] = source[id.x] * 2.0;
}
```

### `double.comp`

```glsl
#version 450
layout(local_size_x=64) in;
layout(set=0,binding=0,std140) uniform Params { uint count; } params;
layout(set=0,binding=1,std430) readonly buffer Source {float values[];} source;
layout(set=0,binding=2,std430) writeonly buffer Destination {float values[];} destination;
void main() {
    uint id=gl_GlobalInvocationID.x;
    if(id<params.count) destination.values[id]=source.values[id]*2.0;
}
```

## Vérification

Portée : compilation hors ligne et contrôles ABI structurels, aucune exécution GPU native. Les commandes ci-dessous partent du dossier code/shader-programming.

Les exécutables sont sur PATH. La commande glslangValidator autonome est à vérifier localement. Utilise le contrôleur pour reproduire notre voie frontale Slang/GLSL testée.

```sh
slangc examples/double.slang -entry main -stage compute -target spirv -I examples -o double.spv
glslangValidator -V --target-env vulkan1.2 examples/double.comp -o double.comp.spv
python check.py --slangc slangc
```

## Exercices

**1.** Pour count=128, combien de groupes et d’invocations excédentaires ?

<details>
<summary>Solution</summary>

2 groupes, 128 invocations, aucune excédentaire. Garde la condition car count peut changer.

</details>

**2.** Un fragment lit destination après compute. L’ordre de soumission suffit-il ?

<details>
<summary>Solution</summary>

Non. Sur la même queue, une dépendance synchronization2 COMPUTE_SHADER/SHADER_STORAGE_WRITE vers FRAGMENT_SHADER/SHADER_STORAGE_READ (et la plage correcte) exprime exécution et visibilité. Des queues distinctes nécessitent leurs sémaphores et règles de propriété.

</details>

## Ressources

- [Vulkan synchronization examples](https://docs.vulkan.org/guide/latest/synchronization_examples.html)
- [Vulkan shader guide](https://docs.vulkan.org/guide/latest/what_is_spirv.html)

[Leçon précédente](../06-procedural-terrain/) · [Leçon suivante](../08-vulkan-integration/)
