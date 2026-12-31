---
title: "Diagnóstico GLSL y medición GPU"
description: "Triángulo rojo, rayas o frametime alto son observaciones, no diagnósticos. Una variable cada vez."
sidebar:
  order: 9
---

Triángulo rojo, rayas o frametime alto son observaciones, no diagnósticos. Una variable cada vez.

<img src="../../../glsl-lab/es/depth.svg" alt="Profundidad y distancia" loading="lazy">

*Diagrama ilustrativo; no GPU nativa ni medición física.*

[Abrir laboratorio interactivo](../../../glsl-lab/es/)

## Concepto

Capas: compilador/spirv-val, reflexión/ABI host, pipeline nativo, vistas debug, imágenes/temporalidad, timestamps GPU. Compilar no demuestra funciones device, barreras, bindings. Debug normal RGB, UV y gl_FragCoord.z responden preguntas distintas. Unlit que elimina defecto sugiere luz/material/sombra, no mecanismo exacto. Si geometría/IDs cambian, revisa solapamiento/transforms/clipping/z. No cambies near a ciegas sin regresión clipping.

Timestamps GPU requieren bits, período, etapas válidas; overhead consulta separado, no scanout. Cadencia host incluye submit, espera, compositor, presentación. 60 FPS=1000/60≈16,67ms; p95/p99 y1% low. Menos triángulos no prueba FPS. Cámara/luz/escena fijas, calentamiento, baseline/candidato/baseline, excluye captura/setup y serialización diagnóstico del timing limpio; crudos.

## Ejemplo resuelto

Ejemplo p50 GPU19,75ms implica ~50,6 imágenes/s por duración, no FPS mostrado. Objetivo16,67 exige≥3,08ms ahorro. Mide pases antes de shader. DebugChoice modo1 normal RGB (N=(0,1,0)→(0,5 ; 1 ; 0,5)); modo2 UV; modo0 profundidad codificada. Misma pose; flags/viewport distintos invalidan paridad.

### Ejemplo de fuente `debug.frag`

```glsl
#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
layout(push_constant) uniform DebugChoice { int mode; } debug;
void main(){
    vec3 n=worldNormal*inversesqrt(max(dot(worldNormal,worldNormal),1e-12));
    if(debug.mode==1)outColor=vec4(0.5+0.5*n,1.0);
    else if(debug.mode==2)outColor=vec4(fract(texCoord),0.0,1.0);
    else outColor=vec4(vec3(gl_FragCoord.z),1.0);
}
```

## Controles de aceptación

Variante, SHA fuente/binario/host, device/extent, pase real y recibo. Repetición A/C con tolerancia previa. Incógnitas explícitas; sin benchmark público sin nativo.

## Ejercicios — predice antes de abrir soluciones

**1. Compila/spirv-val pasa, imagen negra: ¿siguiente capa?**

<details>
<summary>Ver solución</summary>

Interfaz/recursos pipeline, bindings/layout, transforms, viewport/depth/cull y logs; luego unlit/debug.

</details>

**2. GPU22ms y cadencia host25ms: ¿60 FPS?**

<details>
<summary>Ver solución</summary>

No, superan16,67ms. GPU y cadencia mostrada difieren; mide cuello/distribuciones.

</details>

## Fuentes primarias

- [SPIRV-Tools](https://github.com/KhronosGroup/SPIRV-Tools)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)
- [Vulkan Guide: Depth](https://docs.vulkan.org/guide/latest/depth.html)

[Misión](../) · [Anterior](../08-compute-and-synchronization/) · [Siguiente](../10-terrain-capstone-and-slang-migration/)
