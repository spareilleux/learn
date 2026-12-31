---
title: "Cómo se realiza Planetary Expeditions"
description: "Métodos de ingeniería e IA colaborativa detrás de Planetary Expeditions, con límites explícitos de evidencia."
sidebar:
  order: 1
---


[Diario del proyecto](../journal/)

[Volver a la visión del proyecto](../) · [Ver la demostración histórica](../../demos/#planetary-expeditions)

Earth Expeditions explora la transferencia de técnicas de terreno planetario a paisajes terrestres. [Ver el estudio histórico de nueve vistas de Gavarnie](../../demos/) · [Repositorio público de código fuente](https://github.com/GuitarAlchemist/earth-expeditions).

## Tecnologías y terreno científico

El repositorio público describe una aplicación nativa C#/.NET 11 y Vulkan, derivada de un experimento BRUTAL. El importador convierte productos de elevación orbital en coordenadas locales y el motor carga pequeñas teselas en lugar de incluir datos brutos de las misiones. El primer hito documenta controles de orientación, datos ausentes, uniones, sombras y cámara. También existe una comprobación GLSL offline. La migración hacia [Slang](https://docs.shader-slang.org/en/stable/) es una dirección de investigación, no una afirmación de migración pública completa.

## Renderizado híbrido y despliegue compacto

Una posible ruta híbrida utiliza renderizado convencional de mallas para geometría y visibilidad, Gaussian splatting para enriquecer localmente la apariencia y trazado selectivo de rayos para interacciones adicionales de luz. La [muestra de investigación híbrida Vulkan de NVIDIA](https://nvpro-samples.github.io/vk_gaussian_splatting/deep-dives/hybrid_rendering_3d_gaussians/) ilustra por qué estas técnicas pueden complementarse. Es una dirección tecnológica por evaluar, no una afirmación de que la aplicación pública implemente ese pipeline o alcance el rendimiento de la muestra NVIDIA.

El vídeo histórico de dos sitios demuestra un estudio visual de cámara sola. Muestra una reconstrucción de Pangboche y Candor, no fotografías, juego interactivo, benchmark de rendimiento ni un evento físico observado. Piedras, grano, iluminación y cielo ilustrativos no deben interpretarse como medidas geológicas.

La segunda cuestión es el tamaño de despliegue. En vez de distribuir enormes cantidades de detalle artesanal, se investigan recetas de teselas compactas, texturas comprimidas, semillas deterministas, generación de materiales bajo demanda y pequeños modelos aprendidos capaces de recuperar detalle fino plausible. La geometría y los datos científicos permanecen separados. Medir carga en frío, disco, memoria, estabilidad temporal, calidad visual y percentiles de tiempo por cuadro contra una referencia analítica. Son técnicas propuestas o experimentales; no se afirma una relación de compresión ni aceleración final.

## IA colaborativa y herramientas experimentales

[IX](https://github.com/GuitarAlchemist/ix) ofrece un ecosistema algorítmico y de gobernanza con un ejecutor de pipelines/DAG. Un uso experimental es orquestar ensayos de micromodelos comparables: fijar huellas de entradas y vistas reservadas, ejecutar referencia y variante por separado, comparar recibos con umbrales predeclarados y producir un veredicto para revisión humana. Es una propuesta de orquestación, no una prueba de integración de IX-Pipelines en el motor publicado. Blood y Rattle son líneas de investigación separadas para cálculos acotados o experimentos de reglas/contratos. Su ejecución en el motor público Planetary es NOT_RUN; no se afirma interoperabilidad de lenguajes ni certificación formal.

Las conversaciones de desarrollo emplean ChatGPT Dots (Gaia) y Claude/Duet como colaboradores: aclarar un objetivo, proponer un cambio pequeño, revisar independientemente y examinar las pruebas antes de aceptarlo. El juicio humano conserva autoridad final sobre alcance y publicación. La conversación por voz puede ayudar a colaborar; controlar robots por voz, asociar intenciones a comandos seguros y reconocer francés e inglés son objetivos adicionales de investigación en simulación, no capacidades de juego publicadas.

BRUTAL es la base gráfica nativa. Delta es una dirección complementaria de interacción conversacional centrada en la persona: reunir preguntas, explicaciones, exploración visual y evidencias de pruebas en una experiencia. No está establecida una integración BRUTAL/Delta distribuida.

## Learn y Streeling University

Learn conecta estos temas: matemáticas gráficas, shaders, Gaussian splatting, arquitectura, procedencia de datos, IA colaborativa y pruebas reproducibles. Una buena práctica para principiantes muestra primero el principio visualmente, implementa un ejemplo pequeño, lo mide independientemente y registra sus límites. Ese proceso importa más que una captura impresionante sin verificar.

[Streeling University](../../streeling/) es la capa de conocimientos de Demerzel, organizada en departamentos de investigación cuyos módulos crea la IA. Es un mapa conceptual útil, pero la universidad marca el contenido generado como no revisado independientemente ni probado en máquina. Combina un módulo teórico con una pequeña prueba práctica; su presencia no constituye evidencia de ejecución.

| Tema | Curso práctico de Learn | Teoría de Streeling |
|---|---|---|
| Renderizado e intuición visual | [Three.js](../../threejs/) y [C# para principiantes](../../csharp-beginner/) | [Informática visual](../../streeling/visual-computing/) |
| Geometría y movimiento | [C# avanzado](../../csharp-advanced/) | [Física](../../streeling/physics/) e [Informática](../../streeling/computer-science/) |
| Representaciones compactas y micromodelos | [Rust para desarrolladores C# y Java](../../rust-for-csharp-java/) | [Teoría de la información](../../streeling/information-theory/) e [Investigación IX](../../streeling/ix-research/) |
| Orquestación, retroalimentación y recursos | [Redes de Petri](../../petri-nets/) y [GitHub Actions](../../github-actions/) | [Cibernética](../../streeling/cybernetics/) y [Ciencia de redes](../../streeling/network-science/) |
| Desarrollo colaborativo y revisión independiente | [Programación agéntica](../../agentic-coding/) y [Claude Duet y ChatGPT Dots](../../duet-dots/) | [Informática](../../streeling/computer-science/) |

## Qué se demuestra realmente

La misma demostración histórica y sus límites de atribución y derechos están enlazados desde la página de visión. [Leer el producto y la visión](../)
