# Protocolo: Estrella Polar

Una aventura navideña jugable desde el navegador, sin instalar nada ni desplazarse por una página larga. Las escenas llenan la pantalla y cambian con transiciones cinematográficas; el avance de las cinco misiones se guarda en el navegador.

## Controles

- **Música:** melodía suave de campanas, activada solo al tocar el botón.
- **Nieve:** se puede encender y apagar.
- **Voces del dúo:** Misumi (Chamber) y Radianita (Fade) se hablan por el canal durante las misiones; sus mensajes cambian cuando se encuentra una pista o un recuerdo.
- **Búsqueda de recuerdos dentro del juego:** encuentra parejas de fotos, rastrea pulsos que revelan seis videos reproducibles sin salir de la escena, busca detalles sobre las pinturas y descubre tres pistas en la foto del michi.
- **Mini misiones:** búsqueda de señales, hallazgos de recuerdos y arte, y árbol de deseos. Los retos de búsqueda dan pistas y permiten revancha; las estrellas de misiones anteriores se conservan.
- **Sonido:** melodía de campanitas y efectos de inicio, transiciones, hallazgos, recuerdos y victoria; ambos se controlan por separado.
- **Resultados:** cada misión completada tiene una pantalla de Victoria. El mensaje anima a Estefani desde Plata 3 hacia Oro y menciona a su compañero de dúo en Oro 2; no consulta cuentas de Valorant.
- **Carta:** la ilustración de Fade y Chamber es la portada. Tócala, haz clic o usa Enter/Espacio para abrir el reverso y leer la dedicatoria.

## Personalización

Edita `content.js` para personalizar nombres, deseos, reacciones y la carta. Las fotos están en `assets/photos/`, los videos independientes de las partidas en `assets/clips/`, los dibujos y la portada de la carta en `assets/art/`, y los recortes transparentes de los agentes en `assets/agents/`.

Los retratos pixel art de Fade y Chamber se incluyeron a partir de las imágenes suministradas para esta página. El crédito a 9NATTAN aparece en la banda de conversación. La captura del chat se usó solo como referencia privada del tono y no forma parte del sitio.

## Archivos principales

- `index.html`: estructura del juego y controles en pantalla.
- `cinema.css`: escenas, HUD, animaciones y ajustes para móvil y PC.
- `game.js`: minijuegos, transiciones, diálogos y progreso guardado.
- `content.js`: nombres, deseos y dedicatoria personalizable.

## Enlace

La aventura está publicada en [GitHub Pages](https://stevencandilejo-cmd.github.io/mision-navidad-valorant/). El proyecto está en el repositorio [mision-navidad-valorant](https://github.com/stevencandilejo-cmd/mision-navidad-valorant).
