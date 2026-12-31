---
title: "Texturas, derivadas y detalle proyectado"
description: "Las rayas finas causan muaré cuando el muestreo es insuficiente. Mide la huella del píxel, no solo distancia."
sidebar:
  order: 5
---

Las rayas finas causan muaré cuando el muestreo es insuficiente. Mide la huella del píxel, no solo distancia.

<img src="../../../glsl-lab/es/footprint.svg" alt="Huella de patrón" loading="lazy">

*Diagrama ilustrativo; no GPU nativa ni medición física.*

[Abrir laboratorio interactivo](../../../glsl-lab/es/)

## Concepto

texture(sampler2D,uv) muestrea según estado de sampler y derivadas implícitas del fragmento. Niveles mip reducen frecuencias altas al minimizar; bilineal interpola texeles, trilineal mezcla mips, anisotropía ayuda huellas alargadas en ángulos rasantes si se admite. Magnificación difiere de minificación: anisotropía no corrige conflicto de profundidad ni geometría ausente. dFdx/dFdy/fwidth miden derivada de pantalla local; comportamiento en quad puede ser indefinido dentro de flujo no uniforme: calcula antes de divergencia. textureGrad recibe gradientes explícitos; textureLod nivel explícito cuando proceda.

Detalle procedural debe anclarse al mundo. Una frecuencia fija se vuelve subpíxel a distancia o zoom pequeño; reduce contraste al cruzar una fase/píxel. Telescopio cambia tamaño proyectado a distancia idéntica: derivadas, no umbral por distancia. Material ilustrativo, no piedras medidas ni colisión.

## Ejemplo resuelto

footprint.frag multiplica world.xz por8 períodos/m. fwidth(p) estima fase por píxel. Máximo0,125: contraste1; máximo1,0: contraste0 y tono medio0,5. Entre0,25 y1,0 transición suave. Patrón sinusoidal original, no textura de Marte ni filtro analítico exacto. Compara bruto/filtrado en el laboratorio cambiando escala; considera parpadeo temporal.

### Ejemplo de fuente `footprint.frag`

```glsl
#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
// Illustrative world-space stripes. When a pixel covers many periods, fade to the mean.
void main(){
    vec2 p=world.xz*8.0;
    vec2 footprint=fwidth(p);
    float footprintMax=max(footprint.x,footprint.y);
    float contrast=1.0-smoothstep(0.25,1.0,footprintMax);
    float wave=0.5+0.5*sin(6.2831853*p.x)*sin(6.2831853*p.y);
    float tone=mix(0.5,wave,contrast);
    vec3 base=mix(vec3(0.24,0.13,0.075),vec3(0.52,0.34,0.19),tone);
    outColor=vec4(base,1.0);
}
```

## Controles de aceptación

Fija vista/zoom, SHA textura/mips/filtro/address/source. Captura zoom bajo, alto y cámara cercana con igual tamaño aparente. Verifica movimiento y retorno de zoom; imagen estática no prueba estabilidad temporal.

## Ejercicios — predice antes de abrir soluciones

**1. Huella1,2 períodos/píxel: ¿qué contraste?**

<details>
<summary>Ver solución</summary>

0; smoothstep llegó a1, tono medio0,5.

</details>

**2. ¿Por qué no usar solo distancia?**

<details>
<summary>Ver solución</summary>

Con distancia fija, telescopio cambia huella; derivadas de pantalla la captan. Distancia ignora ángulos rasantes.

</details>

## Fuentes primarias

- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)

[Misión](../) · [Anterior](../04-descriptors-and-memory-layout/) · [Siguiente](../06-linear-light-and-materials/)
