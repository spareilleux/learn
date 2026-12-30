---
title: "3 - Nube, ordenador y QA"
description: "Nube, ordenador y QA"
sidebar:
  order: 3
---

Revisión estática, repetición CPU, comparación GPU y pruebas físicas aportan evidencias distintas. Comprobar disponibilidad real, disco, memoria, revisión exacta, comando y salida. Sin acceso local, continuar trabajos independientes en la nube sin inventar pruebas nativas.

## Una pequeña escala de pruebas

| Nivel | Qué registrar | Límite |
|---|---|---|
| Fuente | Diff exacto, archivo y línea | No ejecutado |
| CPU | Comando, código de salida, caso y resultado | Sin prueba de imagen o física |
| Nativo | Identidad build/recursos, hardware, pose y captura real | No certificación física |
| Restauración | Estado original y nueva captura | Sin promoción automática |

Una prueba nativa necesita un dispositivo disponible; una etiqueta de estado no basta.

## Ejercicio

Una película en la nube es buena, pero la aplicación interactiva no coincide.

<details>
<summary>Solución</summary>

Capturar A/B/A con igual cámara, luz, resolución y GPU. Comparar píxeles y rendimiento; restaurar y comprobar el original. Un render por software no demuestra paridad nativa.

</details>
