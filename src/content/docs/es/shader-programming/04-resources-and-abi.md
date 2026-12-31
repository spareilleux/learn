---
title: "Texturas, samplers y ABI de descriptores"
description: "La aplicación enlaza datos en vez de copiar cada píxel al shader. El shader describe el acceso; Vulkan describe el objeto de memoria y el tipo de descriptor que ocupa la ranura."
sidebar:
  order: 4
---

La aplicación enlaza datos en vez de copiar cada píxel al shader. El shader describe el acceso; Vulkan describe el objeto de memoria y el tipo de descriptor que ocupa la ranura.

## La idea

Set y binding no son simples nombres. En Slang usa set 1 binding 0 SAMPLED_IMAGE (vista 2D), binding 1 SAMPLER, visibles al fragmento. GLSL aquí usa un COMBINED_IMAGE_SAMPLER en set 1 binding 0. El color puede ser equivalente aunque el ABI difiera. texture-separate.frag expresa descriptores Vulkan GLSL separados, pero su compilación GLSL autónoma está por verificar. El frontend GLSL de Slang rechazó su sintaxis de sampler separado; eso no prueba GLSL Vulkan inválido. Texture2DArray requiere una vista array y coordenada de capa.

## Ejemplo explicado

Combina el fragmento con uv.slang o uv.vert. En UV=(0.5,0.5), el muestreo depende de texels, sampler, mip y coordenadas. Una textura uniforme (0.2,0.4,0.8,1) debería devolver ese RGBA en convención lineal si su formato es lineal. La herramienta offline reflejó bindings Slang [(1,0),(1,1)], combinado GLSL [(1,0)] y el bit Arrayed de la variante array. No es validación SPIR-V completa.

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

## Verificación

Alcance: compilación offline y controles ABI estructurales, ninguna ejecución GPU nativa. Los comandos parten de code/shader-programming.

Los ejecutables están en PATH. El comando glslangValidator autónomo está por verificar. Usa el comprobador para reproducir la ruta frontend Slang/GLSL probada.

```sh
slangc examples/texture.slang -entry main -stage fragment -target spirv -I examples -o texture.spv
glslangValidator -V --target-env vulkan1.2 examples/texture.frag -o texture.frag.spv
slangc examples/array-texture.slang -entry main -stage fragment -target spirv -I examples -o array-texture.spv
python check.py --slangc slangc
```

## Ejercicios

**1.** El fragmento migrado usa ahora set 1 binding 1 por separado. ¿Basta el descriptor combinado anterior?

<details>
<summary>Solución</summary>

No. Crea tipos/layouts compatibles, escribe ambos descriptores y verifica pipeline layout y stage flags.

</details>

**2.** ¿Cómo seleccionar la capa 2 en vez de 1?

<details>
<summary>Solución</summary>

Cambia la tercera coordenada a 2. La vista debe exponer al menos tres capas; no cambies el número de descriptores para imitar capas.

</details>

## Recursos

- [Mapping data to shaders](https://docs.vulkan.org/guide/latest/mapping_data_to_shaders.html)
- [Descriptor sets](https://docs.vulkan.org/spec/latest/chapters/descriptorsets.html)
- [Slang reflection](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/09-reflection.html)

[Lección anterior](../03-spaces-and-transforms/) · [Lección siguiente](../05-light-and-materials/)
