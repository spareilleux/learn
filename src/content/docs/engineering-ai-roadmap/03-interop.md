---
title: "3 - Interop: Rust, C# and experimental languages"
description: "Interop: Rust, C# and experimental languages"
sidebar:
  order: 3
---

## Concept

A versioned schema, units, finite values, errors, limits and deterministic fixtures create a boundary between implementations. [Blood](https://github.com/anomalyco/blood) and [Rattle](https://github.com/anthropics/rattle) are optional experiments; a formal contract proves only its specified property under assumptions.

## Example

Two independent implementations calculate the mean of [1, 2, 3]. The typed contract accepts nonempty finite arrays, returns a number and rejects malformed input.

## Exercise

Write the expected result and two mutations, then explain which guarantee a proof adds beyond tests.

<details>
<summary>Solution</summary>

Mean = 2. Empty input and nonnumeric data must be rejected, not silently replaced. A property such as result between min and max is independent of this one example; proof does not validate the caller's units. Keep Rust/C# authoritative until the adapter passes the contract.

</details>

## Further reading

- [Rust for C#/Java](../../rust-for-csharp-java/)
- [Advanced C#](../../csharp-advanced/)

[Learning journal](../journal/)
