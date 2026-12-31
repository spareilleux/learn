---
title: "Shaders de calcul, buffers et synchronisation"
description: "Le calcul parallèle exige aussi mémoire et ordre hôte corrects."
sidebar:
  order: 8
---

Le calcul parallèle exige aussi mémoire et ordre hôte corrects.

<img src="../../../glsl-lab/fr/abi.svg" alt="Contrat mémoire" loading="lazy">

*Schéma illustratif ; pas de mesure GPU native ou physique.*

[Ouvrir le laboratoire interactif](../../../glsl-lab/fr/)

## Concept

gl_GlobalInvocationID.x indexe chaque élément parmi groupes. local_size_x=64 signifie64 invocations/groupe selon limites device. Groupes=(N+63)/64 division entière pour N borné ; dernier groupe conserve64 invocations, garde i<N avant buffers. Tableaux float std430 stride4. Hôte réserve au moins N floats chacun, descripteurs storage buffer. Pas atomique si indice à invocation unique et source/destination disjointes. Mémoire shared et barrier() synchronisent groupe seulement ; évite barrières divergentes.

Après écriture SSBO, draw/dispatch suivant exige dépendance adaptée, même commandes ordonnées. Même queue : synchronization2 COMPUTE_SHADER/SHADER_STORAGE_WRITE vers COMPUTE_SHADER/SHADER_STORAGE_READ pour lecture compute suivante. Readback CPU exige complétion, visibilité hôte et invalidate si mémoire non cohérente. Transfert familles de queues si applicable. Fence ne remplace pas toutes barrières ressources.

## Exemple résolu

N=130 :3 groupes=192 invocations,62 gardes. Référence CPU [0 ; -2 ; 3 ; 0,5]→[0 ; 4 ; 9 ; 0,25]. Commence4 valeurs, group count1 et60 gardes. Lis retour après barrière/fence. Count0 : les invocations retournent si un groupe lancé ; hôte peut ignorer dispatch. Push constant4 octets, COMPUTE.

### Exemple source `square.comp`

```glsl
#version 450
layout(local_size_x=64) in;
layout(std430,set=0,binding=0) readonly buffer Source { float values[]; } source;
layout(std430,set=0,binding=1) writeonly buffer Result { float values[]; } result;
layout(push_constant) uniform Count { uint n; } count;
void main(){
    uint i=gl_GlobalInvocationID.x;
    if(i>=count.n)return;
    result.values[i]=source.values[i]*source.values[i];
}
```

## Contrôles d’acceptation

Fige tailles/ranges, octets/descripteurs, limites, synchronisation/invalidate. Vérifie vecteur connu, limite négative et répétabilité. Compiler ne prouve pas sûreté mémoire.

## Exercices — prédis avant d’ouvrir le corrigé

**1. N=65, group64 : groupes et hors limites ?**

<details>
<summary>Voir le corrigé</summary>

2 groupes,128 invocations,63 gardes.

</details>

**2. barrier() synchronise tout dispatch ?**

<details>
<summary>Voir le corrigé</summary>

Non, portée locale groupe ; dépendances API inter-commandes ou autre algorithme.

</details>

## Sources primaires

- [Vulkan Guide: Shader memory layout](https://docs.vulkan.org/guide/latest/shader_memory_layout.html)
- [Vulkan Guide: Synchronization examples](https://docs.vulkan.org/guide/latest/synchronization_examples.html)
- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)

[Mission](../) · [Précédent](../07-shadow-maps-and-depth/) · [Suite](../09-diagnosis-and-performance/)
