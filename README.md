# Protocolo: Estrella Polar

Una pequeña aventura de Navidad hecha para ella. Es una página estática: no necesita instalar dependencias ni tener servidor propio.

## Vista previa

Abre index.html en un navegador moderno. La misión, sus controles y la música de campanitas funcionan sin descargar recursos externos. Para comprobar la publicación, súbela a GitHub Pages y abre el enlace desde el celular.

## Personalizarla

Edita content.js:

- Cambia recipient y sender por los nombres o apodos que quieras usar.
- Completa los gustos, los textos, los deseos y los diálogos del mini Chamber.
- Cambia musicSrc por assets/music/tu-cancion.mp3 para usar una canción elegida. Si lo dejas vacío, se reproduce una melodía suave de campanitas al tocar el botón de música.
- Reemplaza src vacío en photos, clips y artworks por rutas de tus archivos.

Guarda los archivos aquí:

- assets/photos/ para fotos .jpg, .png o .webp
- assets/clips/ para jugadas .mp4 o .webm
- assets/art/ para dibujos .jpg, .png o .webp
- assets/music/ para una canción .mp3, .ogg o .wav

Usa clips cortos y comprime las imágenes grandes para que carguen bien con datos móviles. Las galerías muestran espacios de ejemplo hasta que agregues rutas reales.

## Publicarla con GitHub Pages

1. Crea un repositorio público en GitHub y sube el contenido de esta carpeta (incluidos index.html, styles.css, app.js, content.js y assets/).
2. En el repositorio, abre Settings → Pages.
3. En Build and deployment, selecciona Deploy from a branch, elige main y / (root), y guarda.
4. GitHub mostrará el enlace publicado en esa misma sección.

Quien tenga el enlace podrá abrir el sitio y los archivos que forman sus galerías. La misión guarda sus estrellas en el navegador de cada visitante.
