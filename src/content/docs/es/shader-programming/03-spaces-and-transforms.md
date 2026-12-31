---
title: "Espacios, matrices y normales"
description: "Una malla empieza en espacio objeto. El anfitrión suministra la transformación modelo/vista/proyección y el shader envía coordenadas clip al rasterizador."
sidebar:
  order: 3
---


## Las normales son direcciones

<img src="../../../shader-lab/es/step-2.svg" alt="Las normales apuntan hacia fuera de la superficie; la dirección de la luz es independiente." loading="lazy">

La normal es una flecha, no un desplazamiento. La dirección de luz determina el producto escalar.

*Demostración ilustrativa CPU/navegador. No es una imagen Vulkan nativa, una medición NASA ni un benchmark.*

[Laboratorio interactivo (sin instalación)](../../../shader-lab/es/)

Una malla empieza en espacio objeto. El anfitrión suministra la transformación modelo/vista/proyección y el shader envía coordenadas clip al rasterizador.

## La idea

En notación de vectores columna, clip = P*V*M*position. Divide por W para obtener NDC; el intervalo de profundidad convencional de Vulkan es 0..1 tras dividir. La convención Y depende del viewport y la proyección; no inviertas Y dos veces. Con escala no uniforme, transforma las normales por la inversa transpuesta de la parte lineal del mundo y normaliza. El almacenamiento anfitrión y el orden matemático son distintos; inspecciona las decoraciones ABI y prueba una transformación no simétrica. Copiar bytes no es una prueba.

## Ejemplo explicado

El ejemplo fuente es solo un vertex shader. Con la matriz identidad y (0.2,0.4,0.5), clip vale (0.2,0.4,0.5,1). Con una traslación columna (0.1,0,0), espera (0.3,0.4,0.5,1). Nuestros listados SPIR-V contienen realmente MatrixStride 16; Slang emitió OpVectorTimesMatrix y la entrada GLSL OpMatrixTimesVector, con decoraciones RowMajor. Por eso hay que probar semántica y layout; no hubo ejecución nativa de la transformación.

### `transform.slang`

```hlsl
struct Camera { float4x4 mvp; };
[[vk::binding(0,0)]] ConstantBuffer<Camera> camera;
struct VertexIn {
    [[vk::location(0)]] float3 position : POSITION;
};
[shader("vertex")]
float4 main(VertexIn input) : SV_Position {
    return mul(camera.mvp,float4(input.position,1));
}
```

### `transform.vert`

```glsl
#version 450
layout(set=0,binding=0,std140) uniform Camera { mat4 mvp; } camera;
layout(location=0) in vec3 position;
void main() { gl_Position = camera.mvp * vec4(position,1); }
```

## Verificación

Alcance: compilación offline y controles ABI estructurales, ninguna ejecución GPU nativa. Los comandos parten de code/shader-programming.

Los ejecutables están en PATH. El comando glslangValidator autónomo está por verificar. Usa el comprobador para reproducir la ruta frontend Slang/GLSL probada.

```sh
slangc examples/transform.slang -entry main -stage vertex -target spirv -I examples -o transform.spv
glslangValidator -V --target-env vulkan1.2 examples/transform.vert -o transform.vert.spv
python check.py --slangc slangc
```

## Ejercicios

**1.** Con clip=(1,2,3,4), calcula NDC.

<details>
<summary>Solución</summary>

(0.25,0.5,0.75), dentro del intervalo de profundidad convencional.

</details>

**2.** ¿Por qué identidad sola no detecta una transposición incorrecta?

<details>
<summary>Solución</summary>

La identidad es simétrica. Usa traslación, escala no uniforme, rotación y una matriz asimétrica, comparando layout anfitrión y resultado real del shader.

</details>

## Recursos

- [Vulkan shader memory layout](https://docs.vulkan.org/guide/latest/shader_memory_layout.html)
- [Slang SPIR-V-specific features](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/a2-01-spirv-target-specific.html)

[Lección anterior](../02-triangle-pipeline/) · [Lección siguiente](../04-resources-and-abi/)
