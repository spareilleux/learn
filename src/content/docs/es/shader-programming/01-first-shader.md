---
title: "Tu primer shader"
description: "Compilar un shader de fragmentos sin tarjeta gráfica."
sidebar:
  order: 1
---

Un shader es un programa pequeño ejecutado muchas veces por la GPU. Empieza con un fragmento que devuelve un color constante. La aplicación anfitriona, no el compilador, decide dónde y cuándo se ejecuta.

## La idea

Los tres roles son distintos: GLSL y Slang son lenguajes fuente, SPIR-V es un binario intermedio y Vulkan es la API anfitriona. Compilar con éxito significa que el compilador emitió un módulo; no prueba que el diseño del pipeline coincida ni que se dibujara un píxel. Instala las herramientas según su documentación oficial en Windows, Linux/WSL o macOS; las comprobaciones sin conexión no requieren controlador gráfico. En macOS, el renderizado Vulkan suele usar una implementación de portabilidad como MoltenVK.

## Ejemplo explicado

El resultado RGBA (0.2, 0.4, 0.8, 1.0) es predominantemente azul y opaco. Sigue la convención de color del destino; el RGB visible depende de la conversión y la presentación. Desde la carpeta de código del curso, prueba los comandos. Aquí el módulo Slang compilado tenía 372 bytes y GLSL mediante el frontend GLSL de Slang, 376 bytes; estos tamaños no son un contrato entre versiones.

### `solid.slang`

```hlsl
[shader("fragment")]
float4 main() : SV_Target0
{
    return float4(0.2, 0.4, 0.8, 1.0);
}
```

### `solid.frag`

```glsl
#version 450
layout(location = 0) out vec4 color;
void main()
{
    color = vec4(0.2, 0.4, 0.8, 1.0);
}
```

## Verificación

Alcance: compilación offline y controles ABI estructurales, ninguna ejecución GPU nativa. Los comandos parten de code/shader-programming.

Los ejecutables están en PATH. El comando glslangValidator autónomo está por verificar. Usa el comprobador para reproducir la ruta frontend Slang/GLSL probada.

```sh
slangc examples/solid.slang -entry main -stage fragment -target spirv -I examples -o solid.spv
glslangValidator -V --target-env vulkan1.2 examples/solid.frag -o solid.frag.spv
slangc examples/solid.frag -lang glsl -entry main -stage fragment -target spirv -o solid-glsl.spv
python check.py --slangc slangc
```

## Ejercicios

**1.** Cambia el color a rojo opaco. ¿Qué cambia en el anfitrión?

<details>
<summary>Solución</summary>

Devuelve float4(1,0,0,1), o vec4 en GLSL. Recompila y crea un pipeline con el módulo nuevo; los bindings no cambian.

</details>

**2.** Compila reject-undefined.slang. ¿Por qué falla?

<details>
<summary>Solución</summary>

noSuchValue nunca se declaró. El error local empieza por “error[E30015]: undefined identifier”. Declara un valor o devuelve el literal; nunca uses un módulo rechazado.

</details>

## Recursos

- [Slang getting started](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/01-get-started.html)
- [Vulkan SPIR-V guide](https://docs.vulkan.org/guide/latest/what_is_spirv.html)
- [glslang](https://github.com/KhronosGroup/glslang)
- [SPIR-V Tools](https://github.com/KhronosGroup/SPIRV-Tools)

[Lección anterior](../) · [Lección siguiente](../02-triangle-pipeline/)
