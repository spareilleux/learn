---
title: "1. Primer programa y herramientas"
description: "Leer una función y distinguir cálculo, salida y errores."
sidebar:
  order: 1
---

:::note[Estado de verificación]
Fuentes y comandos [Blood](https://github.com/anomalyco/blood/releases/tag/v0.0.25): **NOT_RUN** en este curso. La sintaxis se contrastó con guías y ejemplos oficiales fijados, no con un compilador local. Resultados esperados y rechazos no son salidas capturadas.
:::

Esta lección adapta el [ejemplo oficial hello.blood](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/skills/blood/examples/hello.blood), Copyright © 2026 Anomaly, bajo la [licencia MIT](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/LICENSE). La licencia completa y la atribución están incluidas con el código (LICENSE-BLOOD.txt y NOTICE.md).

## Concepto

Blood compila archivos .blood. Un paquete agrupa archivos en espacios de nombres; no hay directivas import como en C#. El punto de entrada main usa el servicio Stdio y puede propagar un error de E/S. greeting no necesita servicios: la misma entrada produce la misma cadena.

En un equipo de laboratorio con 0.0.25 ya instalado, comprueba la versión y entra en code/blood-beginner. No ejecutes instaladores en un PC de producción. Son comandos para probar, no una transcripción.

```sh
blood --version
blood check
blood test
blood run
```

## Ejemplo propuesto (NOT_RUN)

`code/blood-beginner/01-first-program.blood`

```text
namespace blood_beginner

pub fn greeting(name: str) -> str {
    "hello, $name"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("${greeting("world")}\n")?
}

test "greeting is pure" {
    assert greeting("Mars") == "hello, Mars"
}
```

## Comportamiento y resultado esperados

Se espera que el programa escriba hello, world y un salto de línea; la prueba separada verifica hello, Mars. Es un resultado esperado, no una salida capturada. La sintaxis y el patrón de servicio proceden del ejemplo oficial.

## Error común

No elimines ? de forma silenciosa porque el programa sea corto: la salida puede fallar. Compilar una prueba no equivale a ejecutarla.

## Ejercicio

¿Qué función calcula sin depender del terminal? ¿Cómo saludar a Mars desde main?

<details>
<summary>Solución</summary>

greeting es el cálculo puro. En main, llama a greeting("Mars"); el servicio y la propagación ? siguen siendo necesarios.

</details>

## Fuentes primarias fijadas

- [Blood v0.0.25](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/README.md)
- [skills/blood/examples/hello.blood](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/skills/blood/examples/hello.blood)
- [docs/guide/packages.md](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/packages.md)
- [Security policy](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md)
