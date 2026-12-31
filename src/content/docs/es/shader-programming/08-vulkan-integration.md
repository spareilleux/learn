---
title: "Integrar shaders en Vulkan de forma segura"
description: "Un módulo compilado es solo un ingrediente. La aplicación anfitriona posee device, descriptores, layouts, pipeline, attachments, buffers de comandos y sincronización."
sidebar:
  order: 8
---


## El trabajo del host y la GPU

<img src="../../../shader-lab/es/step-5.svg" alt="Los datos atraviesan el shader vertex, el rasterizador y el shader fragment hasta la imagen." loading="lazy">

Un archivo compilado no es una imagen. Los enlaces del host y las etapas GPU tienen responsabilidades distintas.

*Demostración ilustrativa CPU/navegador. No es una imagen Vulkan nativa, una medición NASA ni un benchmark.*

[Laboratorio interactivo (sin instalación)](../../../shader-lab/es/)

Un módulo compilado es solo un ingrediente. La aplicación anfitriona posee device, descriptores, layouts, pipeline, attachments, buffers de comandos y sincronización.

## La idea

Sigue este orden en una aplicación Vulkan real: (1) elige device/queue/features; (2) imágenes/búferes, memoria, vistas/sampler; (3) layouts de descriptores y pipeline; (4) compila y refleja, crea módulos y pipeline compatibles con formatos de attachments, muestras y layout de vértices; (5) graba, viewport/scissor, bind, draw o dispatch; (6) sincroniza, envía y presenta/lee; (7) retira recursos antiguos tras su último uso GPU. Valida todos los errores. Es ejercicio de integración, no anfitrión Vulkan completo ejecutable.

## Ejemplo explicado

Para el shader imagen/sampler separados, crea dos bindings de descriptorCount=1, stageFlags=FRAGMENT; usa índice set 1 en el pipeline layout (set 0 puede estar vacío). Haz legible la imagen cargada mediante dependencia transfer-write→fragment-read y layouts adecuados antes de muestrear. El pipeline incluye vertex input, assembly, multisampling, depth/stencil y blending. Ante fallo de creación conserva el pipeline antiguo y libera nuevas asignaciones parciales en orden de dependencias; no destruyas recursos usados por comandos en vuelo.

```text
create resources -> descriptor layouts -> pipeline layout -> shader modules
create graphics pipeline -> record -> submit -> fence/present
retire old resources after the last GPU use
```

## Verificación

Alcance: compilación offline y controles ABI estructurales, ninguna ejecución GPU nativa. Los comandos parten de code/shader-programming.

```sh
python check.py --slangc slangc
```

## Ejercicios

**1.** ¿Cuándo destruir el pipeline anterior tras recarga?

<details>
<summary>Solución</summary>

Tras retirar o descartar correctamente command buffers que lo referencian y completar trabajos GPU enviados; usa el ciclo fence/propietario exacto. Compilar el nuevo pipeline no autoriza destrucción.

</details>

**2.** El shader pide un array 2D y el anfitrión crea vista 2D simple. ¿Cambiar número de descriptores lo arregla?

<details>
<summary>Solución</summary>

No. Dimensión de vista y capas deben coincidir con recurso declarado. Corrige vista/recurso y verifica reflexión y validación nativa.

</details>

## Recursos

- [Vulkan tutorial](https://docs.vulkan.org/tutorial/latest/03_Drawing_a_triangle/02_Graphics_pipeline_basics/01_Shader_modules.html)
- [Descriptor sets](https://docs.vulkan.org/guide/latest/mapping_data_to_shaders.html)
- [Synchronization](https://docs.vulkan.org/guide/latest/synchronization_examples.html)

[Lección anterior](../07-compute-and-synchronization/) · [Lección siguiente](../09-migration-and-validation/)
