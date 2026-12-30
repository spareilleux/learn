---
title: "4 - Vulkan, Slang y SPIR-V"
description: "Vulkan, Slang y SPIR-V"
sidebar:
  order: 4
---

## Concepto

El host suministra recursos y comandos; el pipeline gráfico ejecuta shaders con interfaz definida. [Vulkan](https://docs.vulkan.org/spec/latest/index.html) y [Slang](https://shader-slang.org/slang/user-guide/) explicitan puntos de entrada y disposición de recursos. Validez SPIR-V, ABI del host y paridad visual nativa son distintas.

## Ejemplo

Shader de referencia espera buffer uniforme en set 0, binding 2. El migrado lee binding 3. Ambos compilan.

## Ejercicio

Explique el fallo y especifique tres controles distintos.

<details>
<summary>Solución</summary>

Validar módulo; verificar por reflexión tipo/binding y disposición de matrices frente al host; comparar imágenes realmente renderizadas con igual cámara y entradas. Una transformación asimétrica detecta transposición; paridad nativa se prueba por separado.

</details>

## Lectura adicional

- [three.js](../../threejs/)

[Diario de aprendizaje](../journal/)
