---
title: "Proyecto: material de terreno y migración a Slang"
description: "Construye material reutilizable, no motor terreno. Conserva geometría medida y valida presentación."
sidebar:
  order: 10
---

Construye material reutilizable, no motor terreno. Conserva geometría medida y valida presentación.

<img src="../../../glsl-lab/es/footprint.svg" alt="Huella de patrón" loading="lazy">

*Diagrama ilustrativo; no GPU nativa ni medición física.*

[Abrir laboratorio interactivo](../../../glsl-lab/es/)

## Concepto

Escalas planetarias: elevación pública medida → forma; imágenes/albedo con procedencia → color grueso; microtextura procedural → detalle visual con incertidumbre explícita. No reemplaces relieve medido ni colisión con mapa normal. Coordenadas mundo estables y variación acotada, no medida NASA. Reutiliza iluminación/material/filtrado por perfiles fijados; cada sitio necesita fuente, repere y comparación.

Migración Slang: contrato stage/entry, locations, descriptor set/binding/tipo, dimensiones imagen/arreglo, offsets/strides, push ranges, multiplicación matrices, specialization constants. Compila misma meta Vulkan, valida SPIR-V real, compara interfaces y bytes host. Sintaxis/atributos Slang estructuran reutilización, pero reescritura/compilador no debe cambiar aspecto silenciosamente. Baseline GLSL vs Slang candidato mismo host/cámara/tiempo/luz/activos/flags/formato/pipeline. A/B/A, mutante ABI negativo; conserva antiguo hasta prueba.

Método inspirado Planetary: triángulo/normal/profundidad, color grueso con fuente, microcontraste filtrado por huella, luz/sombra. Mejor aspecto no es física/navegación certificada. No requiere código privado.

## Ejemplo resuelto

Combina surface.vert y terrain.frag (UBO set0, coarseAlbedo set1/binding0, push constants fragmento8 bytes). detailStrength=0 control, luego0,12 y metresToPeriods=8. Micro±1 visible1: multiplicador∈[0,88,1,12]. Huella≥1 visible0→multiplicador1. Prueba: módulo real+ABI, misma vista cero/detalle/cero, barrido zoom, lineal y malla/estado intactos. Sin nativo, límites analíticos y NOT_RUN. Curso Slang hermano para migración, no paridad supuesta.

### Ejemplo de fuente `terrain.frag`

```glsl
#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
layout(set=1,binding=0) uniform sampler2D coarseAlbedo;
layout(push_constant) uniform Terrain { float detailStrength; float metresToPeriods; } terrain;
void main(){
    vec2 p=world.xz*terrain.metresToPeriods;
    vec2 fp=fwidth(p);
    float visible=1.0-smoothstep(0.25,1.0,max(fp.x,fp.y));
    float micro=sin(6.2831853*p.x)*sin(6.2831853*p.y);
    vec3 albedo=texture(coarseAlbedo,texCoord).rgb;
    albedo*=1.0+clamp(terrain.detailStrength,0.0,0.12)*visible*micro;
    vec3 n=worldNormal*inversesqrt(max(dot(worldNormal,worldNormal),1e-12));
    float light=0.18+0.82*max(dot(n,vec3(0.0,0.8,0.6)),0.0);
    outColor=vec4(albedo*light,1.0);
}
```

## Controles de aceptación

Entrega código original, procedencia, versión/destino, recibo SPIR-V/ABI, opcional3 imágenes misma pose y estados separados visual/rendimiento/colisión. No publiques imágenes/activos privados sin derechos. Mutante binding/tipo incorrecto rechazado antes de pipeline.

## Ejercicios — predice antes de abrir soluciones

**1. detailStrength=0,12, visible0,5, micro=-1: ¿multiplicador?**

<details>
<summary>Ver solución</summary>

1+0,12×0,5×(-1)=0,94. Solo material, no geometría.

</details>

**2. Evidencia mínima para cambiar GLSL por Slang en estable?**

<details>
<summary>Ver solución</summary>

ABI binaria/host, dispositivo/pipeline validados, A/B/A nativo misma pose y retorno estable, rendimiento medido separado; no traducción/compile solamente.

</details>

## Fuentes primarias

- [Slang SPIR-V target specifics](https://docs.shader-slang.org/en/latest/external/slang/docs/user-guide/a2-01-spirv-target-specific.html)
- [Slang matrix layout differences](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/a1-01-matrix-layout.html)
- [Vulkan Guide: Shader memory layout](https://docs.vulkan.org/guide/latest/shader_memory_layout.html)
- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)

[Misión](../) · [Anterior](../09-diagnosis-and-performance/) · [Diario fechado y alcance](../journal/)
