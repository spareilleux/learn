---
title: "1 — ¿Por qué escribir demostraciones?"
description: "¿Por qué escribir demostraciones?"
sidebar:
  order: 1
---

## Ejemplo comentado

Una prueba de software elige entradas. Una demostración establece una proposición para todas las entradas que cumplen sus hipótesis, dentro del modelo formal. Ninguna garantiza que la proposición exprese la regla real. Para una función que devuelve el menor de dos bytes, probar f(2,7)=2 y f(9,3)=3 da dos observaciones. El contrato `result ≤ a × result ≤ b` permite devolver siempre cero. Hace falta reforzar la especificación.

## Ejercicio

¿Cumple f(a,b)=0 las desigualdades? ¿Qué condición adicional lo excluye?

<details>
<summary>Solución</summary>

Sí, los bytes son no negativos. Exija que el resultado sea una entrada: añada `(result ≡ a ⊎ result ≡ b)`. Para a=2,b=7, cero muestra la debilidad del contrato anterior. El hardware y la intención quedan fuera de la proposición.

</details>

## Fuentes primarias

[Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

[Language reference](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/REFERENCE.md)
