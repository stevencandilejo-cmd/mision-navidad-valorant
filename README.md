# Protocolo: Estrella Polar

Una aventura navideña jugable desde el navegador, sin instalar nada ni desplazarse por una página larga. Las escenas llenan la pantalla y cambian con transiciones cinematográficas; el avance de las siete misiones principales y el reto secreto se guarda en el navegador.

## Controles

- **Música:** temas originales sintetizados dentro del navegador, con cambios entre exploración, tensión, victoria, derrota y carta. Se activa con un toque.
- **Voces sintéticas:** activa el botón del canal para escuchar a Misumi y Radianita con ritmos y tonos distintos. La síntesis usa las voces en español que tenga el dispositivo; si no hay voz, quedan los subtítulos. La narración es local y no envía audio a servicios externos.
- **Mapa de misiones:** abre el mapa desde el HUD, entra a los destinos disponibles y vuelve a jugar cualquier misión completada. Las estrellas nunca se borran al repetir.
- **Cinemáticas:** la llamada de radio, las transiciones y los resultados se pueden saltar; el juego respeta la preferencia de movimiento reducido.
- **Nieve:** se puede encender y apagar.
- **Voces del dúo:** Misumi (Chamber) y Radianita (Fade) se hablan por el canal durante las misiones; sus mensajes cambian cuando se encuentra una pista o un recuerdo.
- **Campaña de siete misiones:** cada misión tiene una mecánica propia: búsqueda de señales, laberinto, parejas de similitudes, acertijos del michi, deseos, decisiones tácticas y un rompecabezas final. Las fotos, videos y pinturas aparecen como recompensas narrativas al ganar; no son respuestas ni piezas de los retos.
- **Bóveda secreta opcional:** seis acertijos adicionales conectan los deseos, el arte, su gato y las partidas en dúo. Al completarla aparece una escena bonus.
- **Revancha con variación:** las rutas, el orden del laberinto y las preguntas cambian tras una derrota. Los errores reinician solo el reto actual; las estrellas de las demás misiones se conservan.
- **Resultados con voz propia:** cada misión tiene frases de Victoria y Derrota que se eligen sin repetir hasta agotar su grupo; la selección se conserva en el navegador.
- **Sonido:** banda dinámica de campanas sintetizada en el navegador, con armonías y eco suave; efectos distintos para explorar, emparejar, acertar, fallar, avanzar y desbloquear un recuerdo. Música, voces y efectos se controlan por separado.
- **Resultados y voz:** Misumi · Chamber habla en primera persona, directo con Radianita, con frases distintas al encontrar pistas, ganar, fallar y desbloquear recuerdos. Las frases animan a Estefani desde Plata 3 hacia Oro y mencionan a Misumi en Oro 2; no consulta cuentas de Valorant.
- **Interfaz adaptable:** el panel de comunicación reserva espacio para los dos avatares, sin tapar el texto, y los enmarca con un halo elíptico animado en móvil y escritorio.
- **Carta:** la ilustración de Fade y Chamber es la portada. Tócala, haz clic o usa Enter/Espacio para abrir el reverso y leer la dedicatoria.

## Personalización

Edita `content.js` para personalizar nombres, deseos, reacciones, las frases de resultado y el texto de `letterParagraphs`. La portada actual está en `assets/art/portada-carta.jpeg`. Las fotos (`assets/photos/`), videos (`assets/clips/`) y dibujos (`assets/art/`) se desbloquean como recuerdos al ganar misiones; las imágenes se pueden ampliar y los videos se reproducen en esa misma escena. Los recortes transparentes de los agentes están en `assets/agents/`.

Los retratos pixel art de Fade y Chamber se incluyeron a partir de las imágenes suministradas para esta página. El crédito a 9NATTAN aparece en la banda de conversación. La captura del chat se usó solo como referencia privada del tono y no forma parte del sitio.

## Archivos principales

- `index.html`: estructura del juego y controles en pantalla.
- `cinema.css`: escenas, HUD, animaciones y ajustes para móvil y PC.
- `game.js`: minijuegos, transiciones, diálogos y progreso guardado.
- `content.js`: nombres, deseos y dedicatoria personalizable.

## Enlace

La aventura está publicada en [GitHub Pages](https://stevencandilejo-cmd.github.io/mision-navidad-valorant/). El proyecto está en el repositorio [mision-navidad-valorant](https://github.com/stevencandilejo-cmd/mision-navidad-valorant).
