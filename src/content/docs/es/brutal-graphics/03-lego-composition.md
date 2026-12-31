---
title: "Geometría componible: bloques tipo Lego"
sidebar:
  order: 3
---

## Qué aprenderás

Pensar recetas reutilizables, no assets monolíticos. Bloque define límites locales, material, anclajes, parámetros deterministas e identidad de malla. Componer padre/hijo según convención. Rotación y escala no conmutan; ejercicio solo traslación. Tipo Lego describe patrón, no productos ni assets LEGO.

<img src="../../../brutal-graphics-lab/es/03.svg" alt="Esquema original, no captura del motor: Receta → Transform local → Transform padre → Instancia → Malla / proxy" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principio y diseño

Separar ubicación de geometría dependiente de vista: instancias comparten malla, cada una lleva transform y variación de material. IDs semánticos estables entre LOD; cache por receta/versión/parámetros, no nombre. Malla simplificada no autoriza colisión. Distinguir posiciones medidas y detalle procedural.

## Caso público documentado

Evaluación fuente GA BRUTAL describe biblioteca y CLI F# Lego usados por HallSlice y Colossus. Extracción no prueba RTX actual ni despliegue. Renderer Planetary público adaptado de HallSlice. Sin copiar fuente privada ni assets excluidos.

## Miniatura CPU original (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
var pieces=new[]{(localX:2,parentX:10),(localX:-1,parentX:10)};
foreach(var p in pieces) Console.WriteLine(p.localX+p.parentX);
```

Salida analítica esperada, no observada:

```text
12
9
```

## Ejercicio

Padre X=10, offsets 2 y -1: ¿posiciones mundo? ¿Con rotación basta sumar?

<details>
<summary>Solución</summary>

12 y 9. Con rotación transformar posición local por rotación padre antes de traslación; probar punto asimétrico.

</details>

## Fuentes primarias

- [GA BRUTAL source evaluation](https://github.com/GuitarAlchemist/ga-brutal)
- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)
- [BRUTAL upstream framework](https://github.com/ahwootech/BRUTAL)

[Inicio del curso](../) · [Siguiente lección](../04-camera-scope-telemetry/)
