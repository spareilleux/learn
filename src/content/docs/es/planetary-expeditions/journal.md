---
title: "Diario del proyecto"
sidebar:
  order: 5
---

## Progreso

- [x] Hito público del terreno de Jezero
- [x] Código documentado de demostraciones regionales y robóticas
- [x] Medios históricos de Marte y Tierra seleccionados tras revisar derechos
- [ ] Cualificación de mundos interactivos, robótica y cadena de investigación
- [ ] Validación nativa y científica independiente de variantes

## 2026-12-20 — Del renderizador al lugar

**Pregunta:** ¿puede un relieve real volverse explorable? **Método:** importar HiRISE, coordenadas locales, cruce de tesela y comprobación de datos ausentes. **Resultado:** el [hito Jezero](https://github.com/GuitarAlchemist/planetary-expeditions/commit/dad91bd99db3526300945b3837d0615024fa99f1) documenta terreno Vulkan y control NoData etiquetado; la [compilación desde fuentes GLSL](https://github.com/GuitarAlchemist/planetary-expeditions/commit/e74d3a3f14a261e5d8b97b3f2253350786c1d95a) se separó ese día. **Aprendizaje:** credibilidad comienza por coordenadas y datos. **Siguiente:** terreno adyacente, cámara, calidad visual.

<figure>
<video controls playsinline preload="none" poster="../../../demos/planetary/journal/jezero-before-after-20261229-poster.jpg" aria-label="Lugar de aterrizaje de Jezero, primero dividido en dos con el suelo antiguo a la izquierda y el nuevo a la derecha, luego un paseo lento entre piedras." width="1280" height="720" style="width: 100%; height: auto;"><source src="../../../demos/planetary/journal/jezero-before-after-20261229.mp4" type="video/mp4" /></video>
<figcaption>Jezero, renderizado el 29 de diciembre: nueve días después de esta entrada, no en su fecha. <em>Avant</em> es antes y <em>Après</em> después de una revisión del suelo. El relieve está medido a 1 m; cada piedra, onda y grano es inventado. 21 s, sin sonido, render por software.</figcaption>
</figure>

[Fuentes, derechos y parte inventada](../../../demos/planetary/journal/CREDITS.md).

## 2026-12-25 — Regiones y experimentación robótica

**Pregunta:** ¿pueden terrenos y código de demostración robótica compartir el método? **Método:** cambios regionales y de vehículos con estado de pruebas explícito. **Resultado:** la [integración pública #17](https://github.com/GuitarAlchemist/planetary-expeditions/commit/4377547874f2aff551d24a58f05a22a971f4bf2b) registra funciones y NOT_MEASURED para dependencias opcionales ausentes. Historial de código, no cualificación física. **Aprendizaje:** locomoción, gráficos y rendimiento necesitan evidencias separadas. **Siguiente:** pruebas simuladas aisladas de misión y retorno.

<figure>
<img src="../../../demos/planetary/journal/jezero-public-code-20261225.jpg" alt="Perseverance, gris, y un pequeño Ingenuity en una llanura marrón y lisa, sin piedras, bajo un cielo beige." width="1280" height="718" loading="lazy" style="width: 100%; height: auto;" />
<figcaption>Lo que dibuja por defecto el código público del 25 de diciembre, ejecutado de nuevo el 29 de diciembre: los modelos Perseverance e Ingenuity de la NASA sobre un suelo medido, todavía desnudo.</figcaption>
</figure>

<figure>
<video controls playsinline preload="none" poster="../../../demos/planetary/journal/viking2-walk-20261229-poster.jpg" aria-label="Movimiento lento de cámara entre grandes bloques en el sitio de Viking 2, en Utopia Planitia." width="1280" height="720" style="width: 100%; height: auto;"><source src="../../../demos/planetary/journal/viking2-walk-20261229.mp4" type="video/mp4" /></video>
<figcaption>Otra región con el mismo método, renderizada el 29 de diciembre: Viking 2, Utopia Planitia. El relieve está medido y los bloques grandes se colocan según imágenes orbitales; las piedras pequeñas y los colores son inventados. 15 s, sin sonido, solo cámara. El texto en pantalla está en francés.</figcaption>
</figure>

[Fuentes, derechos y parte inventada](../../../demos/planetary/journal/CREDITS.md).

## 2026-12-25 — La silueta canina antes del movimiento y los materiales

**Pregunta:** ¿parece un perro el cuadrúpedo ficticio de inspección civil antes de los acabados y la animación? **Método:** la [revisión pública de diseño](https://github.com/GuitarAlchemist/planetary-expeditions/blob/4377547874f2aff551d24a58f05a22a971f4bf2b/experiments/fictional-robots/DESIGN-REVIEW.md) registra dos revisiones independientes Claude Fable 5.2 y una síntesis Astra. La silueta existente era demasiado genérica. La nueva dirección artística distingue cabeza, pecho, cintura y extremidades; vistas de perfil y tres cuartos con material neutro, cámara y luz iguales preceden al movimiento y materiales.

**Resultado y aprendizaje:** un tablero conceptual aprobado es intención visual, no un recurso del motor, captura GPU ni validación física. Las [notas públicas del exportador](https://github.com/GuitarAlchemist/planetary-expeditions/blob/4377547874f2aff551d24a58f05a22a971f4bf2b/experiments/fictional-robots/README.md) describen piezas Blender procedurales originales, conversión de ejes, orientación de triángulos, parámetros de materiales y comprobaciones CPU acotadas de la copia histórica de trabajo. Dejan explícitamente sin cualificar la apariencia GPU nativa y dinámica física; ese historial no certifica la distribución pública actual.

**Miniejercicio (original, analítico; sin ejecutar motor):** en coordenadas Blender lateral/avance/altura, A=(0,0,0), B=(1,0,0), C=(0,1,0). El producto vectorial apunta a +Z. El exportador documentado aplica (x,y,z) a (x,z,y), obteniendo A=(0,0,0), B=(1,0,0), C=(0,0,1). El nuevo producto vectorial apunta a −Y aunque la normal transformada debe ser +Y. Intercambiar B y C restaura +Y. Una permutación de ejes de determinante −1 exige invertir el orden de vértices; no prueba el exportador completo ni la malla.

<div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
<figure style="margin: 0; flex: 1 1 12rem;">
<svg viewBox="40 34 150 146" role="img" aria-label="Triángulo A, B, C con la normal hacia arriba, más Z" style="width: 100%; height: auto; max-width: 15rem;"><path d="M70,118 L142,136 L122,78 Z" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.5"/><path d="M89,132 L118,139 M118,139 l-7.8,2.2 M118,139 l-5.8,-5.6 M145,117 L137,94 M137,94 l6.1,5.3 M137,94 l-1.5,7.9 M100,84 L79,100 M79,100 l3.1,-7.4 M79,100 l8.0,-1.1 " fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.5"/><path d="M111,111 L111,45 M111,45 l-6,9 M111,45 l6,9" fill="none" stroke="var(--sl-color-text-accent, currentColor)" stroke-width="3"/><text x="123" y="53" font-size="15" font-weight="600" fill="var(--sl-color-text-accent, currentColor)">+Z</text><text x="56" y="124" font-size="14" fill="currentColor">A</text><text x="154" y="144" font-size="14" fill="currentColor">B</text><text x="130" y="72" font-size="14" fill="currentColor">C</text></svg>
<figcaption>Blender: A, B, C giran de modo que la normal apunta hacia arriba.</figcaption>
</figure>
<figure style="margin: 0; flex: 1 1 12rem;">
<svg viewBox="40 34 150 146" role="img" aria-label="El mismo triángulo tras el cambio de ejes, con la normal hacia abajo, menos Y" style="width: 100%; height: auto; max-width: 15rem;"><path d="M70,118 L142,136 L122,78 Z" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.5"/><path d="M89,132 L118,139 M118,139 l-7.8,2.2 M118,139 l-5.8,-5.6 M145,117 L137,94 M137,94 l6.1,5.3 M137,94 l-1.5,7.9 M100,84 L79,100 M79,100 l3.1,-7.4 M79,100 l8.0,-1.1 " fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.5"/><path d="M111,111 L111,173 M111,173 l-6,-9 M111,173 l6,-9" fill="none" stroke="var(--sl-color-orange-high, #c2410c)" stroke-width="3"/><text x="123" y="173" font-size="15" font-weight="600" fill="var(--sl-color-orange-high, #c2410c)">−Y</text><text x="56" y="124" font-size="14" fill="currentColor">A</text><text x="154" y="144" font-size="14" fill="currentColor">B</text><text x="130" y="72" font-size="14" fill="currentColor">C</text></svg>
<figcaption>Ejes del motor, mismo orden: la normal apunta ahora hacia abajo.</figcaption>
</figure>
<figure style="margin: 0; flex: 1 1 12rem;">
<svg viewBox="40 34 150 146" role="img" aria-label="El mismo triángulo con B y C intercambiados, normal otra vez hacia arriba, más Y" style="width: 100%; height: auto; max-width: 15rem;"><path d="M70,118 L142,136 L122,78 Z" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.5"/><path d="M79,100 L100,84 M100,84 l-3.1,7.4 M100,84 l-8.0,1.1 M137,94 L145,117 M145,117 l-6.1,-5.3 M145,117 l1.5,-7.9 M118,139 L89,132 M89,132 l7.8,-2.2 M89,132 l5.8,5.6 " fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.5"/><path d="M111,111 L111,45 M111,45 l-6,9 M111,45 l6,9" fill="none" stroke="var(--sl-color-text-accent, currentColor)" stroke-width="3"/><text x="123" y="53" font-size="15" font-weight="600" fill="var(--sl-color-text-accent, currentColor)">+Y</text><text x="56" y="124" font-size="14" fill="currentColor">A</text><text x="154" y="144" font-size="14" fill="currentColor">C</text><text x="130" y="72" font-size="14" fill="currentColor">B</text></svg>
<figcaption>Ejes del motor, B y C intercambiados: hacia arriba otra vez.</figcaption>
</figure>
</div>

El ejercicio en imágenes: el triángulo nunca se mueve; solo cambian el nombre de los ejes y luego el orden de los vértices. Dibujado para esta página, sin motor.

**Siguiente:** reproducir el ejercicio de coordenadas en [Blender en Planetary](../../blender-planetary/) y estudiar [BRUTAL gráfico](../../brutal-graphics/). El [hito público de Jezero](https://github.com/GuitarAlchemist/planetary-expeditions/blob/dad91bd99db3526300945b3837d0615024fa99f1/docs/first-milestone.md) ilustra el método científico separado de comprobación de datos ausentes del terreno. Ninguna de estas fuentes identifica un registro de ejecución de Claude 3D Build o Science; no se infiere ninguna invocación de plugin ni se distribuyen grabaciones privadas de robots ni modelos brutos.

## 2026-12-30 — Realismo visual entre mundos

**Pregunta:** ¿pueden estudios de Marte y la Tierra dar vida a la exploración preservando procedencia? **Método:** comparar imágenes históricas y seleccionar medios con derechos revisados. **Evidencia visual/resultado:** [película de Marte de 18 segundos y nueve vistas de Gavarnie por software](../../demos/), no juego interactivo. **Aprendizaje:** forma, color, escala y detalle se evalúan independientemente. **Siguiente:** comparaciones telescopio/niveles de detalle, piedras procedurales con semilla, variantes híbridas malla/splats/RT y despliegue compacto, con pruebas nativas antes de afirmar.

<figure>
<video controls playsinline preload="none" poster="../../../demos/planetary/planetary-historical-rtx-candor-poster.jpg" aria-label="Estudio histórico de render RTX de dos terrenos marcianos, película de 18 segundos sin sonido, solo cámara." width="1920" height="1080" style="width: 100%; height: auto;"><source src="../../../demos/planetary/planetary-historical-rtx-pangboche-candor-18s.mp4" type="video/mp4" /></video>
<figcaption>La película de 18 segundos citada arriba: Pangboche en Olympus Mons, luego Candor en Valles Marineris. Estudio RTX histórico, solo cámara. <a href="../../../demos/planetary/CREDITS.md">Créditos</a>.</figcaption>
</figure>

<div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
<figure style="margin: 0; flex: 1 1 17rem;">
<img src="../../../demos/planetary/journal/victoria-20261229-before.jpg" alt="El borde del cráter Victoria, una pendiente arenosa y lisa" width="1194" height="671" loading="lazy" style="width: 100%; height: auto;" />
<figcaption>Cráter Victoria, antes: el relieve de 1 m por sí solo deja el borde liso.</figcaption>
</figure>
<figure style="margin: 0; flex: 1 1 17rem;">
<img src="../../../demos/planetary/journal/victoria-20261229-after.jpg" alt="El mismo borde con capas de roca rotas y escombros caídos" width="1194" height="671" loading="lazy" style="width: 100%; height: auto;" />
<figcaption>Después, 29 de diciembre, misma cámara y misma luz: capas de roca inventadas, a menos de 1 m del suelo medido.</figcaption>
</figure>
</div>

<div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
<figure style="margin: 0; flex: 1 1 17rem;">
<img src="../../../demos/planetary/journal/gavarnie-20261230-before.jpg" alt="El circo de Gavarnie con paredes en sombra muy azules" width="989" height="740" loading="lazy" style="width: 100%; height: auto;" />
<figcaption>Gavarnie, antes: las paredes en sombra son demasiado azules.</figcaption>
</figure>
<figure style="margin: 0; flex: 1 1 17rem;">
<img src="../../../demos/planetary/journal/gavarnie-20261230-after.jpg" alt="La misma vista con una sombra más gris, más cercana a la roca" width="989" height="740" loading="lazy" style="width: 100%; height: auto;" />
<figcaption>Después, 30 de diciembre, misma vista y misma hora: sombra corregida según una fotografía del mismo lugar.</figcaption>
</figure>
</div>

[Fuentes, derechos y parte inventada](../../../demos/planetary/journal/CREDITS.md).

## 2026-12-30 — La investigación se vuelve colaborativa

**Pregunta:** ¿cómo prueban humanos y agentes ideas de forma fiable? **Método:** trabajo por dominio, entradas fijadas, comparación referencia/variante y revisión independiente. **Resultado:** el [curso público Duet/Dots](../../duet-dots/) documenta una metodología; misiones robóticas, variantes híbridas y predicción JEPA siguen siendo líneas distintas. **Aprendizaje:** evidencias y responsabilidades visibles. **Siguiente:** enlazar experimentos verificados y código público; ningún despliegue ni uso de plugin sin evidencia correspondiente.

## Por verificar

Lugares interactivos nativos, telescopio, persistencia de detalle procedural, coste GPU; contacto de robots simulados, percepción, misiones y robustez de modelos aprendidos; derechos de medios y ejecución de herramientas de investigación.

## Preguntas abiertas

¿Cómo compartir módulos de renderizado preservando datos científicos de cada mundo? ¿Qué representaciones compactas mejoran realismo sin comprometer geometría, estabilidad ni coste? ¿Pueden cooperación y educación hacer accesible la investigación sin presentar un prototipo como producto validado?
