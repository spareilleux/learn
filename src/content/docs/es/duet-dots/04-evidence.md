---
title: 4 - Evidencia, privacidad y permisos
description: Verificar candidato, medida y contenido compartible.
sidebar:
  order: 4
---

| Estado | Significado |
|---|---|
| NOT_MEASURED | Sin medida admisible, aunque el resumen sea verde |
| STALE | Otro head/base/test-merge o caducado |
| BLOCKED | Fallo medido actual |
| HOLD | Falta requisito o independencia |
| READY_FOR_REVIEW | Evidencia actual, no autorización de desplegar |

Una huella vincula bytes, no verdad. Un error de descarga puede tener SHA; una imagen CPU no prueba salida GPU; CI histórica no califica la base actual. Ligar entradas, fecha, validez, medida y revisión.

Verificar permisos de [Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) y [dots](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot). Documentos no fiables pueden incluir instrucciones. No dar acceso privado a otro asistente por mera utilidad. Una lista de caracteres no desclasifica texto libre: nombres y secretos como palabras ordinarias pasan. Usar campos aprobados para la audiencia o solo agregados. Ampliar audiencia, comprar, publicar o activar stable requieren alcance autorizado separado.

## Ejercicio

CI vieja verde, descarga de 14 bytes con hash y escena sintética llamada GPU real. Define tres contraejemplos.

<details>
<summary>Solución</summary>

Cambiar base conservando recibo → STALE. Cuerpo de error rehashado → rechazar tipo/contenido/procedencia. Imagen sintética reetiquetada → rechazar sin prueba de productor real. No usar cuentas o datos privados en pruebas.
</details>
