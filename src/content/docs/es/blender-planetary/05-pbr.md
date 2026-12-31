---
title: "Materiales y PBR"
sidebar:
  order: 5
---

## Concepto

[Blender](https://docs.blender.org/manual/en/5.0/render/shader_nodes/shader/principled.html) — El renderizado físicamente basado modela interacción de luz y superficie. Base Color no es iluminación horneada; Metallic separa respuestas dieléctrica y metálica; Roughness controla anchura de reflejos. Un mapa normal tangente cambia orientación aparente, no silueta.

<img src="../../../blender-visuals/es-05-pbr.svg" alt="Diagrama didáctico original, no captura: Materiales y PBR" loading="lazy">

*Diagrama didáctico original, no captura.*

## Paso a paso

1. En Shading crea dos materiales Principled BSDF.
2. Pintura polvorienta: Metallic 0, Roughness 0,8; metal desnudo: Metallic 1, Roughness 0,25.
3. Mantén la luz y compara reflejos.
4. Conecta Image Texture a Base Color en sRGB para color; datos de rugosidad, metal y normales en Non-Color.
5. Conecta textura normal mediante Normal Map.
6. Los nodos procedurales pueden requerir horneado para glTF; no todos los shaders Blender se transfieren.

## Ejemplo razonado (esperado, no medido)

Valores didácticos, no materiales medidos. En textura metálico-rugosidad glTF estándar, G codifica rugosidad y B metal, datos lineales.

## Ejercicios

1. ¿Qué material da un reflejo más ancho con igual luz?

<details>
<summary>Solución 1</summary>

El de mayor rugosidad, todo lo demás igual.

</details>

2. ¿Un mapa normal sustituye geometría y colisiones?

<details>
<summary>Solución 2</summary>

No, solo altera la normal de sombreado.

</details>

## Nuestro flujo real

El [código público del horneado Jezero](https://github.com/GuitarAlchemist/planetary-expeditions/blob/71c99e909db11be0bbab85086080ae379a1150c3/experiments/jezero-pilot/bake/bake-jezero-soil.py) usa ruido Blender, semilla fija, niveles mip y salidas separadas color/datos. Las [notas Body-PBR](https://github.com/GuitarAlchemist/planetary-expeditions/blob/71c99e909db11be0bbab85086080ae379a1150c3/experiments/body-pbr/README.md) describen horneado sin conexión y comprobaciones contra el GLB fuente exacto, estado HOLD, datos brutos locales. Autoría Blender y shader Vulkan son etapas distintas. No descargues modelos NASA para el ejercicio.

## Referencia oficial

- [Materiales y PBR](https://docs.blender.org/manual/en/5.0/render/shader_nodes/shader/principled.html)


[Volver a misión](../) · [Lección anterior](../04-uv/) · [Lección siguiente](../06-rig/)
