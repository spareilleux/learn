---
title: "4 - Vulkan, Slang and SPIR-V"
description: "Vulkan, Slang and SPIR-V"
sidebar:
  order: 4
---

## Concept

A host supplies resources and recorded commands; the graphics pipeline executes shaders with a defined interface. [Vulkan](https://docs.vulkan.org/spec/latest/index.html) and [Slang](https://shader-slang.org/slang/user-guide/) make shader entry points and resource layouts explicit. SPIR-V validity, host ABI compatibility and native visual parity are distinct.

## Example

The reference shader expects a uniform buffer at set 0, binding 2. The migrated shader reads binding 3. Both compile.

## Exercise

Explain the failure and specify three distinct checks.

<details>
<summary>Solution</summary>

Check module validity, reflect required descriptor type/binding and matrix layout against the host, then compare actual rendered frames with identical camera and inputs. An asymmetric transform catches transposed matrices; native image parity remains a separate test.

</details>

## Further reading

- [three.js](../../threejs/)

[Learning journal](../journal/)
