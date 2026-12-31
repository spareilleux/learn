---
title: "Materiales procedurales, LOD y antialiasing"
description: "Un terreno puede parecer rico sin gigabytes de texturas. El detalle material y el relieve geométrico son distintos: una franja de color no se convierte en obstáculo ni roca medida."
sidebar:
  order: 6
---


## Geometría y material son distintos

<img src="../../../shader-lab/es/step-4.svg" alt="Contorno y vértices idénticos con color plano o granos procedurales; cambia solo el color." loading="lazy">

Un detalle de color no se convierte en relieve físico, obstáculo ni medición de terreno.

*Demostración ilustrativa CPU/navegador. No es una imagen Vulkan nativa, una medición NASA ni un benchmark.*

[Laboratorio interactivo (sin instalación)](../../../shader-lab/es/)

Un terreno puede parecer rico sin gigabytes de texturas. El detalle material y el relieve geométrico son distintos: una franja de color no se convierte en obstáculo ni roca medida.

## La idea

El shader usa una sinusoide deformada por otra. Es deliberadamente ilustrativo. Smoothstep con ancho basado en derivadas suaviza el umbral. La derivada fragment fwidth estima variación entre invocaciones vecinas; se usa en fragmento con ejecución apropiada, no en compute arbitrario. No es filtro completo: varios períodos por píxel pueden parpadear. Limita frecuencia por huella proyectada, atenúa octavas no resueltas y usa mipmaps en texturas.

## Ejemplo explicado

Cuando band=0.5, smoothstep devuelve 0.5 si width es positiva: centro de ambos colores (0.30,0.23,0.155). A proyección fija debe ser determinista. Los ejemplos array y vertex UV permiten comparar capas de imagen y patrón procedural. Un telescopio puede ampliar detalle lejano: solo distancia de cámara no basta para LOD. Compara el mismo detalle con igual tamaño en píxeles por zoom y acercamiento.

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

## Verificación

Alcance: compilación offline y controles ABI estructurales, ninguna ejecución GPU nativa. Los comandos parten de code/shader-programming.

Los ejecutables están en PATH. El comando glslangValidator autónomo está por verificar. Usa el comprobador para reproducir la ruta frontend Slang/GLSL probada.

```sh
slangc examples/terrain.slang -entry main -stage fragment -target spirv -I examples -o terrain.spv
glslangValidator -V --target-env vulkan1.2 examples/terrain.frag -o terrain.frag.spv
slangc examples/uv.slang -entry main -stage vertex -target spirv -I examples -o uv.spv
python check.py --slangc slangc
```

## Ejercicios

**1.** Duplica la frecuencia de bandas. ¿Qué puede pasar al alejar zoom?

<details>
<summary>Solución</summary>

Más períodos por píxel causan aliasing y parpadeo. Atenúa o promedia frecuencias altas más allá de la escala proyectada resoluble; fwidth solo no garantiza todo el filtrado.

</details>

**2.** ¿Un relieve procedural puede reemplazar un MDE medido para contacto de robot?

<details>
<summary>Solución</summary>

No. Un shader de color/normal modifica apariencia, no colisión. Separa terreno medido, detalles sintéticos y geometría de colisión autorizada.

</details>

## Recursos

- [Slang conventional features](https://shader-slang.org/slang/user-guide/conventional-features.html)
- [GLSL specification registry](https://registry.khronos.org/OpenGL/index_gl.php)

[Lección anterior](../05-light-and-materials/) · [Lección siguiente](../07-compute-and-synchronization/)
