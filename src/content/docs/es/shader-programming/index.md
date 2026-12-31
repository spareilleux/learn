---
title: "Programar shaders con Slang, GLSL y Vulkan - Misión"
description: "El curso es para quien conoce programación básica (C#, Java, Rust, Go…) pero nunca escribió un shader. Construye un pequeño estudio de material en diez lecciones: comprende qué ejecuta la GPU, cómo llegan parámetros del anfitrión y cómo probar migración y renderizado. No necesitas servicios de pago ni un motor completo offline. Lee la idea, trabaja el ejemplo y resuelve dos ejercicios antes de abrir soluciones."
sidebar:
  label: Misión
  order: 0
---


## Abre el laboratorio visual antes de escribir código

<img src="../../shader-lab/es/step-3.svg" alt="La misma esfera con color plano, normales, luz difusa y brillo." loading="lazy">

[Laboratorio interactivo (sin instalación)](../../shader-lab/es/)

Prueba: compara la forma básica, las normales y la luz difusa; gira la luz; varía la rugosidad entre 0,1 y 0,9. El contorno debe ser idéntico. La textura solo modifica el color.

*Demostración ilustrativa CPU/navegador. No es una imagen Vulkan nativa, una medición NASA ni un benchmark.*

:::note[Verificación]
Verificado en Windows con Slang 2026.24.2 presente: 24 controles positivos de etapas/bindings/imágenes/local size y un fallo voluntario. GLSL se compiló con frontend GLSL de Slang, no glslangValidator autónomo. Validación SPIR-V autónoma, draws nativos, tiempos, repetición Linux/macOS e integración completa están **por verificar**. Ejercicios numéricos son analíticos, no imágenes medidas. [Código y recibo](https://github.com/spareilleux/learn/tree/main/code/shader-programming).
:::

El curso es para quien conoce programación básica (C#, Java, Rust, Go…) pero nunca escribió un shader. Construye un pequeño estudio de material en diez lecciones: comprende qué ejecuta la GPU, cómo llegan parámetros del anfitrión y cómo probar migración y renderizado. No necesitas servicios de pago ni un motor completo offline. Lee la idea, trabaja el ejemplo y resuelve dos ejercicios antes de abrir soluciones.

## Requisitos

Usa terminal y editor en Windows, Linux/WSL o macOS; instala compilador Slang de su distribución oficial, Python 3 para el comprobador y opcionalmente SDK Vulkan/glslangValidator/spirv-val autónomos. Comprueba capacidades para render nativo. Se necesitan controlador compatible y anfitrión; en macOS consulta MoltenVK. Nada se instala automáticamente.

- [Slang GitHub releases](https://github.com/shader-slang/slang/releases)
- [Vulkan SDK](https://vulkan.lunarg.com/)
- [Python](https://www.python.org/downloads/)
- [MoltenVK](https://github.com/KhronosGroup/MoltenVK)

```sh
slangc -version
python check.py --slangc slangc
```

Usa python3 en Linux/macOS o py -3 en Windows si python no es el nombre del comando. Los argumentos opcionales --glslang y --spirv-val seleccionan herramientas autónomas instaladas.

## Al final sabré

- Explicar pipeline gráfico: vertex, rasterizador, fragmento, attachment y compute.
- Compilar GLSL/Slang a SPIR-V, inspeccionar etapas, interfaces y descriptores.
- Aplicar transformaciones, luz lineal, muestreo y detalle según derivadas.
- Integrar descriptores, pipeline, barreras y vida de recursos en Vulkan.
- Diseñar migración reversible con controles independientes de compilación, ABI, imagen y tiempos GPU.

## Plan

| # | Lección | Objetivo |
|---|---|---|
| 1 | [Tu primer shader](01-first-shader/) | Compilar un shader de fragmentos sin tarjeta gráfica. |
| 2 | [Vértices, fragmentos e interpolación](02-triangle-pipeline/) | Imagina un triángulo: tres invocaciones vertex producen posiciones y colores; el rasterizador crea fragmentos; cada invocación fragment lee valores interpolados. |
| 3 | [Espacios, matrices y normales](03-spaces-and-transforms/) | Una malla empieza en espacio objeto. El anfitrión suministra la transformación modelo/vista/proyección y el shader envía coordenadas clip al rasterizador. |
| 4 | [Texturas, samplers y ABI de descriptores](04-resources-and-abi/) | La aplicación enlaza datos en vez de copiar cada píxel al shader. El shader describe el acceso; Vulkan describe el objeto de memoria y el tipo de descriptor que ocupa la ranura. |
| 5 | [Iluminación, color y materiales físicos](05-light-and-materials/) | La misma piedra cambia entre amanecer y mediodía. La geometría describe la superficie, el albedo la reflectancia difusa y la iluminación lo que llega a la cámara. |
| 6 | [Materiales procedurales, LOD y antialiasing](06-procedural-terrain/) | Un terreno puede parecer rico sin gigabytes de texturas. El detalle material y el relieve geométrico son distintos: una franja de color no se convierte en obstáculo ni roca medida. |
| 7 | [Compute shaders y sincronización](07-compute-and-synchronization/) | Los compute shaders transforman datos sin pasar por el rasterizador gráfico. Un workgroup agrupa invocaciones, cada una con su identificador de dispatch. |
| 8 | [Integrar shaders en Vulkan de forma segura](08-vulkan-integration/) | Un módulo compilado es solo un ingrediente. La aplicación anfitriona posee device, descriptores, layouts, pipeline, attachments, buffers de comandos y sincronización. |
| 9 | [Migrar GLSL a Slang demostrando paridad](09-migration-and-validation/) | Conserva una referencia GLSL legible y porta un material o familia de shaders cada vez. Slang facilita tipos reutilizables, módulos y reflexión, pero no garantiza automáticamente la misma imagen. |
| 10 | [Proyecto final: un material de terreno reproducible](10-terrain-capstone/) | Construye un laboratorio pequeño de material en dos lenguajes shader: distingue malla conocida de material procedural, valida interfaces offline y diseña prueba nativa real sin afirmar que la ejecutaste. |
| - | [Registro](journal/) | |

## Recursos

- [Slang documentation](https://docs.shader-slang.org/en/stable/external/slang/docs/user-guide/01-get-started.html)
- [Khronos Vulkan documentation](https://docs.vulkan.org/)
- [Vulkan registry](https://registry.khronos.org/vulkan/)
- [glslang](https://github.com/KhronosGroup/glslang)
- [SPIR-V Tools](https://github.com/KhronosGroup/SPIRV-Tools)
