---
title: "Importación de assets y convenciones de malla"
sidebar:
  order: 2
---

## Qué aprenderás

Importador glTF/GLB lee nodos, buffers, accessors, atributos, índices, materiales, texturas y animaciones opcionales. glTF usa coordenadas diestras Y arriba en metros; convertir cm externos explícitamente, no duplicar conversión. Una reflexión invierte winding. Respetar orden de transformación padre/hijo.

<img src="../../../brutal-graphics-lab/es/02.svg" alt="Esquema original, no captura del motor: Metadatos → Ejes / unidades → Validar índices → Upload GPU → Retiro" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principio y diseño

Validar posiciones finitas, índices, stride, materiales, jerarquía, animación y extensiones antes de asignar GPU. Hash y límites inmutables. Staging a buffers GPU, retiro al terminar. Decodificar colores sRGB a lineal; normales/metal/rugosidad son datos. Rechazar extensiones no soportadas.

## Caso público documentado

BRUTAL ofrece glTF y utilidades de malla en paquetes separados. Repositorio Planetary público excluye modelos rover, terreno e imágenes. Derechos CAD/textura son independientes del acceso a código; datos inventados.

## Miniatura CPU original (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
var centimetres=new[]{0,100,200};
var indices=new[]{0,1,2};
Console.WriteLine(centimetres[2]/100);
Console.WriteLine(indices.All(i=>i>=0 && i<centimetres.Length));
```

Salida analítica esperada, no observada:

```text
2
True
```

## Ejercicio

Cambiar último índice a 3. ¿Por qué rechazar? ¿Si ya son metros?

<details>
<summary>Solución</summary>

3 fuera de [0,2]. Rechazar antes del upload. Metros usan factor 1; validar material y jerarquía aparte.

</details>

## Fuentes primarias

- [BRUTAL upstream framework](https://github.com/ahwootech/BRUTAL)
- [Khronos glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)

[Inicio del curso](../) · [Siguiente lección](../03-lego-composition/)
