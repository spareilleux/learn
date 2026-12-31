---
title: "Asset import and mesh conventions"
sidebar:
  order: 2
---

## What you will learn

A glTF/GLB importer reads nodes, buffers, accessors, attributes, indices, materials, textures and optional animations. glTF uses right-handed Y-up coordinates in metres; convert external centimetre data explicitly, not compliant glTF twice. A reflection can reverse winding. Parent and child transforms retain their order.

<img src="../../brutal-graphics-lab/en/02.svg" alt="Original diagram, not engine screenshot: Source metadata → Axes / units → Validate indices → GPU upload → Retire" width="1120" height="420" loading="lazy" style="width: 100%; height: auto;">

## Principle and design

Validate finite positions, index bounds, stride, materials, node hierarchy, animation and extensions before GPU allocation. Keep immutable source hash and bounding box. Stage data and upload to device-local buffers; retire after GPU completion. Decode sRGB colour textures to linear; normals/metal/roughness are data. Unsupported extensions fail closed.

## Public project case

BRUTAL glTF and mesh utilities are separate packages. The Planetary public repository intentionally excludes rover models, terrain and imagery. CAD/texture rights are independent of source access; this course uses invented data.

## Original CPU miniature (NOT_RUN)

```csharp
// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
var centimetres=new[]{0,100,200};
var indices=new[]{0,1,2};
Console.WriteLine(centimetres[2]/100);
Console.WriteLine(indices.All(i=>i>=0 && i<centimetres.Length));
```

Expected analytical output, not observed:

```text
2
True
```

## Exercise

Set last index to 3. Why refuse? If units already metres?

<details>
<summary>Solution</summary>

3 falls outside [0,2]. Refuse before upload. Existing metres need scale 1; material and hierarchy have separate checks.

</details>

## Primary sources

- [BRUTAL upstream framework](https://github.com/ahwootech/BRUTAL)
- [Khronos glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
- [Planetary Expeditions public source](https://github.com/GuitarAlchemist/planetary-expeditions)

[Course start](../) · [Next lesson](../03-lego-composition/)
