---
title: "Espacios, matrices y precisión de profundidad"
description: "Un telescopio amplía sin acercar la cámara. Las convenciones determinan recorte y conflictos de profundidad."
sidebar:
  order: 3
---

Un telescopio amplía sin acercar la cámara. Las convenciones determinan recorte y conflictos de profundidad.

<img src="../../../glsl-lab/es/depth.svg" alt="Profundidad y distancia" loading="lazy">

*Diagrama ilustrativo; no GPU nativa ni medición física.*

[Abrir laboratorio interactivo](../../../glsl-lab/es/)

## Concepto

Distingue objeto, mundo, vista, clip, NDC y pantalla. GLSL trata vec4 como columna en M*v; los constructores mat4 enumeran columnas. Un anfitrión con vectores fila o almacenamiento row-major debe serializar bytes compatibles, no transponer dos veces. Transforma la normal con inversa-transpuesta de la parte lineal del modelo y normaliza después de interpolar. No mezcles normales de vista y luz mundial. Vulkan usa 0≤z≤w por defecto, frente a -w≤z≤w de OpenGL. Proyección, viewport Y, orientación, UV y proyección de sombra deben concordar.

Profundidad perspectiva ordinaria, distancia d>0, cerca n, lejos f: z=f/(f-n)-fn/((f-n)d). El paso de float cerca de z=1 es ≈2^-24; delta distancia ≈ ulp(z)*d²*(f-n)/(fn). Con n=0,1 m, f=1600 m y d=250 m son ≈0,037 m. Zoom cambia campo, no esa resolución. Superficies coplanares pueden parpadear. Reverse-Z necesita proyección, clear, compare y consumidores coherentes.

## Ejemplo resuelto

El UBO de escena contiene 3 mat4 en offsets 0,64,128 (192 bytes). Empieza con identidad y (1,2,3,1), luego traslación; verifica coordenadas. debug.frag modo 0 muestra profundidad no lineal, no metros; modo 1 codifica normal RGB. A 50 m, paso ≈1,49 mm; a 250 m ≈37,25 mm. Cambia distancia y zoom por separado en el laboratorio. Un mapa de sombra usa otra proyección; no concluyas contacto con z principal.

### Ejemplo de fuente `surface.vert`

```glsl
#version 450
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 uv;
layout(std140,set=0,binding=0) uniform Scene {
    mat4 viewProjection;
    mat4 model;
    mat4 normalMatrix;
} scene;
layout(location=0) out vec3 world;
layout(location=1) out vec3 worldNormal;
layout(location=2) out vec2 texCoord;
void main(){
    vec4 p=scene.model*vec4(position,1.0);
    world=p.xyz;
    worldNormal=mat3(scene.normalMatrix)*normal;
    texCoord=uv;
    gl_Position=scene.viewProjection*p;
}
```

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

Fija matrices/bytes, cerca/lejos, formato de profundidad, compare y clear. Compara igual tamaño aparente con cámara próxima y zoom distante. No deduzcas un defecto concreto del robot solo con aritmética.

## Ejercicios — predice antes de abrir soluciones

**1. El modelo escala x×2 e y×1: ¿por qué inversa-transpuesta para normal oblicua?**

<details>
<summary>Ver solución</summary>

Las tangentes se transforman con M. La inversa-transpuesta conserva el producto escalar nulo con tangentes transformadas; normaliza luego.

</details>

**2. Distancia 50→250 m con n/f y ulp cerca de 1 fijos: ¿factor del paso?**

<details>
<summary>Ver solución</summary>

(250/50)^2=25. Zoom solo no corrige; verifica profundidad y solapamientos reales.

</details>

## Fuentes primarias

- [Vulkan Guide: Depth](https://docs.vulkan.org/guide/latest/depth.html)
- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Slang matrix layout differences](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/a1-01-matrix-layout.html)

[Misión](../) · [Anterior](../02-interpolation-and-rasterization/) · [Siguiente](../04-descriptors-and-memory-layout/)
