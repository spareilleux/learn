---
title: Demos
description: Lo que se puede jugar o ver aquí — el observatorio 3D, el Coloso de BRUTAL y su ciudad Lego, las escenas de three.js y los prototipos de Guitar Alchemist.
---

Algunos cursos terminan en algo que se puede ver. Esta página los reúne. Las primeras demos funcionan en tu navegador, en un ordenador o en un teléfono. Las demás son programas nativos que solo funcionan en la máquina del autor: aquí se muestran en vídeo y en capturas.

## En el navegador

### Observatorio interactivo

**[Jugar en el navegador](../../demos/observatory/)** · [Sobre el observatorio](../observatory/)

Una escena 3D hecha con [Godot](https://godotengine.org/), a partir de un modelo construido en Blender y de texturas generadas en local con ComfyUI. La versión web necesita un navegador reciente con WebGL 2 y descarga unos 55 MB la primera vez. Una versión RTX, con path tracing y DLSS, se instala en Windows con una tarjeta GeForce RTX. Las versiones para Linux y macOS son rasterizadas.

### Escenas de three.js

Cuatro escenas completas del [curso de three.js](../threejs/):

- [Una guitarra para tocar](../../threejs-demos/demos/guitar.html): haz clic en una cuerda entre dos trastes, o rasguea acordes (lección 5).
- [Una guitarra en un estudio](../../threejs-demos/demos/studio.html): exposición, luces, bloom y un neón, ajustados desde un panel (lección 7).
- [Púas](../../threejs-demos/demos/physics.html): lanza púas contra el mástil, simuladas con Rapier (lección 10).
- [Voicings](../../threejs-demos/demos/voicing.html): elige un acorde y un voicing, míralo en el mástil y escúchalo (lección 13).

Cada lección tiene además su propia demo, más pequeña.

### Laboratorio Guitar Alchemist

Dos prototipos del [Laboratorio Guitar Alchemist](../ga-lab/):

- [P1: explorador del espacio de voicings](../ga-lab/01-voicing-explorer/): 30 000 voicings de guitarra de Guitar Alchemist como una nube de puntos 3D que se puede girar, pulsar y escuchar.
- [P2: toca un acorde, mira el universo](../ga-lab/02-chord-universe/): un reconocedor de acordes que funciona en el navegador, dibujado sobre un mástil en 3D.

## Vídeos y capturas

### Planetary Expeditions

[Diario del proyecto](../planetary-expeditions/journal/)


**[Producto y visión](../planetary-expeditions/)** · **[Cómo se realiza](../planetary-expeditions/how-its-made/)**

<figure>
<video controls playsinline preload="none" poster="../../demos/planetary/planetary-historical-rtx-candor-poster.jpg" aria-label="Planetary Expeditions — Estudio histórico de renderizado RTX: dos terrenos marcianos, película silenciosa de cámara sola de 18 segundos." width="1920" height="1080" style="width: 100%; height: auto;"><source src="../../demos/planetary/planetary-historical-rtx-pangboche-candor-18s.mp4" type="video/mp4" /></video>
<figcaption>Vídeo: 18 s, 1920 × 1080, sin pista de audio. Dos planos:</figcaption>
</figure>

Estudio histórico de renderizado RTX de 18 segundos, únicamente cámara. Las imágenes son reconstrucciones ilustrativas derivadas del relieve orbital y material de imágenes, no fotografías, juego en directo, una prueba de rendimiento en tiempo real ni resultado de simulación física. Piedras pequeñas procedurales, grano, color, iluminación y cielo son ilustrativos.

- 0–9 s — Olympus Mons, Pangboche: llanura rocosa con piedras altas cercanas y sombras largas.
- 9–18 s — Valles Marineris, Candor: superficie clara agrietada ante una montaña estratificada.

NASA/JPL-Caltech/University of Arizona (HiRISE); USGS Astrogeology; NASA/GSFC y USGS (MOLA); NASA/JPL-Caltech/MSSS (referencia de tono supuesta). Realizado con BRUTAL, Copyright (c) 2024 Ahwoo Limited, BRUTAL License v1.0. Véanse abajo créditos y alcance completos.

**[Créditos completos del terreno, imágenes y motor (inglés)](../../demos/planetary/CREDITS.md)** · **[Repositorio público del código fuente](https://github.com/GuitarAlchemist/planetary-expeditions)**.

#### Pathfinder — Ares Vallis

<figure>
<video controls playsinline preload="none" aria-label="Estudio histórico RTX de nueve segundos de cámara sola y sin sonido en Pathfinder, hacia Twin Peaks." width="1920" height="1080" style="width: 100%; height: auto;"><source src="../../demos/planetary/pathfinder/planetary-historical-rtx-pathfinder-9s.mp4" type="video/mp4" /></video>
<figcaption>9 s, 1920 × 1080, sin sonido. Ares Vallis con piedras y superficies ilustrativas, hacia Twin Peaks.</figcaption>
</figure>

Esta reconstrucción histórica utiliza relieve orbital medido a resolución de origen; las piedras pequeñas, colores, grano, iluminación y cielo son ilustrativos. No son imágenes filmadas en Marte, juego interactivo, benchmark en tiempo real, validación física ni evidencia de la versión actual.

**[Créditos completos del terreno, imágenes y motor](../../demos/planetary/pathfinder/CREDITS.md)** · **[Repositorio público de código fuente](https://github.com/GuitarAlchemist/planetary-expeditions)**.

### Earth Expeditions — Gavarnie

<figure>
<img src="../../demos/earth-expeditions/gavarnie-nine-views.jpg" alt="Nueve vistas del relieve del circo de Gavarnie en un estudio histórico de renderizado por software." width="2900" height="1741" loading="lazy" style="width: 100%; height: auto;">
<figcaption>Estudio histórico de renderizado por software con datos terrestres de elevación y cobertura del suelo, no capturas nativas de BRUTAL/RTX ni juego interactivo. Nueve vistas estáticas; no es una película.</figcaption>
</figure>

[Créditos de la imagen y atribución de datos](../../demos/earth-expeditions/credits.md) · [Repositorio público de código fuente](https://github.com/GuitarAlchemist/earth-expeditions)

### BRUTAL: el Coloso

<figure>
<a href="../observatory/brutal/"><img src="../../demos/brutal/colossus-day.jpg" alt="El rostro del enjambre entre las torres, en la bruma de la tarde, con el sol al lado" width="1280" height="536" loading="lazy" /></a>
<figcaption>La tarde: el rostro entre las torres.</figcaption>
</figure>

Un prototipo en C# y Vulkan construido con [BRUTAL](https://github.com/ahwootech/BRUTAL) para probar otro motor para el observatorio. Diez mil cuerpos vuelan entre torres brutalistas y se reúnen en un rostro colosal, con path tracing en una GeForce RTX y DLSS. **[Ver el vídeo de un minuto](../observatory/brutal/)**.

### Lego

<figure>
<img src="../../demos/lego/lego-polis-rtx-20261021.jpg" alt="Una ciudad griega amurallada vista desde arriba al atardecer: casas con tejados de tejas, un ágora, un teatro y una acrópolis sobre su terraza, con las torres del Coloso detrás" width="1600" height="900" loading="lazy" />
<figcaption>La polis: murallas, casas, ágora, teatro y acrópolis, en la ciudad del Coloso.</figcaption>
</figure>

Una pequeña biblioteca de F# compone escenas a partir de bloques tipados y anidados. Una columna, luego una columnata de columnas, luego un templo de columnatas, y así hasta una ciudad amurallada: la polis. Tiene 406 instancias de bloques y 6663 cajas, en cinco niveles de anidamiento: polis, acrópolis, propileo, templo, columnata, columna. Cada bloque coloca a los demás por su nombre y su versión, con sus propios argumentos; ninguno copia la lógica de otro.

La biblioteca no dibuja nada. Genera una escena, luego la valida, y una escena rechazada nunca llega al motor. Sus pruebas funcionan sin motor. La polis y la acrópolis las dibuja BRUTAL con las funciones RTX del Coloso: DLAA y Ray Reconstruction.

<figure>
<img src="../../demos/lego/lego-acropolis-rtx-20261021.jpg" alt="Una acrópolis al atardecer: una gran escalera sube a una terraza con un gran templo, un pórtico entre dos stoas y un tholos redondo, entre torres iluminadas" width="1600" height="900" loading="lazy" />
<figcaption>La acrópolis: una escalera, un pórtico entre dos stoas, templos y un tholos sobre la terraza.</figcaption>
</figure>

<figure>
<img src="../../demos/lego/lego-sanctuary-20261021.png" alt="Un gran templo rodeado de templos más pequeños sobre un plano gris, sin efectos de luz" width="1280" height="720" loading="lazy" />
<figcaption>La primera porción: un santuario de templos alrededor de templos, sin las funciones RTX.</figcaption>
</figure>

Capturas del 2026-10-21. Los bloques, las convenciones y las mediciones están en [las notas de la evaluación de BRUTAL](https://github.com/GuitarAlchemist/ga/blob/644e25db913a53f43b1464677fd130fe79c75090/Experiments/Brutal/README.md#lego-composable-scenes-2026-10-21) (pull request [#840](https://github.com/GuitarAlchemist/ga/pull/840) de Guitar Alchemist, en inglés). Como el Coloso, es un experimento local que no se distribuye; el motor es [BRUTAL](https://github.com/ahwootech/BRUTAL) de Ahwoo, bajo la BRUTAL License v1.0.

### GeoTiles: un vuelo de dron sobre Ottawa

<video controls playsinline preload="metadata" poster="../../demos/geotiles/ottawa-drone.jpg" width="1280" height="720" style="width: 100%; height: auto;"><source src="../../demos/geotiles/ottawa-drone.mp4" type="video/mp4"></video>

*Un vuelo de dron alrededor de la Colina del Parlamento, en Ottawa: 57 s, 15 MB, sin sonido. Imágenes: Google Maps.*

Un programa en C# y Vulkan, hecho con [BRUTAL](https://github.com/ahwootech/BRUTAL), lee las [teselas 3D fotorrealistas](https://developers.google.com/maps/documentation/tile/3d-tiles) de Google: abre una sesión, recorre los conjuntos de teselas anidados, decodifica las mallas Draco y sus texturas JPEG, y lleva cada tesela de las coordenadas centradas en la Tierra a un sistema local alrededor del lugar. La cámara sigue después un óvalo a 150 m del suelo, o el teclado y el ratón toman el mando. Con `--osm`, el mismo programa extruye en su lugar los edificios de OpenStreetMap, sin clave.

Captura del 2026-11-11. Las teselas se eligen una sola vez, al empezar, así que las más lejanas quedan toscas. El código y sus mediciones están en la pull request [#851](https://github.com/GuitarAlchemist/ga/pull/851) de Guitar Alchemist (en inglés). Es un experimento local que no se distribuye: las teselas se leen de Google en cada ejecución y no se guarda ninguna.

### GeoTiles: sobre el Château Frontenac, en Quebec

<video controls playsinline preload="metadata" poster="../../demos/geotiles/quebec-drone.jpg" width="1280" height="720" style="width: 100%; height: auto;"><source src="../../demos/geotiles/quebec-drone.mp4" type="video/mp4"></video>

*Un vuelo de dron sobre el Château Frontenac y el Viejo Quebec: 60 s, 15 MB, sin sonido. Imágenes: Google Maps.*

El mismo programa y el mismo óvalo, centrados en el Château Frontenac: la terraza Dufferin, la Place d'Armes, la Ciudadela y el puerto viejo sobre el San Lorenzo pasan bajo la cámara. El programa recorrió 100 tilesets anidados para elegir 185 teselas, unos 700 000 triángulos, con 286 peticiones en una sola sesión de Google, dibujadas a 60 imágenes por segundo.

Captura del 2026-11-14, con el código de la pull request [#851](https://github.com/GuitarAlchemist/ga/pull/851). Como en Ottawa, las teselas llegan de Google en cada ejecución y no se guarda ninguna.

### GeoTiles: sobre la Place du Capitole, en Toulouse

<video controls playsinline preload="metadata" poster="../../demos/geotiles/toulouse-drone.jpg" width="1920" height="1080" style="width: 100%; height: auto;"><source src="../../demos/geotiles/toulouse-drone.mp4" type="video/mp4"></video>

*Un vuelo de dron sobre la Place du Capitole y el casco antiguo de Toulouse: 60 s, 30 MB, sin sonido. Imágenes: Google Maps.*

El mismo óvalo, centrado en la Place du Capitole: la fachada del Capitole, la plaza y el jardín de detrás pasan bajo la cámara, entre los tejados de ladrillo y teja. El programa recorrió 122 tilesets anidados para elegir 216 teselas, unos 965 000 triángulos, con 339 peticiones en una sola sesión de Google. Funcionó a pantalla completa, en 3840 × 2160 a 59 imágenes por segundo; el vídeo está en 1920 × 1080.

### GeoTiles: sobre la Piazza di Spagna, en Roma

<video controls playsinline preload="metadata" poster="../../demos/geotiles/rome-drone.jpg" width="1920" height="1080" style="width: 100%; height: auto;"><source src="../../demos/geotiles/rome-drone.mp4" type="video/mp4"></video>

*Un vuelo de dron sobre la Piazza di Spagna, en Roma: 60 s, 34 MB, sin sonido. Imágenes: Google Maps.*

El mismo óvalo, centrado en la Piazza di Spagna: la escalinata de Trinità dei Monti, la iglesia de Trinità dei Monti y, encima, la Villa Médici pasan bajo la cámara. El programa recorrió 125 tilesets anidados para elegir 285 teselas, unos 738 000 triángulos, con 411 peticiones en una sola sesión de Google, a pantalla completa, en 3840 × 2160 a 60 imágenes por segundo.

Capturas del 2026-11-25, con el código de la pull request [#851](https://github.com/GuitarAlchemist/ga/pull/851); las teselas llegan de Google en cada ejecución y no se guarda ninguna.

### Delta: una visita a su sala

<video controls playsinline preload="metadata" poster="../../demos/delta/delta-demo.jpg" width="1920" height="1080" style="width: 100%; height: auto;"><source src="../../demos/delta/delta-demo.mp4" type="video/mp4"></video>

*Delta enseña su sala a un visitante: 2 min, 31 MB, con sonido, en inglés. Voz: [Piper](https://github.com/rhasspy/piper) con la voz LJ Speech (dominio público). Calles: © colaboradores de OpenStreetMap.*

Delta es un pequeño robot en una ventana de la pantalla del autor: oye el micrófono, piensa con Claude y responde en voz alta. Vive en una sala dibujada en C# y Vulkan con [BRUTAL](https://github.com/ahwootech/BRUTAL). La visita pasa por Pong en el pecho de Delta, una oficina donde cada robotito en su mesa es una sesión de Claude Code, el planeta de Gaia, relojes para Ottawa y París, una galería de los cursos y las demos, un atril para leer un curso, veintiún nudos marineros y una grulla de papel verificados por IX, un gimnasio y las calles de Ottawa. Un plano enciende Max out: el path tracing con DLSS Ray Reconstruction.

Filmado el 2026-11-26 en una ventana oculta, a 1920 × 1080. La pregunta del visitante y las respuestas de Delta se escribieron de antemano y las dijo Piper; nada viene de un micrófono. La oficina muestra sesiones de demostración, no las del autor. El código está en [brickyard](https://github.com/GuitarAlchemist/brickyard) (en inglés).

## Ver también

La página [Artefactos](../artifacts/) recoge páginas interactivas alojadas en claude.ai, como el *Atlas des Douze* y un banco de colocación de micrófonos.
