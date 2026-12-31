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

## 2026-12-30 — Realismo visual entre mundos

**Pregunta:** ¿pueden estudios de Marte y la Tierra dar vida a la exploración preservando procedencia? **Método:** comparar imágenes históricas y seleccionar medios con derechos revisados. **Evidencia visual/resultado:** [película de Marte de 18 segundos y nueve vistas de Gavarnie por software](../../demos/), no juego interactivo. **Aprendizaje:** forma, color, escala y detalle se evalúan independientemente. **Siguiente:** comparaciones telescopio/niveles de detalle, piedras procedurales con semilla, variantes híbridas malla/splats/RT y despliegue compacto, con pruebas nativas antes de afirmar.

## 2026-12-30 — La investigación se vuelve colaborativa

**Pregunta:** ¿cómo prueban humanos y agentes ideas de forma fiable? **Método:** trabajo por dominio, entradas fijadas, comparación referencia/variante y revisión independiente. **Resultado:** el [curso público Duet/Dots](../../duet-dots/) documenta una metodología; misiones robóticas, variantes híbridas y predicción JEPA siguen siendo líneas distintas. **Aprendizaje:** evidencias y responsabilidades visibles. **Siguiente:** enlazar experimentos verificados y código público; ningún despliegue ni uso de plugin sin evidencia correspondiente.

## Por verificar

Lugares interactivos nativos, telescopio, persistencia de detalle procedural, coste GPU; contacto de robots simulados, percepción, misiones y robustez de modelos aprendidos; derechos de medios y ejecución de herramientas de investigación.

## Preguntas abiertas

¿Cómo compartir módulos de renderizado preservando datos científicos de cada mundo? ¿Qué representaciones compactas mejoran realismo sin comprometer geometría, estabilidad ni coste? ¿Pueden cooperación y educación hacer accesible la investigación sin presentar un prototipo como producto validado?
