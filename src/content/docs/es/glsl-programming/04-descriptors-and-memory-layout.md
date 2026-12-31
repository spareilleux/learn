---
title: "Descriptores, std140/std430 y ABI SPIR-V"
description: "Un shader compilado puede leer bytes erróneos. El layout es un contrato de API."
sidebar:
  order: 4
---

Un shader compilado puede leer bytes erróneos. El layout es un contrato de API.

<img src="../../../glsl-lab/es/abi.svg" alt="Contrato de memoria" loading="lazy">

*Diagrama ilustrativo; no GPU nativa ni medición física.*

[Abrir laboratorio interactivo](../../../glsl-lab/es/)

## Concepto

En Vulkan, set y binding identifican descriptores dentro de un layout de pipeline; tipo, número, visibilidad y dimensionalidad deben coincidir. Un sampler2D combinado no es imagen de almacenamiento ni image sampled separada. UBO normalmente std140; SSBO y push constants admiten std430; UBO std430 requiere uniformBufferStandardLayout. Los arreglos escalares std140 avanzan 16 bytes, std430 4. Alineación base vec3=16 en ambos; no adivines padding/tamaño. mat4 tiene cuatro columnas vec4 stride16 en column-major por defecto.

Slang y GLSL pueden compilar a SPIR-V, pero nombres iguales no garantizan layout, convención matricial, set/binding, tipo de imagen, entry point ni push range. Inspecciona DescriptorSet, Binding, Offset, ArrayStride, MatrixStride, RowMajor/ColMajor reales y escrituras anfitrionas.

## Ejemplo resuelto

Params: transform offset0, tint64, exposure80, weights96 stride16 (elementos96,112,128). Reserva144 bytes, padding84–95 y ranuras16 bytes para floats. Serializa los bytes compatibles con representación destino. Identidad, tint=(1,2,3,1), exposure=2 y weights[2]=0,5: resultado (1,0,0,1). Pesos no usados no modifican layout declarado. SSBO resultado: vec4 en0; dispatch de un grupo con una invocación.

### Ejemplo de fuente `abi.comp`

```glsl
#version 450
layout(local_size_x=1) in;
layout(std140,set=0,binding=0) uniform Params {
    mat4 transform;       // offset 0, 64 bytes
    vec4 tint;            // offset 64
    float exposure;       // offset 80
    float weights[3];     // offset 96, stride 16
} p;
layout(std430,set=0,binding=1) writeonly buffer Result { vec4 value; } r;
void main(){
    r.value=(p.transform*vec4(1,0,0,1))*p.tint*p.exposure*p.weights[2];
}
```

## Controles de aceptación

Compila, inspecciona offsets con spirv-dis, valida spirv-val para destino. Compara bytes anfitrión, tipo/número descriptor, set/binding y funciones. Muta binding u offset; la barrera independiente debe rechazar antes de dispatch.

## Ejercicios — predice antes de abrir soluciones

**1. Offsets de weights[1] y weights[2] std140?**

<details>
<summary>Ver solución</summary>

112 y 128, stride16 desde96.

</details>

**2. ¿Un buffer Slang con nombres iguales prueba ABI?**

<details>
<summary>Ver solución</summary>

No; compara decoraciones binarias, matriz, descriptores/push ranges y bytes del anfitrión.

</details>

## Fuentes primarias

- [Vulkan Guide: Shader memory layout](https://docs.vulkan.org/guide/latest/shader_memory_layout.html)
- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Slang SPIR-V target specifics](https://docs.shader-slang.org/en/latest/external/slang/docs/user-guide/a2-01-spirv-target-specific.html)

[Misión](../) · [Anterior](../03-spaces-matrices-and-depth/) · [Siguiente](../05-textures-derivatives-and-lod/)
