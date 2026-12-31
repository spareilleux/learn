---
title: "Exportar glTF y validar"
sidebar:
  order: 8
---

## Concepto

[Blender](https://docs.blender.org/manual/en/5.0/addons/import_export/scene_gltf2.html) — glTF es formato de intercambio para motores: .gltf JSON puede referenciar buffers e imágenes externos; .glb reúne JSON y datos binarios. Coordenadas diestras, metros y Y arriba; Blender usa Z arriba. Deja convertir al exportador y verifica ejes destino.

<img src="../../../blender-visuals/es-08-gltf.svg" alt="Diagrama didáctico original, no captura: Exportar glTF y validar" loading="lazy">

*Diagrama didáctico original, no captura.*

## Paso a paso

1. Guarda copia nueva.
2. Selecciona marcador y demostrador, File → Export → glTF 2.0.
3. Elige GLB, objetos seleccionados, materiales y animaciones deseados.
4. Conserva .blend.
5. Desde Blender nuevo importa GLB; revisa escala, orientación, normales, materiales, nombre y duración del clip.
6. Usa validador Khronos si disponible; validez no equivale compatibilidad de motor.
7. Conserva avisos y huellas.

## Ejemplo razonado (esperado, no medido)

Un modelo suave puede exportar más vértices: costuras UV, normales discontinuas o fronteras de materiales pueden necesitar atributos distintos. El conteo del editor no necesariamente coincide con accessors glTF.

## Ejercicios

1. ¿Exporta glTF todos los nodos procedurales y restricciones?

<details>
<summary>Solución 1</summary>

No; hornea mapas y acciones compatibles y comprueba ida y vuelta.

</details>

2. Un marcador de 1 m importa a 100 m: ¿qué hacer?

<details>
<summary>Solución 2</summary>

Rechaza candidato, revisa unidades y conversiones; no compenses dos veces.

</details>

## Referencia oficial

- [Exportar glTF y validar](https://docs.blender.org/manual/en/5.0/addons/import_export/scene_gltf2.html)

- [Khronos glTF Validator](https://github.com/KhronosGroup/glTF-Validator)
- [glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)


[Volver a misión](../) · [Lección anterior](../07-animation/) · [Lección siguiente](../09-lod/)
