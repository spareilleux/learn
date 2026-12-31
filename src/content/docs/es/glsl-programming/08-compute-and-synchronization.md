---
title: "Cómputo, buffers y sincronización"
description: "Cómputo paralelo exige memoria y orden anfitrión correctos."
sidebar:
  order: 8
---

Cómputo paralelo exige memoria y orden anfitrión correctos.

<img src="../../../glsl-lab/es/abi.svg" alt="Contrato de memoria" loading="lazy">

*Diagrama ilustrativo; no GPU nativa ni medición física.*

[Abrir laboratorio interactivo](../../../glsl-lab/es/)

## Concepto

gl_GlobalInvocationID.x indexa elementos entre grupos. local_size_x=64 significa64 invocaciones/grupo según límites. Grupos=(N+63)/64 división entera para N acotado; último grupo tiene64 invocaciones, guarda i<N antes de buffers. Arreglos float std430 stride4. Reserva N floats mínimo en ambos y descriptores storage buffer. No atómicos si un dueño por índice y buffers disjuntos. Memoria shared y barrier() coordinan grupo solamente; evita barreras divergentes.

Tras escritura SSBO, draw/dispatch siguiente necesita dependencia, aun comandos ordenados. Misma queue: synchronization2 COMPUTE_SHADER/SHADER_STORAGE_WRITE a COMPUTE_SHADER/SHADER_STORAGE_READ para siguiente lectura compute. Readback CPU requiere completitud, visibilidad host, invalidación si memoria no coherente. Transferencia familias si aplica. Fence no reemplaza todas barreras recursos.

## Ejemplo resuelto

N=130:3 grupos=192 invocaciones,62 guards. Referencia CPU [0 ; -2 ; 3 ; 0,5]→[0 ; 4 ; 9 ; 0,25]. Empieza4 valores,1 grupo y60 guards. Lee tras barrera/fence. Count0: toda invocación retorna si grupo lanzado; host puede omitir dispatch. Push constant4 bytes, COMPUTE.

### Ejemplo de fuente `square.comp`

```glsl
#version 450
layout(local_size_x=64) in;
layout(std430,set=0,binding=0) readonly buffer Source { float values[]; } source;
layout(std430,set=0,binding=1) writeonly buffer Result { float values[]; } result;
layout(push_constant) uniform Count { uint n; } count;
void main(){
    uint i=gl_GlobalInvocationID.x;
    if(i>=count.n)return;
    result.values[i]=source.values[i]*source.values[i];
}
```

## Controles de aceptación

Fija rangos/tamaños, bytes/descriptores, límites, sincronización/invalidate. Vector conocido, límite negativo y repetición. Compilar no prueba seguridad memoria.

## Ejercicios — predice antes de abrir soluciones

**1. N=65, grupo64: ¿grupos y fuera de rango?**

<details>
<summary>Ver solución</summary>

2 grupos,128 invocaciones,63 guards.

</details>

**2. ¿barrier() sincroniza todo dispatch?**

<details>
<summary>Ver solución</summary>

No, alcance local grupo; dependencia API inter-comandos o rediseño.

</details>

## Fuentes primarias

- [Vulkan Guide: Shader memory layout](https://docs.vulkan.org/guide/latest/shader_memory_layout.html)
- [Vulkan Guide: Synchronization examples](https://docs.vulkan.org/guide/latest/synchronization_examples.html)
- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)

[Misión](../) · [Anterior](../07-shadow-maps-and-depth/) · [Siguiente](../09-diagnosis-and-performance/)
