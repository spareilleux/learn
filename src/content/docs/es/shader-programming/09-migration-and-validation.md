---
title: "Migrar GLSL a Slang demostrando paridad"
description: "Conserva una referencia GLSL legible y porta un material o familia de shaders cada vez. Slang facilita tipos reutilizables, módulos y reflexión, pero no garantiza automáticamente la misma imagen."
sidebar:
  order: 9
---


## Comparar la misma imagen

<img src="../../../shader-lab/es/step-6.svg" alt="Dos imágenes sintéticas equivalentes y una vista amplificada de diferencias." loading="lazy">

A y B usan las mismas entradas. El gris es diferencia cero por construcción; no es una comparación nativa medida.

*Demostración ilustrativa CPU/navegador. No es una imagen Vulkan nativa, una medición NASA ni un benchmark.*

[Laboratorio interactivo (sin instalación)](../../../shader-lab/es/)

Conserva una referencia GLSL legible y porta un material o familia de shaders cada vez. Slang facilita tipos reutilizables, módulos y reflexión, pero no garantiza automáticamente la misma imagen.

## La idea

Strata usa GLSL mix/clamp y Slang lerp/saturate. Slang permite mover lógica compartida a un módulo: palette.slang exporta una función y module-example.slang la importa. Compila cada entrada al mismo destino deseado. Refleja descriptores, dimensión de recursos, entradas/salidas, offsets, strides, matrices y rangos push; ejecuta spirv-val con entorno y funciones adecuados. Validador verde no prueba layout anfitrión ni paridad visual. No exijas igualdad de tamaño o bytes SPIR-V entre compiladores diferentes.

## Ejemplo explicado

Con t=.25 la paleta procedural da (0.2925,0.2125,0.135). Ambas fuentes y el módulo compilaron offline aquí (728/724/728 bytes). Una migración reproducible A/B/A usa referencia intacta, nueva ruta y referencia restaurada; fija assets, ejecutable, flags, viewport, cámara, luz, tiempo, semillas y hardware. Captura imágenes frescas reales, compara ROI y p95 GPU; distingue render, calidad, compilación y simulación. Una migración experimental de terreno motiva este método: compilar y obtener paridad de material no equivale a calidad o rendimiento de GPU.

### `strata.slang`

```hlsl
struct FragmentIn {
    [[vk::location(0)]] float2 uv : TEXCOORD0;
};
[shader("fragment")]
float4 main(FragmentIn input) : SV_Target0 {
    float p = saturate(input.uv.x);
    float3 color = lerp(float3(0.18,0.12,0.08),float3(0.63,0.49,0.30),p);
    return float4(color,1);
}
```

### `strata.frag`

```glsl
#version 450
layout(location=0) in vec2 uv;
layout(location=0) out vec4 color;
void main() {
    float p=clamp(uv.x,0.0,1.0);
    color=vec4(mix(vec3(0.18,0.12,0.08),vec3(0.63,0.49,0.30),p),1);
}
```

### `palette.slang`

```hlsl
public float3 palette(float t) {
    return lerp(float3(0.18,0.12,0.08),float3(0.63,0.49,0.30),saturate(t));
}
```

### `module-example.slang`

```hlsl
import palette;
struct FragmentIn {
    [[vk::location(0)]] float2 uv : TEXCOORD0;
};
[shader("fragment")]
float4 main(FragmentIn input) : SV_Target0 {
    return float4(palette(input.uv.x),1);
}
```

## Verificación

Alcance: compilación offline y controles ABI estructurales, ninguna ejecución GPU nativa. Los comandos parten de code/shader-programming.

Los ejecutables están en PATH. El comando glslangValidator autónomo está por verificar. Usa el comprobador para reproducir la ruta frontend Slang/GLSL probada.

```sh
slangc examples/strata.slang -entry main -stage fragment -target spirv -I examples -o strata.spv
glslangValidator -V --target-env vulkan1.2 examples/strata.frag -o strata.frag.spv
slangc examples/module-example.slang -entry main -stage fragment -target spirv -I examples -o module-example.spv
python check.py --slangc slangc
```

## Ejercicios

**1.** El pipeline nuevo compila, pero imagen oscura. ¿Tres primeras comprobaciones?

<details>
<summary>Solución</summary>

Verifica descriptores enlazados e identidad del módulo real; comprueba lineal/sRGB y HDR/exposición; compara cámara/luz/material e intermedios numéricos. Después inspecciona captura nativa y validación.

</details>

**2.** A p95 14,8 ms, B 16,4 ms, A restaurado 14,9 ms. Con límite de incremento 0,5 ms, ¿B pasa?

<details>
<summary>Solución</summary>

No. Con peor referencia 14,9, B añade 1,5 ms; supera presupuesto incremental aunque esté debajo de 16,67 ms. Son números de ejercicio, no mediciones.

</details>

## Recursos

- [Slang compiling](https://docs.shader-slang.org/en/latest/external/slang/docs/user-guide/08-compiling.html)
- [Slang reflection](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/09-reflection.html)
- [SPIR-V Tools](https://github.com/KhronosGroup/SPIRV-Tools)
- [GPU timestamp queries](https://docs.vulkan.org/samples/latest/samples/api/timestamp_queries/README.html)

[Lección anterior](../08-vulkan-integration/) · [Lección siguiente](../10-terrain-capstone/)
