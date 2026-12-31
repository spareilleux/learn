---
title: "Mapas de sombras, sesgo y contacto"
description: "Telescopio distante magnifica texel de3cm a decenas de píxeles. Sombras, profundidad y materiales requieren pruebas distintas."
sidebar:
  order: 7
---

Telescopio distante magnifica texel de3cm a decenas de píxeles. Sombras, profundidad y materiales requieren pruebas distintas.

<img src="../../../glsl-lab/es/shadow.svg" alt="Huella mapa sombra" loading="lazy">

*Diagrama ilustrativo; no GPU nativa ni medición física.*

[Abrir laboratorio interactivo](../../../glsl-lab/es/)

## Concepto

Shadow mapping renderiza profundidad de oclusores desde luz, luego compara receptor. Ejemplo supone proyección ortográfica/compatible w positivo, z/w Vulkan [0,1], UV de xy clip coherentes con viewport, compare LESS_OR_EQUAL (referencia ≤ profundidad = lit). sampler2DShadow compara/filtra; nueve muestras con tamaño inverso = PCF ilustrativo. Host elige borde; centro fuera lit, taps de borde siguen sampler.

Sesgo oclusor difiere del receptor. Positivo receptor resta referencia y puede reducir acné; excesivo separa sombra (peter-panning). Tamaño, área, pendiente y proyección afectan. No apagues sombras como solución. Mapa120m/4096=0,0293m/texel. A1018px/m (scope136× ilustrativo a250m), ~29,8px/texel; PCF3×3≈89px antes de geometría/proyección. Magnificación sombra no es precisión z principal.

## Ejemplo resuelto

Aporta pase real y sampler comparativo; inverseMapSizeBias.xy=(1/4096,1/4096), z positivo elegido por A/B medido. Si7 de9 taps lit con comparación puntual, visibilidad7/9≈0,778. Con filtro comparación lineal cada tap puede ser fraccional. Plano/bloque elevado y misma cámara ON/OFF/ON. En laboratorio cambia ancho/resolución y lee huella mundo/pantalla.

### Ejemplo de fuente `shadow.frag`

```glsl
#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
layout(std140,set=2,binding=0) uniform ShadowData {
    mat4 lightViewProjection;
    vec4 inverseMapSizeBias; // xy inverse size, z depth bias; w unused
} shadowData;
layout(set=2,binding=1) uniform sampler2DShadow depthMap;
float visibility(vec3 p){
    vec4 clip=shadowData.lightViewProjection*vec4(p,1.0);
    if(clip.w<=1e-6)return 1.0;
    vec3 q=clip.xyz/clip.w;
    vec2 uv=q.xy*0.5+0.5;
    if(any(lessThan(uv,vec2(0)))||any(greaterThan(uv,vec2(1)))||q.z<0||q.z>1)return 1.0;
    float ref=q.z-shadowData.inverseMapSizeBias.z;
    float result=0;
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
        vec2 tap=uv+vec2(x,y)*shadowData.inverseMapSizeBias.xy;
        result+=texture(depthMap,vec3(tap,ref));
    }
    return result/9;
}
void main(){
    float v=visibility(world);
    outColor=vec4(vec3(0.37,0.23,0.12)*(0.18+0.82*v),1.0);
}
```

## Controles de aceptación

Registra estado real, no CLI. ON/OFF/ON misma pose/luz/shader/geometría/material, compara silueta/unlit y ROI sombra. Si persiste OFF, investiga geometría, profundidad o material. Captura sin procedencia frame/estado no prueba causa.

## Ejercicios — predice antes de abrir soluciones

**1. ¿Sesgo receptor demasiado grande?**

<details>
<summary>Ver solución</summary>

Sombra se separa del oclusor/contacto, oculta acné e introduce peter-panning.

</details>

**2. Anchura120m resolución2048 vs4096: ¿texel mundo?**

<details>
<summary>Ver solución</summary>

A 2048: 0,05859375 m por texel; a 4096: 0,029296875 m por texel. Reducir la resolución a la mitad duplica el tamaño del texel en el mundo. La apariencia también depende de proyección, PCF y oclusores.

</details>

## Fuentes primarias

- [Vulkan Guide: Depth](https://docs.vulkan.org/guide/latest/depth.html)
- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)

[Misión](../) · [Anterior](../06-linear-light-and-materials/) · [Siguiente](../08-compute-and-synchronization/)
