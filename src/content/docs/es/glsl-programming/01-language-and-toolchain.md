---
title: "GLSL y la cadena de Vulkan"
description: "Escribe un shader, no un motor. Distingue lenguaje, compilador, binario y pipeline anfitrión."
sidebar:
  order: 1
---

Escribe un shader, no un motor. Distingue lenguaje, compilador, binario y pipeline anfitrión.

<img src="../../../glsl-lab/es/pipeline.svg" alt="De clip a color" loading="lazy">

*Diagrama ilustrativo; no GPU nativa ni medición física.*

[Abrir laboratorio interactivo](../../../glsl-lab/es/)

## Concepto

GLSL se parece a C, pero cada invocación recibe sus propias entradas. Un shader de vértices transforma un vértice; uno de fragmentos calcula color o profundidad candidata; uno de cómputo trabaja en grupos sin rasterizador. La ejecución es paralela y una variable global no sincroniza invocaciones. Vulkan no consume texto GLSL directamente: compila el dialecto Vulkan a SPIR-V y crea un módulo y un pipeline compatible. Las reglas de OpenGL difieren: una location de uniforme OpenGL no es un binding de descriptor Vulkan.

Declara #version 450 y extensiones .vert/.frag/.comp. El punto de entrada Vulkan es main. gl_VertexIndex es el nombre Vulkan; el triángulo usa un arreglo constante de tres entradas. El anfitrión debe dibujar exactamente tres vértices con firstVertex=0. El compilador no es el controlador ni una prueba de corrección.

## Ejemplo resuelto

Compila las dos fuentes por separado. Identifica location 0 en ambas etapas. Predice las tres coordenadas clip y colores antes de crear el pipeline. No dibujes seis vértices: excederías el arreglo. Aquí w=1 y z=0,5 en la profundidad clip Vulkan [0,w].

### Ejemplo de fuente `triangle.vert`

```glsl
#version 450
layout(location=0) out vec3 color;
const vec2 positions[3]=vec2[3](vec2(-0.7,-0.6),vec2(0.7,-0.6),vec2(0.0,0.7));
const vec3 colors[3]=vec3[3](vec3(1,0,0),vec3(0,1,0),vec3(0,0,1));
void main(){
    gl_Position=vec4(positions[gl_VertexIndex],0.5,1.0);
    color=colors[gl_VertexIndex];
}
```

### Ejemplo de fuente `triangle.frag`

```glsl
#version 450
layout(location=0) in vec3 color;
layout(location=0) out vec4 outColor;
void main(){outColor=vec4(color,1.0);}
```

## Controles de aceptación

Registra ejecutable/versión, comando, SHA de fuente y SPIR-V. Herramienta ausente: NOT_RUN. Validación del módulo, creación del pipeline e imagen nativa son pruebas distintas.

## Ejercicios — predice antes de abrir soluciones

**1. ¿Qué archivo controla posición y cuál color? ¿Por qué compilar no basta?**

<details>
<summary>Ver solución</summary>

triangle.vert escribe gl_Position; triangle.frag escribe outColor. El anfitrión crea pipeline, recursos, destino de render, envía y presenta.

</details>

**2. ¿Puedes dibujar vertexCount=4 con firstVertex=0?**

<details>
<summary>Ver solución</summary>

No. La cuarta invocación lee el índice 3 fuera de los tres elementos. Respeta tres vértices o cambia el contrato.

</details>

## Fuentes primarias

- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Khronos glslang](https://github.com/KhronosGroup/glslang)
- [SPIRV-Tools](https://github.com/KhronosGroup/SPIRV-Tools)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)

[Misión](../) · [Siguiente](../02-interpolation-and-rasterization/)
