---
title: "5 — AnTT y los objetivos de demostración"
description: "AnTT y los objetivos de demostración"
sidebar:
  order: 5
---

## Ejemplo comentado

El compilador genera obligaciones para una función; AnTT verifica los términos que las satisfacen. El registro generado `needs` describe objetivos y los hechos locales indican lo conocido. Un hueco `?` ayuda a explorar un objetivo, pero no lo demuestra. La guía oficial muestra `grind_qf` para ciertos objetivos de igualdad y aritmética y una táctica por defecto en proofs/Lib.antt. Ni táctica ni modelo convierten una proposición falsa en verdadera. Lea los objetivos antes de escribir términos manuales.

## Un pequeño término AnTT

Este fragmento AnTT autónomo usa un tipo como proposición y un término como evidencia. No es una demostración Rattle generada ni un ejecutable verificado. Sustituya `refl` por `?` para ver el objetivo abierto en un proyecto AnTT configurado; la verificación completa final debe rechazar huecos. Los operadores Unicode y espacios son significativos.

```text
from std.Nat use ℕ
from std.Path use ◌≡◌, refl

pub unchanged : (n : ℕ) → n ≡ n
unchanged n = refl
```

**NOT_RUN**

## Ejercicio

Falla una demostración de remaining. ¿Se repara eliminando la poscondición? ¿Qué hechos se necesitan?

<details>
<summary>Solución</summary>

No. La resta es representable porque amount≤balance; hay que demostrar (balance−amount)+amount=balance bajo esa relación. Repare razonamiento o implementación, no el requisito. Hueco o demostración desactivada significa HOLD.

</details>

## Fuentes primarias

[AnTT primer](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/primer.md)

[Language guide](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)
