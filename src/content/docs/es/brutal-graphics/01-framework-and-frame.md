---
title: "Framework, motor y propietario de frame"
sidebar:
  order: 1
---

## Qué aprenderás

BRUTAL aporta interop nativa, matemáticas, memoria, concurrencia y bindings Vulkan. No proporciona renderer general, grafo de escena ni editor. La aplicación decide estado, pipelines y vida de recursos. Vulkan exige superficie/dispositivo, cola, swapchain, vistas, profundidad y pipelines explícitos. Elegir capacidades primero.

<img src="../../../brutal-graphics-lab/es/01.svg" alt="Esquema original, no captura del motor: Entrada → Instantánea → Adquirir / esperar → Grabar → Enviar / presentar" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principio y diseño

Congelar estado, adquirir imagen, esperar slot ocupado, preparar, grabar, enviar y presentar. Índice de imagen y slot difieren. Una fence permite reutilización al terminar; semáforos acquire/present y barreras son dependencias separadas. La miniatura modela retiro, no Vulkan.

## Caso público documentado

Ejemplos oficiales muestran ventana y triángulo. Escena sintética pública Planetary cambia Sol/marca sin mover cámara; edición inválida conserva estado válido. Compilar no demuestra ejecución.

## Miniatura CPU original (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
var submitted = new[]{10,11};
var completed = new[]{10,9};
for(int i=0;i<submitted.Length;i++)
    Console.WriteLine(completed[i]>=submitted[i]?"reuse":"wait");
```

Salida analítica esperada, no observada:

```text
reuse
wait
```

## Ejercicio

¿Qué slot reutilizar? ¿Si ambos terminan basta para presentar?

<details>
<summary>Solución</summary>

Solo slot 0. Ambos se liberan al terminar, pero aún hacen falta semáforos, adquisición y validación Vulkan.

</details>

## Fuentes primarias

- [BRUTAL upstream framework](https://github.com/ahwootech/BRUTAL)
- [BRUTAL samples](https://github.com/ahwootech/BRUTAL/blob/main/samples/README.md)
- [Khronos Vulkan swapchain tutorial](https://docs.vulkan.org/tutorial/latest/03_Drawing_a_triangle/01_Presentation/01_Swap_chain.html)

[BRUTAL upstream licence](https://github.com/ahwootech/BRUTAL/blob/main/LICENSE.txt) · [NOTICE](https://github.com/ahwootech/BRUTAL/blob/main/NOTICE.txt).

[Inicio del curso](../) · [Siguiente lección](../02-meshes-and-assets/)
