---
title: "Compute shaders y sincronización"
description: "Los compute shaders transforman datos sin pasar por el rasterizador gráfico. Un workgroup agrupa invocaciones, cada una con su identificador de dispatch."
sidebar:
  order: 7
---

Los compute shaders transforman datos sin pasar por el rasterizador gráfico. Un workgroup agrupa invocaciones, cada una con su identificador de dispatch.

## La idea

El ejemplo tiene 64 invocaciones por grupo. El anfitrión reserva count floats en ambos búferes, configura descriptores, enlaza pipeline compute y lanza ceil(count/64) grupos. El último puede exceder; la guarda evita accesos fuera de límites. Antes de leer destino desde otro shader o la CPU, haz disponibles y visibles las escrituras mediante la dependencia adecuada. Un fence prueba ejecución/vida de una sumisión; no describe por sí solo todos los riesgos de memoria shader.

## Ejemplo explicado

Para [1,-2,3.5] y count=3, el cálculo CPU predice [2,-4,7]. Lanza un grupo de 64; 61 invocaciones salen sin acceso. Para count=130, tres grupos (192); 62 salen. Ambos lenguajes compilaron y SPIR-V indicó LocalSize (64,1,1); no se efectuó dispatch GPU. Para prueba GPU hacia CPU, usa lectura de retorno visible al anfitrión y reglas correctas de coherencia.

### `double.slang`

```hlsl
struct Params { uint count; };
[[vk::binding(0,0)]] ConstantBuffer<Params> params;
[[vk::binding(1,0)]] StructuredBuffer<float> source;
[[vk::binding(2,0)]] RWStructuredBuffer<float> destination;
[shader("compute")]
[numthreads(64,1,1)]
void main(uint3 id : SV_DispatchThreadID) {
    if(id.x < params.count)
        destination[id.x] = source[id.x] * 2.0;
}
```

### `double.comp`

```glsl
#version 450
layout(local_size_x=64) in;
layout(set=0,binding=0,std140) uniform Params { uint count; } params;
layout(set=0,binding=1,std430) readonly buffer Source {float values[];} source;
layout(set=0,binding=2,std430) writeonly buffer Destination {float values[];} destination;
void main() {
    uint id=gl_GlobalInvocationID.x;
    if(id<params.count) destination.values[id]=source.values[id]*2.0;
}
```

## Verificación

Alcance: compilación offline y controles ABI estructurales, ninguna ejecución GPU nativa. Los comandos parten de code/shader-programming.

Los ejecutables están en PATH. El comando glslangValidator autónomo está por verificar. Usa el comprobador para reproducir la ruta frontend Slang/GLSL probada.

```sh
slangc examples/double.slang -entry main -stage compute -target spirv -I examples -o double.spv
glslangValidator -V --target-env vulkan1.2 examples/double.comp -o double.comp.spv
python check.py --slangc slangc
```

## Ejercicios

**1.** Para count=128, ¿cuántos grupos e invocaciones extra?

<details>
<summary>Solución</summary>

2 grupos, 128 invocaciones, ninguna extra. Mantén la guarda porque count puede cambiar.

</details>

**2.** Un fragmento lee destino tras compute. ¿Basta el orden de sumisión?

<details>
<summary>Solución</summary>

No. En la misma cola, una dependencia synchronization2 COMPUTE_SHADER/SHADER_STORAGE_WRITE hacia FRAGMENT_SHADER/SHADER_STORAGE_READ (y rango correcto) expresa ejecución y visibilidad. Colas distintas requieren semáforos y reglas de propiedad.

</details>

## Recursos

- [Vulkan synchronization examples](https://docs.vulkan.org/guide/latest/synchronization_examples.html)
- [Vulkan shader guide](https://docs.vulkan.org/guide/latest/what_is_spirv.html)

[Lección anterior](../06-procedural-terrain/) · [Lección siguiente](../08-vulkan-integration/)
