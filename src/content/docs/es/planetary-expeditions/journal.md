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

## 2026-12-25 — Regiones y experimentación robótica

**Pregunta:** ¿pueden terrenos y código de demostración robótica compartir el método? **Método:** cambios regionales y de vehículos con estado de pruebas explícito. **Resultado:** la [integración pública #17](https://github.com/GuitarAlchemist/planetary-expeditions/commit/4377547874f2aff551d24a58f05a22a971f4bf2b) registra funciones y NOT_MEASURED para dependencias opcionales ausentes. Historial de código, no cualificación física. **Aprendizaje:** locomoción, gráficos y rendimiento necesitan evidencias separadas. **Siguiente:** pruebas simuladas aisladas de misión y retorno.

## 2026-12-25 — La silueta canina antes del movimiento y los materiales

**Pregunta:** ¿parece un perro el cuadrúpedo ficticio de inspección civil antes de los acabados y la animación? **Método:** la [revisión pública de diseño](https://github.com/GuitarAlchemist/planetary-expeditions/blob/4377547874f2aff551d24a58f05a22a971f4bf2b/experiments/fictional-robots/DESIGN-REVIEW.md) registra dos revisiones independientes Claude Fable 5.2 y una síntesis Astra. La silueta existente era demasiado genérica. La nueva dirección artística distingue cabeza, pecho, cintura y extremidades; vistas de perfil y tres cuartos con material neutro, cámara y luz iguales preceden al movimiento y materiales.

**Resultado y aprendizaje:** un tablero conceptual aprobado es intención visual, no un recurso del motor, captura GPU ni validación física. Las [notas públicas del exportador](https://github.com/GuitarAlchemist/planetary-expeditions/blob/4377547874f2aff551d24a58f05a22a971f4bf2b/experiments/fictional-robots/README.md) describen piezas Blender procedurales originales, conversión de ejes, orientación de triángulos, parámetros de materiales y comprobaciones CPU acotadas de la copia histórica de trabajo. Dejan explícitamente sin cualificar la apariencia GPU nativa y dinámica física; ese historial no certifica la distribución pública actual.

**Miniejercicio (original, analítico; sin ejecutar motor):** en coordenadas Blender lateral/avance/altura, A=(0,0,0), B=(1,0,0), C=(0,1,0). El producto vectorial apunta a +Z. El exportador documentado aplica (x,y,z) a (x,z,y), obteniendo A=(0,0,0), B=(1,0,0), C=(0,0,1). El nuevo producto vectorial apunta a −Y aunque la normal transformada debe ser +Y. Intercambiar B y C restaura +Y. Una permutación de ejes de determinante −1 exige invertir el orden de vértices; no prueba el exportador completo ni la malla.

**Siguiente:** reproducir el ejercicio de coordenadas en [Blender en Planetary](../../blender-planetary/) y estudiar [BRUTAL gráfico](../../brutal-graphics/). El [hito público de Jezero](https://github.com/GuitarAlchemist/planetary-expeditions/blob/dad91bd99db3526300945b3837d0615024fa99f1/docs/first-milestone.md) ilustra el método científico separado de comprobación de datos ausentes del terreno. Ninguna de estas fuentes identifica un registro de ejecución de Claude 3D Build o Science; no se infiere ninguna invocación de plugin ni se distribuyen grabaciones privadas de robots ni modelos brutos.

## 2026-12-30 — Realismo visual entre mundos

**Pregunta:** ¿pueden estudios de Marte y la Tierra dar vida a la exploración preservando procedencia? **Método:** comparar imágenes históricas y seleccionar medios con derechos revisados. **Evidencia visual/resultado:** [película de Marte de 18 segundos y nueve vistas de Gavarnie por software](../../demos/), no juego interactivo. **Aprendizaje:** forma, color, escala y detalle se evalúan independientemente. **Siguiente:** comparaciones telescopio/niveles de detalle, piedras procedurales con semilla, variantes híbridas malla/splats/RT y despliegue compacto, con pruebas nativas antes de afirmar.

## 2026-12-30 — La investigación se vuelve colaborativa

**Pregunta:** ¿cómo prueban humanos y agentes ideas de forma fiable? **Método:** trabajo por dominio, entradas fijadas, comparación referencia/variante y revisión independiente. **Resultado:** el [curso público Duet/Dots](../../duet-dots/) documenta una metodología; misiones robóticas, variantes híbridas y predicción JEPA siguen siendo líneas distintas. **Aprendizaje:** evidencias y responsabilidades visibles. **Siguiente:** enlazar experimentos verificados y código público; ningún despliegue ni uso de plugin sin evidencia correspondiente.

## Por verificar

Lugares interactivos nativos, telescopio, persistencia de detalle procedural, coste GPU; contacto de robots simulados, percepción, misiones y robustez de modelos aprendidos; derechos de medios y ejecución de herramientas de investigación.

## Preguntas abiertas

¿Cómo compartir módulos de renderizado preservando datos científicos de cada mundo? ¿Qué representaciones compactas mejoran realismo sin comprometer geometría, estabilidad ni coste? ¿Pueden cooperación y educación hacer accesible la investigación sin presentar un prototipo como producto validado?
