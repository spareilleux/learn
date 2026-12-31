---
title: "4 — Contratos y totalidad"
description: "Contratos y totalidad"
sidebar:
  order: 4
---

## Ejemplo comentado

Este cálculo puro de recursos evita un resultado negativo no representable con su precondición y reconstruye el saldo antiguo mediante su poscondición. Las cláusulas AnTT son proposiciones matemáticas. `#[total]` añade ausencia de pánico y terminación, suponiendo que ningún hilo sufre inanición, en el modelo formal. No descarta agotamiento de pila/montículo ni establece tiempo absoluto o límite de memoria. Las entradas/salidas y validaciones externas se tratan aparte.

```text
#[total]
fn remaining(balance: u8, amount: u8) -> u8
    requires { amount ≤ balance }
    ensures { result + amount ≡ balance }
{
    balance - amount
}
```

Fragmento educativo original, sintaxis revisada frente a fuentes fijadas; NOT_RUN. El pseudocódigo no es Rattle ejecutable.

## Ejercicio

Saldo=30, importe=12, luego importe=31. ¿Cuál se admite? ¿Qué mutación debe fallar?

<details>
<summary>Solución</summary>

12 deja 18; 31 viola el dominio y la frontera debe rechazarlo. Devolver siempre el saldo incumple la poscondición con importe positivo (30,12). Una regla débil `result ≤ balance` no detectaría el fallo.

</details>

## Fuentes primarias

[Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

[Language reference](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/REFERENCE.md)
