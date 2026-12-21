# Café Explosivo de Juárez · De verde a rojo

Sitio oficial de la película independiente de Pan J. Gael, rodada en Xicotepec de Juárez, Puebla. Construido con React, TypeScript, Vite y GSAP, y publicado en **https://deverdearojo.online/** mediante Cloudflare Workers Static Assets (`deverdearojo`).

## Páginas del sitio

- **Inicio** (`/`) — Portada con póster en capas y parallax, tráiler oficial, resumen del rodaje, galería con zoom y acceso a donativos.
- **¿Cómo lo hicimos?** (`/como-lo-hicimos/`) — Historia del guion, el casting y el rodaje en Xicotepec de Juárez.
- **Cast** (`/cast/`) — Elenco oficial con retratos y personajes.
- **Producción** (`/produccion/`) — Equipo detrás de cámaras y sus roles.
- **Patrocinadores** (`/patrocinadores/`) — Agradecimiento especial y negocios que apoyaron la película.
- **Donativos** (`/donativos/`) — Información para apoyar el proyecto mediante transferencia bancaria.
- **404** (`/404.html`) — Página personalizada de ruta no encontrada con los personajes del póster.

## Ejecutar y compilar

Usa Node.js 22.12+ o 24 LTS.

```sh
npm ci
npm run dev
```

Para compilar y revisar el resultado de producción:

```sh
npm run build
npm run preview
```

La compilación comprueba TypeScript y genera el sitio estático en `dist/`.

## Administrar el contenido

Edita [src/content.ts](src/content.ts) y vuelve a compilar:

| Campo | Qué contiene |
| --- | --- |
| `film.youtubeId` | Identificador de 11 caracteres del tráiler oficial en YouTube (`youtube-nocookie.com`). Se precarga al acercarse a la sección (salvo con ahorro de datos o 2G) y se pausa/reutiliza al cerrar el diálogo. |
| `donationAccount` | Titular (`beneficiary`), banco (`bank`) y CLABE (`clabe`) para transferencias. Cuando los tres campos están completos se muestran automáticamente en `/donativos/`. |
| `socialLinks` | Enlaces oficiales de Instagram, Facebook, YouTube y TikTok en el pie de todas las páginas. `instagramUrl` también se usa en el botón de patrocinio. |
| `sponsors` | Nombre y archivo WebP de cada patrocinador en `public/media/sponsors/`. |
| `cast` | Lista ordenada del elenco (personaje, intérprete, foto en `public/media/cast/` y encuadre `position`). |
| `crew` | Lista ordenada del equipo de producción (nombre, rol, foto en `public/media/crew/` y encuadre `position`). |
| `src/MakingOf.tsx` | Texto e imágenes de la página «¿Cómo lo hicimos?». |

## Recursos de imagen

- **Logo**: `public/media/logo-blanco.webp` en cabecera y pie (`logo-blanco.png` y `logo-color.webp` como respaldo).
- **Póster y 404**: `poster-elenco-{760,1280,1680}.webp` y las capas animadas `poster-capa-{1..4}.webp` para el hero; `personaje-{1..4}.webp` para la página `404.html`.
- **Tráiler**: `trailer-portada-{640,1280}.webp` en formato 16:9.
- **Elenco y Producción**: retratos optimizados en WebP dentro de `public/media/cast/` y `public/media/crew/`.
- **Patrocinadores**: logotipos extraídos en alta resolución y WebP sin pérdida desde `PDF lona fondo horizontal.pdf` en `public/media/sponsors/` (más `tecsm.webp` con soporte de máscara estándar y `-webkit-mask` para Safari).
- **Rodaje**: fotografías en `public/media/`; fondo de calle y grano cinematográfico en `src/assets/`.

## Movimiento y accesibilidad

GSAP sincroniza las capas del póster con el desplazamiento y el puntero en escritorio, pausando la animación cuando el hero sale de vista o la pestaña está oculta. El sitio respeta `prefers-reduced-motion`, incluye enlace para saltar al contenido, navegación por teclado, diálogos `<dialog>` nativos y `@view-transition`.

## Metadatos y despliegue

[vite.config.ts](vite.config.ts) inyecta automáticamente `og:url`, `og:image`, `og:image:secure_url`, `twitter:image` y `canonical` apuntando a `https://deverdearojo.online/` (sobrescribible con `SITE_URL=https://otro-dominio.com/ npm run build`). La imagen de vista previa (`1200 × 630`) está en `public/media/compartir-poster.jpg`.

## Aviso y licencia

Este sitio tiene fines exclusivamente informativos y de difusión cultural y apoyo voluntario (donativos) para la película independiente *Café Explosivo de Juárez: De verde a rojo*. Consulta [LICENSE](LICENSE) para más detalles.
