---
title: "Revisión de recursos reproducible"
sidebar:
  order: 10
---

## Concepto

[Blender](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) — El objetivo es calidad, no solo una imagen bonita. Autoridad de recurso incluye fuente, derechos y versión; apariencia, colisión/física y rendimiento son pruebas distintas. El filme histórico de Marte de Planetary muestra render Vulkan real solo cámara; no prueba que Blender hiciera cada recurso, jugabilidad actual o movimiento físico. Las nueve vistas de Gavarnie fueron estudio de render software histórico, no RTX nativo. El curso enseña flujo original análogo sin extraer modelos del proyecto.

<img src="../../../blender-visuals/es-10-quality.svg" alt="Diagrama didáctico original, no captura: Revisión de recursos reproducible" loading="lazy">

*Diagrama didáctico original, no captura.*

## Paso a paso

1. Crea ficha de entrega: fuente (.blend), exportación (.glb), versión Blender, autor/licencia, unidades/ejes, LOD, nombres de clips y huella.
2. Fija cámara, luz y resolución; compara A/B cerca, lejos y con zoom.
3. Anota tamaño, triángulos, memoria de carga y tiempos solo si se midieron.
4. Marca prueba ausente NOT_RUN; revisor independiente acepta o rechaza por alcance.
5. Conserva original y retorno.
6. En el proyecto, compara luego geometría Blender con materiales procedurales Slang/Vulkan de BRUTAL; Blender solo no demuestra compatibilidad nativa.

## Ejemplo razonado (esperado, no medido)

Pasar de 12 MiB a 6 MiB reduce tamaño 50 %, sin prueba de ahorro VRAM ni paridad visual. Separa evidencias.

## Ejercicios

1. Una imagen más bonita pero zoom y animación rotos: ¿aceptar?

<details>
<summary>Solución 1</summary>

No si zoom y animación son requisitos; conserva recurso anterior.

</details>

2. ¿Qué demuestra filme histórico solo cámara?

<details>
<summary>Solución 2</summary>

Solo apariencia renderizada y observada por cámara para esa configuración exacta, no rendimiento interactivo, locomoción ni ciencia.

</details>

## Nuestro flujo real

El [experimento público de reconstrucción de terreno en Blender](https://github.com/GuitarAlchemist/planetary-expeditions/blob/71c99e909db11be0bbab85086080ae379a1150c3/experiments/photo-decomposition/proto-sol3-render-blender.py) crea malla editable usando muestras, cámara aproximadamente calibrada, luz ilustrativa y material neutro. Lee el código: distingue datos cámara/malla de iluminación supuesta. El [experimento de robots ficticios](https://github.com/GuitarAlchemist/planetary-expeditions/blob/71c99e909db11be0bbab85086080ae379a1150c3/experiments/fictional-robots/README.md) documenta autoría de piezas y conversión evaluada para el motor. Dos procesos distintos, misma necesidad de procedencia y revisión independiente. Fuentes públicas fijadas leídas, no ejecutadas para este curso.

## Referencia oficial

- [Revisión de recursos reproducible](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)


[Ver demostraciones reales del proyecto (capturas históricas con créditos y alcance propios)](../../demos/)

[Volver a misión](../) · [Lección anterior](../09-lod/) · [Diario](../journal/)
