---
title: "Ton premier shader"
description: "Compiler un shader de fragments sans carte graphique."
sidebar:
  order: 1
---

Un shader est un petit programme exécuté de nombreuses fois par le GPU. Commence par un fragment qui renvoie une couleur constante. C’est l’application hôte, et non le compilateur, qui décide où et quand il s’exécute.

## L’idée

Les trois rôles sont distincts : GLSL et Slang sont des langages source, SPIR-V est un binaire intermédiaire et Vulkan est l’API hôte. Une compilation réussie signifie que le compilateur a émis un module ; elle ne prouve ni la compatibilité du pipeline ni l’affichage d’un pixel. Installe les outils selon leur documentation officielle sous Windows, Linux/WSL ou macOS ; les contrôles hors ligne n’exigent pas de pilote graphique. Sur macOS, un rendu Vulkan natif utilise généralement une implémentation de portabilité comme MoltenVK.

## Exemple expliqué

Le résultat RGBA (0.2, 0.4, 0.8, 1.0) est bleu dominant et opaque. Il suit la convention colorimétrique de la cible ; l’image visible dépend de la conversion et de la présentation. Depuis le dossier de code du cours, essaie les commandes ci-dessous. Ici le module Slang compilé faisait 372 octets et le GLSL via le frontal GLSL de Slang 376 octets ; ces tailles ne sont pas un contrat entre versions.

### `solid.slang`

```hlsl
[shader("fragment")]
float4 main() : SV_Target0
{
    return float4(0.2, 0.4, 0.8, 1.0);
}
```

### `solid.frag`

```glsl
#version 450
layout(location = 0) out vec4 color;
void main()
{
    color = vec4(0.2, 0.4, 0.8, 1.0);
}
```

## Vérification

Portée : compilation hors ligne et contrôles ABI structurels, aucune exécution GPU native. Les commandes ci-dessous partent du dossier code/shader-programming.

Les exécutables sont sur PATH. La commande glslangValidator autonome est à vérifier localement. Utilise le contrôleur pour reproduire notre voie frontale Slang/GLSL testée.

```sh
slangc examples/solid.slang -entry main -stage fragment -target spirv -I examples -o solid.spv
glslangValidator -V --target-env vulkan1.2 examples/solid.frag -o solid.frag.spv
slangc examples/solid.frag -lang glsl -entry main -stage fragment -target spirv -o solid-glsl.spv
python check.py --slangc slangc
```

## Exercices

**1.** Change la couleur en rouge opaque. Que faut-il changer côté hôte ?

<details>
<summary>Solution</summary>

Renvoie float4(1,0,0,1), ou vec4 en GLSL. Recompile et crée un pipeline avec le module de remplacement ; les bindings restent identiques.

</details>

**2.** Compile reject-undefined.slang. Pourquoi échoue-t-il ?

<details>
<summary>Solution</summary>

noSuchValue n’a jamais été déclaré. L’erreur locale commence par « error[E30015]: undefined identifier ». Déclare une valeur ou renvoie un littéral ; n’utilise jamais le module refusé.

</details>

## Ressources

- [Slang getting started](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/01-get-started.html)
- [Vulkan SPIR-V guide](https://docs.vulkan.org/guide/latest/what_is_spirv.html)
- [glslang](https://github.com/KhronosGroup/glslang)
- [SPIR-V Tools](https://github.com/KhronosGroup/SPIRV-Tools)

[Leçon précédente](../) · [Leçon suivante](../02-triangle-pipeline/)
