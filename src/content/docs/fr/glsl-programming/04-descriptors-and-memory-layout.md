---
title: "Descripteurs, std140/std430 et ABI SPIR-V"
description: "Un shader compilé peut lire les mauvais octets. Le layout est un contrat d’API."
sidebar:
  order: 4
---

Un shader compilé peut lire les mauvais octets. Le layout est un contrat d’API.

<img src="../../../glsl-lab/fr/abi.svg" alt="Contrat mémoire" loading="lazy">

*Schéma illustratif ; pas de mesure GPU native ou physique.*

[Ouvrir le laboratoire interactif](../../../glsl-lab/fr/)

## Concept

Dans Vulkan, set et binding identifient les descripteurs d’un layout de pipeline ; type, nombre, visibilité et dimensions doivent concorder. sampler2D combiné n’est ni image de stockage ni image échantillonnée séparée. UBO généralement std140 ; SSBO et push constants std430 ; UBO std430 exige uniformBufferStandardLayout approprié. Les tableaux scalaires std140 avancent par 16 octets, std430 par 4. L’alignement de base vec3 est 16 dans les deux ; ne devine pas padding/taille. Une mat4 a quatre colonnes vec4 de stride16 en column-major par défaut.

Slang et GLSL compilent en SPIR-V, mais des noms égaux ne garantissent ni layout, convention matricielle, set/binding, type d’image, point d’entrée ni push range. Inspecte DescriptorSet, Binding, Offset, ArrayStride, MatrixStride, RowMajor/ColMajor réels et écritures de descripteurs hôte.

## Exemple résolu

Params : transform offset0, tint64, exposure80, weights96 stride16 (éléments96,112,128). Alloue 144 octets : padding84–95 et créneaux16 octets pour float. Sérialise les floats compatibles avec la représentation cible. Identité, tint=(1,2,3,1), exposure=2 et weights[2]=0,5 : résultat (1,0,0,1). Les poids inutilisés ne modifient pas le layout déclaré. SSBO résultat : vec4 à 0 ; dispatch un groupe d’une invocation.

### Exemple source `abi.comp`

```glsl
#version 450
layout(local_size_x=1) in;
layout(std140,set=0,binding=0) uniform Params {
    mat4 transform;       // offset 0, 64 bytes
    vec4 tint;            // offset 64
    float exposure;       // offset 80
    float weights[3];     // offset 96, stride 16
} p;
layout(std430,set=0,binding=1) writeonly buffer Result { vec4 value; } r;
void main(){
    r.value=(p.transform*vec4(1,0,0,1))*p.tint*p.exposure*p.weights[2];
}
```

## Contrôles d’acceptation

Compile, inspecte offsets de spirv-dis, valide spirv-val cible. Compare octets hôte, type/nombre descripteur, set/binding et fonctionnalités. Sabote un binding ou offset ; la barrière indépendante doit refuser avant dispatch.

## Exercices — prédis avant d’ouvrir le corrigé

**1. Offsets de weights[1] et weights[2] std140 ?**

<details>
<summary>Voir le corrigé</summary>

112 et 128, stride16 depuis96.

</details>

**2. Un buffer Slang avec mêmes noms prouve-t-il l’ABI ?**

<details>
<summary>Voir le corrigé</summary>

Non : compare décorations binaires, matrice, descripteurs/push ranges et octets hôte.

</details>

## Sources primaires

- [Vulkan Guide: Shader memory layout](https://docs.vulkan.org/guide/latest/shader_memory_layout.html)
- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Slang SPIR-V target specifics](https://docs.shader-slang.org/en/latest/external/slang/docs/user-guide/a2-01-spirv-target-specific.html)

[Mission](../) · [Précédent](../03-spaces-matrices-and-depth/) · [Suite](../05-textures-derivatives-and-lod/)
