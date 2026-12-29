---
title: 5 - Mini-fábrica y arnés
description: Ejecutar un reductor sin autoridad de pruebas, deduplicación y decisiones.
sidebar:
  order: 5
---

El arnés no es solo CI: vuelve cada transición inspeccionable. Plan de resultados, cola de mandatos, recibos inmutables, pruebas independientes y proyección de lectura pueden bastar. Base de datos o grafo cuando el volumen lo justifica.

[Código del laboratorio](https://github.com/spareilleux/learn/tree/main/code/duet-dots) con [node:test](https://nodejs.org/api/test.html) y biblioteca estándar. Desde raíz del repositorio:

~~~sh
node --test code/duet-dots/lab.test.mjs
~~~

Windows 27-12-2026: 18 tests, 18 pasaron, 0 fallos. Linux/macOS por verificar. Sin modelo/API/servicio/proceso agente. Compara head/base/merge, caducidad y revisor, ACK una vez por huella, proyecta solo recuentos. Autoridad NONE_READ_ONLY.

Las cadenas de productor y revisor son valores ficticios, no identidades autenticadas. Un arnés en producción debe autenticar actores, vincular bytes reales y política de confianza, e imponer permisos fuera del reductor.

## Ejercicio A

Quitar comparación de base temporalmente en una copia. Ejecutar, restaurar y repetir.

<details>
<summary>Solución</summary>

"changed base -> stale" falla antes de restaurar la barrera. Después, se califica solo la tupla exacta.
</details>

## Ejercicio B

Planifica tres vías y un humano quiere aprobar un fallo medido.

<details>
<summary>Solución</summary>

Un propietario y outcome por vía, dependencias y recibo por transición. Mantener fallo en cola técnica. Solo decisiones elegibles a bandeja humana. Vista móvil solo agregados/autoridad. Promoción a estable y evidencia de rollback separadas.
</details>
