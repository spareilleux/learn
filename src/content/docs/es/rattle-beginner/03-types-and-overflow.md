---
title: "3 — Aritmética y límites sin signo"
description: "Aritmética y límites sin signo"
sidebar:
  order: 3
---

## Ejemplo comentado

Un entero sin signo `u8` representa 0..255. En Rattle normal el compilador crea una obligación para la aritmética que puede desbordarse en lugar de depender de una comprobación implícita en ejecución. El dialecto Rust difiere. El ejemplo especifica suma matemática, que el cálculo de máquina debe respetar en el dominio permitido. La precondición no comprueba entradas.

```text
#[total]
fn increase(x: u8) -> u8
    requires { x < 255 }
    ensures { result ≡ x + 1 }
{
    x + 1
}
```

Fragmento educativo original, sintaxis revisada frente a fuentes fijadas; NOT_RUN. El pseudocódigo no es Rattle ejecutable.

## Ejercicio

¿Qué ocurre con 254 y 255? ¿Cómo debe tratar 255 un llamador externo?

<details>
<summary>Solución</summary>

254 produce 255. 255 infringe la precondición: el llamador no verificado debe comprobar y rechazar o elegir explícitamente saturación o módulo. `x ≤ 255` es demasiado débil. No se ejecutó ninguna demostración.

</details>

## Fuentes primarias

[Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

[Language reference](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/REFERENCE.md)
