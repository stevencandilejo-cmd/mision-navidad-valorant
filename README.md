# Protocolo: Estrella Polar

Una aventura navideña jugable desde el navegador, sin instalar nada ni desplazarse por una página larga. Las escenas llenan la pantalla y cambian con transiciones cinematográficas; el avance de las siete misiones principales y el reto secreto se guarda en el navegador.

## Controles

- **Música:** melodía suave de campanas, activada solo al tocar el botón.
- **Nieve:** se puede encender y apagar.
- **Voces del dúo:** Misumi (Chamber) y Radianita (Fade) se hablan por el canal durante las misiones; sus mensajes cambian cuando se encuentra una pista o un recuerdo.
- **Campaña de siete misiones:** las fotos, videos, pinturas y la imagen del michi forman parte de los retos. Las seis señales de video abren su clip dentro del mapa; los destellos se buscan directamente sobre las pinturas y la foto del gato.
- **Bóveda secreta opcional:** un acertijo adicional conecta los deseos, el arte, sus fotos, su gato, las partidas en dúo y los videos. Al completarlo aparece una escena bonus.
- **Revancha sin repetir la ruta:** los retos de memoria cambian el patrón tras una derrota y guardan la última secuencia para evitar repetirla al volver. Tres errores reinician solo ese reto; las estrellas de las demás misiones se conservan.
- **Resultados con voz propia:** cada misión tiene frases de Victoria y Derrota que se eligen sin repetir hasta agotar su grupo; la selección se conserva en el navegador.
- **Sonido:** melodía de campanitas y efectos de inicio, transiciones, hallazgos, recuerdos y victoria; ambos se controlan por separado.
- **Resultados y voz:** Misumi · Chamber habla en primera persona, directo con Radianita, con frases distintas al encontrar pistas, ganar, fallar y desbloquear recuerdos. Las frases animan a Estefani desde Plata 3 hacia Oro y mencionan a Misumi en Oro 2; no consulta cuentas de Valorant.
- **Interfaz adaptable:** el panel de comunicación reserva espacio para los dos avatares, sin tapar el texto, y los enmarca con un halo elíptico animado en móvil y escritorio.
- **Carta:** la ilustración de Fade y Chamber es la portada. Tócala, haz clic o usa Enter/Espacio para abrir el reverso y leer la dedicatoria.

## Personalización

Edita `content.js` para personalizar nombres, deseos, reacciones, las frases de resultado y la carta. Las fotos están en `assets/photos/`, los videos están en `assets/clips/` y se reproducen dentro de su misión, los dibujos y la portada de la carta en `assets/art/`, y los recortes transparentes de los agentes en `assets/agents/`.

Los retratos pixel art de Fade y Chamber se incluyeron a partir de las imágenes suministradas para esta página. El crédito a 9NATTAN aparece en la banda de conversación. La captura del chat se usó solo como referencia privada del tono y no forma parte del sitio.

## Archivos principales

- `index.html`: estructura del juego y controles en pantalla.
- `cinema.css`: escenas, HUD, animaciones y ajustes para móvil y PC.
- `game.js`: minijuegos, transiciones, diálogos y progreso guardado.
- `content.js`: nombres, deseos y dedicatoria personalizable.

## Enlace

La aventura está publicada en [GitHub Pages](https://stevencandilejo-cmd.github.io/mision-navidad-valorant/). El proyecto está en el repositorio [mision-navidad-valorant](https://github.com/stevencandilejo-cmd/mision-navidad-valorant).
