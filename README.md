# Café Explosivo de Juárez · De verde a rojo

Sitio de la película independiente de Pan J. Gael. Usa React, TypeScript y Vite. El póster, las fotografías y el texto de producción provienen de la carpeta local `CAFÉ EXPLOSIVO PAGINA`. La portada retoma el lema y la paleta de la captura de referencia.

## Ejecutar y compilar

Usa Node.js 22.12+ o 24 LTS.

```sh
npm ci
npm run dev
```

Vite muestra la dirección local en la terminal. Para compilar y revisar el resultado de producción:

```sh
npm run build
npm run preview
```

La compilación comprueba TypeScript y genera el sitio estático en `dist/`. Sirve esa carpeta desde un servidor HTTP que resuelva el archivo `index.html` de cada directorio. El sitio incluye Inicio (`/`), Patrocinadores (`/patrocinadores/`) y Donativos (`/donativos/`).

## Completar el contenido

Edita [src/content.ts](src/content.ts) y vuelve a compilar.

| Campo | Qué agregar |
| --- | --- |
| `film.youtubeId` | El identificador de 11 caracteres del tráiler oficial ya configurado. El reproductor se prepara al acercarse a la sección y comienza al pulsar el botón. Con ahorro de datos o conexión 2G se prepara al interactuar. Al cerrar se pausa y se reutiliza en la siguiente apertura. |
| `donationAccount` | Titular (`beneficiary`), banco (`bank`) y CLABE (`clabe`) autorizados para recibir transferencias. La página muestra los datos cuando los tres campos están completos. |
| `socialLinks` | Los enlaces oficiales de Instagram, Facebook, YouTube y TikTok. Se muestran en el pie de las tres páginas. `instagramUrl` también se usa en el botón de patrocinio. |
| `sponsors` | El nombre y el nombre base del archivo WebP de cada patrocinador. Los logotipos están en `public/media/sponsors/`. |
| `cast` | El nombre de cada personaje, el de su intérprete y, si se facilita un retrato oficial, su archivo en `public/media/`. Las fichas siguen el orden de las caras en el póster de izquierda a derecha. |
| `src/MakingOf.tsx` | Texto e imágenes de la página «¿Cómo lo hicimos?». |

## Sustituir los recursos de imagen

- **Logo**. `public/media/logo-blanco.webp` aparece en la cabecera y el pie. `logo-blanco.png` es la versión blanca con canal alfa para reutilizar. `logo-color.webp` es la versión con el tratamiento bicolor original. Las tres incluyen la leyenda «De verde a rojo» presente en el arte fuente.
- **Póster**. Los tres WebP `poster-elenco-{760,1280,1680}.webp` provienen de `Poster 1 digital-Photoroom.png` y conservan a los cuatro personajes sobre transparencia. Los retratos `personaje-{1,2,3,4}.webp` se recortaron de esa misma imagen. Las cuatro capas animadas `poster-capa-{1,2,3,4}.webp` se recortaron del mismo póster. Si cambias la composición, actualiza los recortes y sus posiciones en `posterLayers` de `src/content.ts` y las dimensiones y el texto alternativo en `src/App.tsx`.
- **Tráiler**. `trailer-portada-640.webp` y `trailer-portada-1280.webp` se exportaron de un fotograma del tráiler oficial. Sustitúyelos manteniendo el encuadre 16:9 para conservar el diseño. [Fotograma original](https://i.ytimg.com/vi/iYGpbixjtq0/maxres1.jpg)
- **Patrocinadores**. Los logotipos se extrajeron de `PDF lona fondo horizontal.pdf` y se exportaron como WebP monocromos sobre transparencia.
- **Rodaje**. Las fotos de claqueta, rodaje y equipo viven en `public/media/`. La foto ambiental de la portada y el grano se empaquetan desde `src/assets/`.

## Movimiento y accesibilidad

Las secciones y los logotipos tienen entradas breves al aparecer en pantalla. GSAP sincroniza las cuatro capas del póster con el desplazamiento en escritorio y móvil, con un movimiento suave al pasar el cursor en escritorio. El póster estático se muestra mientras cargan las capas y con movimiento reducido. El sitio respeta la preferencia de movimiento reducido y ofrece un enlace para saltar al contenido, navegación por teclado, pestañas con flechas y cierre del reproductor con Escape.

## Galería y fichas

La galería usa tres fotografías reales del rodaje. Cada foto abre un visor con zoom y navegación por flechas. La página `/como-lo-hicimos/` amplía el texto de producción suministrado. Las fichas del cast toman nombres y retratos de `cast` en `src/content.ts`. Los créditos sin confirmar se muestran como pendientes.

## Imagen al compartir

Las cuatro páginas incluyen título, descripción, Open Graph y tarjeta de imagen grande. La imagen JPEG de 1200 × 630 está en `public/media/compartir-poster.jpg` y usa el logo y los personajes del póster suministrado. Su URL absoluta apunta al archivo público de este repositorio en GitHub.

Cuando se publique el sitio, configura `SITE_URL` con su dirección HTTPS, incluida la subcarpeta si existe, y ejecuta `npm run build`. Vite generará la URL canónica y `og:url` de cada página. Por ejemplo, `SITE_URL=https://dominio-oficial.mx/ npm run build`, sustituyendo el dominio por el real.

La vista previa de WhatsApp requiere que el enlace de la página sea público. El enlace local sirve para revisar el sitio en este equipo.
