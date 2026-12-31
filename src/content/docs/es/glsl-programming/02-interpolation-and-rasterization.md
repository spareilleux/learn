---
title: "Interfaces vértice-fragmento e interpolación"
description: "Un triángulo rojo, verde y azul revela la interpolación: el fragmento recibe valores combinados."
sidebar:
  order: 2
---

Un triángulo rojo, verde y azul revela la interpolación: el fragmento recibe valores combinados.

<img src="../../../glsl-lab/es/pipeline.svg" alt="De clip a color" loading="lazy">

*Diagrama ilustrativo; no GPU nativa ni medición física.*

[Abrir laboratorio interactivo](../../../glsl-lab/es/)

## Concepto

gl_Position define coordenadas clip homogéneas. El rasterizador recorta, divide por w, mapea NDC al viewport y determina cobertura; el fragmento recibe atributos interpolados. location identifica una ranura de interfaz, no una dirección CPU. En este curso conserva tipo y location exactos; existen excepciones avanzadas dependientes de funciones. smooth es interpolación corregida por perspectiva por defecto; noperspective es lineal en pantalla; flat usa el vértice provocador. Las variables enteras requieren flat. La salida location 0 corresponde a un attachment compatible; mezcla, profundidad/stencil y multisampling son estado fijo.

Para pesos de pantalla b_i, la interpolación corregida es sum(b_i*a_i/w_i)/sum(b_i/w_i). Con w_i=1 se reduce a promedio ponderado. No confundas cobertura, alfa y coordenadas del mundo.

## Ejemplo resuelto

Con pesos 0,2; 0,3; 0,5 y w=1, RGB=(0,2 ; 0,3 ; 0,5). Con w=(1,2,4), los factores normalizados son (0,4211 ; 0,3158 ; 0,2632) al dividir por 0,475. Son interpolantes ideales, no píxeles medidos. Cambia w en el laboratorio visual sin tocar colores de vértices.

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

Verifica location 0 vec3 de ambas etapas, formato, viewport/scissor, orden y profundidad. Una imagen con otro w requiere nueva prueba.

## Ejercicios — predice antes de abrir soluciones

**1. Con w=1 y pesos 0,25; 0,25; 0,5, ¿qué color?**

<details>
<summary>Ver solución</summary>

(0,25 ; 0,25 ; 0,5), antes de transferencia/mezcla.

</details>

**2. ¿Cómo transmites un ID de material int sin mezclar IDs?**

<details>
<summary>Ver solución</summary>

Declara flat out/in int con location exacta. El pipeline/anfitrión determina el vértice provocador; los IDs son categorías.

</details>

## Fuentes primarias

- [GLSL 4.60 specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html)
- [Vulkan specification](https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html)

[Misión](../) · [Anterior](../01-language-and-toolchain/) · [Siguiente](../03-spaces-matrices-and-depth/)
