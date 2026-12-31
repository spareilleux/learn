---
title: "VÃ©rtices, fragmentos e interpolaciÃ³n"
description: "Imagina un triÃ¡ngulo: tres invocaciones vertex producen posiciones y colores; el rasterizador crea fragmentos; cada invocaciÃ³n fragment lee valores interpolados."
sidebar:
  order: 2
---


## De tres vértices a fragmentos

<img src="../../../shader-lab/es/step-1.svg" alt="Tres puntos de colores forman un triángulo; una cuadrícula muestra los fragmentos y los colores interpolados." loading="lazy">

Las posiciones y colores de los vértices son entradas. Dentro, los colores se mezclan; fuera no hay fragmentos.

*Demostración ilustrativa CPU/navegador. No es una imagen Vulkan nativa, una medición NASA ni un benchmark.*

[Laboratorio interactivo (sin instalación)](../../../shader-lab/es/)

Imagina un triÃ¡ngulo: tres invocaciones vertex producen posiciones y colores; el rasterizador crea fragmentos; cada invocaciÃ³n fragment lee valores interpolados.

## La idea

La posiciÃ³n del vÃ©rtice estÃ¡ en clip space homogÃ©neo. La ubicaciÃ³n 0 de salida y la de entrada del fragmento deben coincidir en tipo e interpolaciÃ³n. Vulkan configura tambiÃ©n culling, viewport, scissor y profundidad. Usa vkCmdDraw con 3 vÃ©rtices, 1 instancia, firstVertex 0 y firstInstance 0. Los arrays usan VertexID; con mÃ¡s de tres vÃ©rtices se accede fuera de lÃ­mites.

Para este ejercicio inicial, usa tipos exactamente iguales; la especificación Vulkan describe compatibilidades avanzadas dependientes de las funciones activadas.

## Ejemplo explicado

En el baricentro los tres pesos son 1/3. Todos los W de clip valen 1: la interpolaciÃ³n en perspectiva da aquÃ­ (1/3,1/3,1/3). En un vÃ©rtice, el color coincide con el asignado. Es una expectativa matemÃ¡tica CPU, no una captura. Compila vertexMain y fragmentMain por separado; los equivalentes GLSL son triangle.vert y triangle.frag.

### `triangle.slang`

```hlsl
struct VertexOut {
    float4 position : SV_Position;
    [[vk::location(0)]] float3 tint : COLOR0;
};
[shader("vertex")]
VertexOut vertexMain(uint id : SV_VertexID) {
    const float2 positions[3] = {float2(-0.6,-0.5),float2(0.6,-0.5),float2(0,0.6)};
    const float3 colors[3] = {float3(1,0,0),float3(0,1,0),float3(0,0,1)};
    VertexOut output;
    output.position = float4(positions[id],0.5,1);
    output.tint = colors[id];
    return output;
}
[shader("fragment")]
float4 fragmentMain(VertexOut input) : SV_Target0 {
    return float4(input.tint,1);
}
```

### `triangle.vert`

```glsl
#version 450
layout(location = 0) out vec3 tint;
const vec2 positions[3] = vec2[](vec2(-0.6,-0.5),vec2(0.6,-0.5),vec2(0,0.6));
const vec3 colors[3] = vec3[](vec3(1,0,0),vec3(0,1,0),vec3(0,0,1));
void main() {
    gl_Position = vec4(positions[gl_VertexIndex],0.5,1);
    tint = colors[gl_VertexIndex];
}
```

### `triangle.frag`

```glsl
#version 450
layout(location=0) in vec3 tint;
layout(location=0) out vec4 color;
void main() { color = vec4(tint,1); }
```

## VerificaciÃ³n

Alcance: compilaciÃ³n offline y controles ABI estructurales, ninguna ejecuciÃ³n GPU nativa. Los comandos parten de code/shader-programming.

Los ejecutables estÃ¡n en PATH. El comando glslangValidator autÃ³nomo estÃ¡ por verificar. Usa el comprobador para reproducir la ruta frontend Slang/GLSL probada.

```sh
slangc examples/triangle.slang -entry vertexMain -stage vertex -target spirv -o triangle-vert.spv
slangc examples/triangle.slang -entry fragmentMain -stage fragment -target spirv -o triangle-frag.spv
glslangValidator -V --target-env vulkan1.2 examples/triangle.vert -o triangle.vert.spv
glslangValidator -V --target-env vulkan1.2 examples/triangle.frag -o triangle.frag.spv
python check.py --slangc slangc
```

## Ejercicios

**1.** Para pesos 0,5, 0,25, 0,25, calcula el color lineal.

<details>
<summary>SoluciÃ³n</summary>

(0.5,0.25,0.25). Alfa sigue siendo 1.

</details>

**2.** Â¿Puede la ubicaciÃ³n 0 ser float2 en fragmento y float3 en vÃ©rtice?

<details>
<summary>SoluciÃ³n</summary>

No supongas compatibilidad. Haz coincidir tipo y ubicaciÃ³n y valida el pipeline. Una interfaz UV es distinta de una de color.

</details>

## Recursos

- [Graphics pipeline](https://docs.vulkan.org/tutorial/latest/03_Drawing_a_triangle/02_Graphics_pipeline_basics/00_Introduction.html)
- [Shader modules](https://docs.vulkan.org/tutorial/latest/03_Drawing_a_triangle/02_Graphics_pipeline_basics/01_Shader_modules.html)
- [Vulkan shader interfaces](https://docs.vulkan.org/spec/latest/chapters/interfaces.html)

[LecciÃ³n anterior](../01-first-shader/) Â· [LecciÃ³n siguiente](../03-spaces-and-transforms/)
