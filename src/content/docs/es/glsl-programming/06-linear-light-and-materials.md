---
title: "Luz lineal, normales y materiales"
description: "Una superficie puede parecer mate, metálica o polvorienta sin más triángulos. Distingue ilustración y realismo físico."
sidebar:
  order: 6
---

Una superficie puede parecer mate, metálica o polvorienta sin más triángulos. Distingue ilustración y realismo físico.

<img src="../../../glsl-lab/es/light.svg" alt="Iluminación lineal" loading="lazy">

*Diagrama ilustrativo; no GPU nativa ni medición física.*

[Abrir laboratorio interactivo](../../../glsl-lab/es/)

## Concepto

Trabaja en luz lineal. Color base sRGB se decodifica una vez, normalmente por formato GPU; normales, rugosidad, metalicidad y profundidad son datos sin sRGB. Iluminación y mezcla en espacio lineal. HDR conserva valores >1 antes de exposición/tone mapping; transferencia de pantalla separada. No codifiques otra vez si swapchain ya convierte sRGB.

Lambert=max(dot(N,L),0) para unitarios en mismo espacio. H=normalize(L+V) da lóbulo Blinn-Phong didáctico; safeUnit evita NaN cerca de cero. Aquí rugosidad modifica exponente, no distribución microfacetas medida. PBR real considera energía difusa, geometría/distribución/Fresnel, metal/dieléctrico y entorno. Mapa normal exige base tangente orientada (tangentes verificadas o derivadas UV); revisa discontinuidades UV y triángulos degenerados.

## Ejemplo resuelto

N=L=(0,1,0): factor1; ortogonales:0,12. Albedo=(0,4 ; 0,25 ; 0,1), sin especular: (0,048 ; 0,03 ; 0,012). Shader acota parámetros y emite lineal; lóbulo ilustrativo, no PBR completo. Cambia ángulo en laboratorio; geometría fija.

### Ejemplo de fuente `material.frag`

```glsl
#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
layout(set=1,binding=0) uniform sampler2D baseColor;
layout(std140,set=1,binding=1) uniform Lighting {
    vec4 lightDirection; // surface to light, xyz
    vec4 eyePosition;    // xyz
    vec4 factors;       // x roughness proxy, y specular strength
} light;
vec3 safeUnit(vec3 p){return p*inversesqrt(max(dot(p,p),1e-12));}
void main(){
    vec3 N=safeUnit(worldNormal);
    vec3 L=safeUnit(light.lightDirection.xyz);
    vec3 V=safeUnit(light.eyePosition.xyz-world);
    vec3 H=safeUnit(L+V);
    float diffuse=max(dot(N,L),0.0);
    float exponent=mix(128.0,4.0,clamp(light.factors.x,0.0,1.0));
    float spec=diffuse>0.0?pow(max(dot(N,H),0.0),exponent)*clamp(light.factors.y,0.0,1.0):0.0;
    vec3 albedo=texture(baseColor,texCoord).rgb;
    outColor=vec4(albedo*(0.12+0.88*diffuse)+vec3(spec),1.0);
}
```

## Controles de aceptación

Comprueba set1 bindings0 sampler y1 UBO, formatos lineal/sRGB, matriz normal, texturas y parámetros. Compara normal constante, albedo sin luz, difuso y especular con cámara/luz iguales.

## Ejercicios — predice antes de abrir soluciones

**1. Albedo lineal0,4, difuso0, ambiente0,12: ¿salida sin especular?**

<details>
<summary>Ver solución</summary>

0,048 lineal, no necesariamente0,048 codificado para pantalla.

</details>

**2. ¿Rugosidad usa sRGB?**

<details>
<summary>Ver solución</summary>

No, dato escalar; decodificación altera el parámetro.

</details>

## Fuentes primarias

- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)

[Misión](../) · [Anterior](../05-textures-derivatives-and-lod/) · [Siguiente](../07-shadow-maps-and-depth/)
