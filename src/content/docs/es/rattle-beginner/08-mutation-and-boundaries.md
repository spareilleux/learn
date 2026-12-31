---
title: "8 — Comparar y atacar el contrato"
description: "Comparar y atacar el contrato"
sidebar:
  order: 8
---

## Ejemplo comentado

Un oráculo finito para saldo e importe de 0..50 tiene 51²=2601 pares, 1326 admitidos (incluida igualdad) y 1275 rechazados. Es exhaustivo para esos valores, no para todos los bytes ni un analizador anfitrión. Compare una implementación independiente con enteros más amplios y barreras explícitas. El mutante que devuelve el saldo intacto incumple la poscondición fuerte con importes positivos admitidos. Ni resultados idénticos ni compilar Rust/C# constituyen una demostración AnTT. Las llamadas externas añaden supuestos de confianza.

Oráculo anfitrión independiente opcional: `code/rattle-beginner/lab/finite_oracle.rs`. En el directorio lab, con Rust ya instalado y autorización, compile `rustc finite_oracle.rs`, ejecute el binario y repita con `--mutant` (en Windows, `finite_oracle.exe`). Esperado: 2601 casos/0 diferencias/salida 0; mutante 1275 diferencias/salida 2. Deducciones analíticas; no se ejecutó el programa.

## Ejercicio

¿Cuántos importes positivos admitidos hay? Añada tres entradas hostiles fuera de la enumeración.

<details>
<summary>Solución</summary>

1326−51=1275. Pruebe texto negativo, un valor no entero y 256. Con un analizador real añada campos duplicados o texto malformado. Separe los recibos de demostración, comparación finita, analizador e integración.

</details>

## Fuentes primarias

[Research release](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md)

[Threat model](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md)
