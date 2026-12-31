---
title: "Iluminación, color y materiales físicos"
description: "La misma piedra cambia entre amanecer y mediodía. La geometría describe la superficie, el albedo la reflectancia difusa y la iluminación lo que llega a la cámara."
sidebar:
  order: 5
---


## Una forma, cuatro aspectos

<img src="../../../shader-lab/es/step-3.svg" alt="La misma esfera con color plano, normales, luz difusa y brillo." loading="lazy">

La malla no cambia: el color y la iluminación revelan el volumen y el brillo.

*Demostración ilustrativa CPU/navegador. No es una imagen Vulkan nativa, una medición NASA ni un benchmark.*

[Laboratorio interactivo (sin instalación)](../../../shader-lab/es/)

La misma piedra cambia entre amanecer y mediodía. La geometría describe la superficie, el albedo la reflectancia difusa y la iluminación lo que llega a la cámara.

## La idea

Un modelo difuso mínimo utiliza max(0,dot(N,L)) con N y L unitarios en el mismo espacio. El término ambiente es ilustrativo, no físicamente exacto. Un PBR completo controla energía difusa y especular microfaceta, rugosidad, metal y luz ambiental. El color base puede codificarse sRGB; decodifícalo a lineal antes de iluminar. Normales, rugosidad, metal y profundidad son datos, no sRGB. Los destinos HDR conservan rango; aplica exposición/tone mapping y transferencia de pantalla una sola vez. Las sombras requieren su propia profundidad/visibilidad.

## Ejemplo explicado

El Lambert de juguete usa albedo=(0.3,0.5,0.2), luz=(0,1,0). N=(0,1,0) da factor 1, color igual; N=(1,0,0) da .15 y (.045,.075,.03). N debe ser no nulo. Combínalo con normal.slang o normal.vert y un búfer con posiciones ya en clip space y normales válidas. No es PBR completo ni un resultado visual medido.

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

## Verificación

Alcance: compilación offline y controles ABI estructurales, ninguna ejecución GPU nativa. Los comandos parten de code/shader-programming.

Los ejecutables están en PATH. El comando glslangValidator autónomo está por verificar. Usa el comprobador para reproducir la ruta frontend Slang/GLSL probada.

```sh
slangc examples/lambert.slang -entry main -stage fragment -target spirv -I examples -o lambert.spv
glslangValidator -V --target-env vulkan1.2 examples/lambert.frag -o lambert.frag.spv
slangc examples/normal.slang -entry main -stage vertex -target spirv -I examples -o normal.spv
python check.py --slangc slangc
```

## Ejercicios

**1.** ¿Qué da el término difuso si N es opuesta a L?

<details>
<summary>Solución</summary>

dot=-1, limitado a cero; el ambiente ilustrativo aún aporta 15 %.

</details>

**2.** ¿Por qué es un error decodificar rugosidad como sRGB?

<details>
<summary>Solución</summary>

La rugosidad es un parámetro numérico. Una conversión no lineal cambia su valor y la forma del lóbulo. Usa formato de datos lineal.

</details>

## Recursos

- [Vulkan registry (formats and color spaces)](https://registry.khronos.org/vulkan/)
- [Vulkan pipeline](https://docs.vulkan.org/tutorial/latest/03_Drawing_a_triangle/02_Graphics_pipeline_basics/00_Introduction.html)

[Lección anterior](../04-resources-and-abi/) · [Lección siguiente](../06-procedural-terrain/)
