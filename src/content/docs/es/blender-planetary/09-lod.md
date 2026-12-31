---
title: "Niveles de detalle y presupuesto"
sidebar:
  order: 9
---

## Concepto

[Blender](https://docs.blender.org/manual/en/5.0/modeling/modifiers/generate/decimate.html) — Un LOD es una representación elegida por detalle visible. Decimate reduce complejidad pero puede dañar silueta y articulaciones. El tamaño en pantalla depende del campo visual, no solo distancia. Mantén geometría de colisión y terreno autoritativos separados.

<img src="../../../blender-visuals/es-09-lod.svg" alt="Diagrama didáctico original, no captura: Niveles de detalle y presupuesto" loading="lazy">

*Diagrama didáctico original, no captura.*

## Paso a paso

1. Duplica una roca didáctica estática: parte de Icosphere, mueve varios vértices y guarda LOD0.
2. Duplica LOD1 con Decimate Collapse ratio 0.5; duplica LOD2 desde LOD0 ratio 0.2 (no acumulados).
3. Compara alambre y silueta con cámaras cercanas/lejos idénticas, cuenta triángulos evaluados, exporta tras revisión.
4. Revisa UV y normales.
5. Prueba zoom: el telescopio revela defectos de malla lejana.

## Ejemplo razonado (esperado, no medido)

Altura 1080 y FOV vertical 60°: f≈935 píxeles. Detalle de 0,5 m a profundidad 20 m proyecta 935×0,5/20≈23,4 px cerca eje óptico; a 40 m ≈11,7 px. Aproximación estenopeica ilustrativa, no medición de rendimiento.

## Ejercicios

1. ¿Al ampliar una roca distante puede necesitar LOD alto?

<details>
<summary>Solución 1</summary>

Sí: FOV menor aumenta huella proyectada.

</details>

2. ¿Por qué no diezmar terreno medido en su archivo original?

<details>
<summary>Solución 2</summary>

Conserva geometría medida; deriva copia visual controlada independientemente.

</details>

## Referencia oficial

- [Niveles de detalle y presupuesto](https://docs.blender.org/manual/en/5.0/modeling/modifiers/generate/decimate.html)


[Volver a misión](../) · [Lección anterior](../08-gltf/) · [Lección siguiente](../10-quality/)
