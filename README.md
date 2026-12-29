# Nuestro 2026 · Wrapped

Página web interactiva estilo **Spotify Wrapped** en paleta **morada** (con animaciones, contador en vivo, música desde YouTube, tarjetas giratorias 3D, carta y resumen descargable para Stories).

## Estructura de carpetas

```text
nuestro-2026-wrapped/
├── index.html              # Estructura principal
├── README.md               # Esta guía
├── css/
│   ├── styles.css          # Diseño morado tipo Spotify Wrapped y layout responsive
│   └── animations.css      # Efectos de aurora, partículas, vinilo y transiciones
├── js/
│   ├── config.js           # Textos, fecha, cifras, YouTube y rutas de fotos
│   ├── counter.js          # Contador automático en tiempo real y count-up
│   ├── audio.js            # Controlador de YouTube IFrame Player API
│   ├── stories.js          # Exportador PNG 1080×1920 para Instagram Stories
│   └── app.js              # Navegación tipo historias, gestos, índice y confeti
└── assets/
    ├── fotos/              # Coloca aquí tus 8 fotos originales
    └── icons/
        └── favicon.svg     # Ícono morado para la pestaña del navegador
```

## 1. Agrega tus fotos

Guarda tus fotos originales dentro de `assets/fotos/` con estos nombres exactos:

- `portada.jpg` — Foto principal (portada y resumen final)
- `cancion.jpg` — Portada de la canción configurada
- `julio.jpg` — Nuestro primer día juntos
- `agosto.jpg` — Mi momento favorito
- `septiembre.jpg` — El día del concierto
- `noviembre.jpg` — Mi plan favorito
- `diciembre.jpg` — Nuestro deseo
- `carta.jpg` — Foto de la carta final

## 2. Música desde YouTube

### Música desde un archivo MP3 local

Para usar tu propio archivo sin depender de YouTube:

1. Crea la carpeta `assets/audio/` si aún no existe.
2. Guarda el MP3 como `assets/audio/cancion.mp3`.
3. Conserva `audioFile: "assets/audio/cancion.mp3"` en `js/config.js`.

Para usar otro nombre, cambia `audioFile` por la ruta exacta del archivo.

Este modo permite subir la canción completa junto con GitHub Pages. Asegúrate de tener permiso para publicar esa canción.

El reproductor está configurado para usar el archivo MP3 local. Si activas YouTube, actualiza el título, artistas, enlace y portada en `js/config.js`.

- Al tocar **«Toca para empezar →»**, la canción arranca automáticamente en segundo plano y sigue sonando en todas las historias.
- Si prefieres que empiece directo en el coro, abre `js/config.js` y cambia `startSeconds: 0` por `startSeconds: 11`.
- Si prefieres usar la versión visualizer del álbum, cambia `youtubeId` a `"AMD88On8Ajg"`.

> **Importante:** los navegadores suelen bloquear la reproducción embebida de YouTube y la exportación de fotos en Canvas cuando abres el archivo directamente con doble clic (`file:///`). Para probarlo al 100%, usa un servidor local (por ejemplo *Live Server* en VS Code o `python -m http.server`) o súbelo directo a **GitHub Pages**.

El MP3 de fondo también requiere abrir la página mediante `http://` o `https://`; no uses doble clic en `index.html`.

## 3. Cómo subirlo a GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `nuestro-2026`).
2. Sube todo el contenido que está **dentro** de la carpeta `nuestro-2026-wrapped/` (es decir, `index.html`, `css/`, `js/`, `assets/` y `README.md`).
3. Ve a **Settings → Pages → Branch: `main` → Folder: `/ (root)`** y guarda.
4. En unos segundos quedará en línea en:
   `https://yandreyc.github.io/nuestro-2026/`

## 4. Personalización rápida

Todo lo editable está reunido en `js/config.js`:

- `startDateISO`: fecha exacta de inicio (`2026-07-20T00:00:00-05:00`). El contador y el total de días avanzan solos cada segundo.
- `stats`: fotos (`72`) y besos aprox. (`2400`).
- `extraLink`: enlace opcional al pie del resumen final (puedes dejarlo en `""` para ocultarlo).
- `slideDurations`: duración en milisegundos de cada historia antes de pasar automáticamente (`null` mantiene la historia pausada hasta tocar).
