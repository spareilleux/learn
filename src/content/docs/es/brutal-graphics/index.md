---
title: "BRUTAL para desarrolladores gráficos"
description: "Construir tu pila de render Vulkan en C#"
sidebar:
  order: 0
---

Misión: diseñar una aplicación de terreno, desde propiedad de recursos hasta investigación gráfica reproducible. Cada lección parte de técnica pública real, explica límites, muestra esquema original y pequeño programa C# sintético, luego ejercicio. Proyecto final diseña ensayo híbrido; no es función ya entregada.

<img src="../../brutal-graphics-lab/es/01.svg" alt="BRUTAL para desarrolladores gráficos" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Lo que enseña la evidencia

Importador público Planetary usa tesela pequeña y vecina sur; Gavarnie público separa terreno medido y aspecto ilustrativo. Render bonito, geometría válida, autoridad colisión y tiempo GPU son evidencias distintas. Entender vida de recursos, procedencia, LOD, óptica, luz y A/B/A antes de investigación híbrida.

:::note[Estado de verificación]
Curso SOURCE_READ / NOT_RUN: ocho miniaturas C# CPU originales con salida esperada calculada a mano; no se ejecutó BRUTAL, dispositivo Vulkan, compilador shader, GPU nativa, modelo IA, Blood/Rattle ni benchmark. Esquemas ilustrativos, no capturas. Documentación pública enlazada, distinta de implementación.
:::

## Prerrequisitos

Bases C#, vectores, matrices, gráficos elementales. Empezar por C# si hace falta; Slang/GLSL y Gaussian splatting tienen cursos visuales propios. README BRUTAL oficial describe .NET 10 y Vulkan 1.3; apps públicas Planetary/Earth usan .NET 11. Usar SDK y versión de paquete/muestra revisadas, sin asumir builds privados iguales.

Cursos relacionados: [C# principiante](../csharp-beginner/), [Shaders](../shader-programming/), [Gaussian splatting](../gaussian-splatting/).

## Plan del curso

| # | Plan del curso |
| --- | --- |
| 1 | [Framework, motor y propietario de frame](01-framework-and-frame/) |
| 2 | [Importación de assets y convenciones de malla](02-meshes-and-assets/) |
| 3 | [Geometría componible: bloques tipo Lego](03-lego-composition/) |
| 4 | [Cámara, visor óptico y telemetría](04-camera-scope-telemetry/) |
| 5 | [Teselas de terreno, LOD y streaming](05-terrain-lod-streaming/) |
| 6 | [Materiales, sombras y atmósfera](06-materials-shadows/) |
| 7 | [Perfilado GPU y diagnóstico reproducible](07-gpu-diagnostics/) |
| 8 | [Mallas, Gaussian splats y proyecto de investigación](08-hybrid-capstone/) |

[Diario de progreso](journal/)

## Fuente y derechos

BRUTAL copyright (c) 2024 Ahwoo Limited. Consultar BRUTAL License v1.0 basada en MIT, no afirmar MIT exclusiva ni aprobación OSI. Distribuir producto exige revisar licencia exacta, logo, notices y términos terceros. Curso contiene texto, esquemas y ejercicios C# originales, sin SDK BRUTAL, binarios, logo, código copiado, modelos ni mapas. Repositorio visible no autoriza redistribuir assets; Earth Expeditions indica sin licencia elegida para código propio.

- [BRUTAL upstream source](https://github.com/ahwootech/BRUTAL) · [License](https://github.com/ahwootech/BRUTAL/blob/main/LICENSE.txt) · [NOTICE](https://github.com/ahwootech/BRUTAL/blob/main/NOTICE.txt)
- [Planetary third-party notices](https://github.com/GuitarAlchemist/planetary-expeditions/blob/main/THIRD_PARTY.md) · [Earth third-party notices](https://github.com/GuitarAlchemist/earth-expeditions/blob/main/THIRD_PARTY.md)
- [Original course source](https://github.com/spareilleux/learn/tree/main/code/brutal-graphics) (once published).

- [Diario del proyecto Planetary](../planetary-expeditions/journal/)
