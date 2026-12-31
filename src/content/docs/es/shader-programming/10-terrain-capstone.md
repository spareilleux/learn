---
title: "Proyecto final: un material de terreno reproducible"
description: "Construye un laboratorio pequeño de material en dos lenguajes shader: distingue malla conocida de material procedural, valida interfaces offline y diseña prueba nativa real sin afirmar que la ejecutaste."
sidebar:
  order: 10
---

Construye un laboratorio pequeño de material en dos lenguajes shader: distingue malla conocida de material procedural, valida interfaces offline y diseña prueba nativa real sin afirmar que la ejecutaste.

## La idea

Fase 1: compila vertex UV y fragmento terreno en ambos lenguajes. Registra versión, hashes y reflexión. Fase 2: define plano de prueba con UV conocidas, cámara y luz fijas, destino lineal, exposición fija, sin azar. Fase 3: integra en anfitrión existente con flag ON/OFF independiente. Fase 4: visualiza referencia, migración y retorno y compara iguales condiciones. Fase 5: mejora solo si números e imágenes concuerdan; sin promoción automática ni reconstrucción de terreno no observado. Separa procedencia: geometría levantada, paleta artística, grano procedural; nada sustituye física.

## Ejemplo explicado

Rúbrica: 1) todos casos offline pasan y negativo se rechaza, 2) recursos coinciden con ficha ABI independiente y validación runtime, 3) A y A restaurado iguales si deterministas; compara B con tolerancias de píxeles y región predeclaradas, 4) rendimiento con timestamps GPU reales (calentamiento, misma pose, sin captura) y p95, 5) vuelta segura sin pérdida de recursos/estado, 6) procedencia y límites explícitos. 4K = 8.294.400 píxeles; 60 Hz = 16,67 ms/frame, no promesa para cualquier dispositivo. Objetivo ilustrativo: p95 base 16,1 ms y +0,5 ms suman 16,6 ms, bajo 16,67 ms pero hay que medir realmente.

```text
A: baseline, exact mesh and camera
B: same mesh and camera, candidate material only
C: restored baseline
PASS only if identity, ABI, locality, visual quality, timing and return all pass
```

## Verificación

Alcance: compilación offline y controles ABI estructurales, ninguna ejecución GPU nativa. Los comandos parten de code/shader-programming.

```sh
python check.py --slangc slangc
```

## Ejercicios

**1.** Diseña una prueba negativa de tu migración.

<details>
<summary>Solución</summary>

Cambia adrede set/binding o 2D hacia array 2D en copia aislada. La verificación independiente debe rechazar antes de draw/dispatch; nunca uses descriptor inválido en escena real. Restaura el original exacto.

</details>

**2.** ¿Qué veredicto si compilación y ABI pasan, pero no hay captura GPU nativa?

<details>
<summary>Solución</summary>

Compilación/ABI offline PASS; imagen nativa, calidad, rendimiento y entrega HOLD/NOT_RUN. Publica código y recibos acotados, no un frame ficticio.

</details>

## Recursos

- [Vulkan shader interfaces](https://docs.vulkan.org/spec/latest/chapters/interfaces.html)
- [GPU timestamp queries](https://docs.vulkan.org/samples/latest/samples/api/timestamp_queries/README.html)
- [SPIR-V tools](https://github.com/KhronosGroup/SPIRV-Tools)

[Lección anterior](../09-migration-and-validation/) · [Lección siguiente](../journal/)
