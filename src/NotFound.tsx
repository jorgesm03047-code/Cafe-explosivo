import { ArrowLeft, Play } from 'lucide-react'
import { homeSection, media } from './routes'

const alibis = [
  { photo: 'personaje-1.webp', quote: '«¿Quién movió esta página?»', alt: 'Personaje de camisa a cuadros gris mirando sorprendido.' },
  { photo: 'personaje-2.webp', quote: '«Te dije que esa ruta no era.»', alt: 'Personaje de camisa a cuadros azul mirando molesto.' },
  { photo: 'personaje-3.webp', quote: '«¡Yo ni toqué el enlace!»', alt: 'Personaje de gorro rojo mirando asustado.' },
  { photo: 'personaje-4.webp', quote: '«Ya pásalo de verde a rojo y vámonos.»', alt: 'Personaje de gorro verde mirando hacia arriba.' },
]

export function NotFound() {
  return (
    <section className="support-page not-found-page section-pad" aria-labelledby="not-found-title">
      <div className="wrap">
        <div className="not-found-intro" data-reveal>
          <p className="eyebrow section-label">Error 404 · Toma perdida</p>
          <h1 id="not-found-title">
            <span className="not-found-code" aria-hidden="true"><em>4</em>0<em>4</em></span>
            Aquí no fue el robo
          </h1>
          <p className="support-lead">
            Cuatro perspectivas distintas y nadie se hace responsable de esta ruta. Mejor regrésate al inicio antes de que la cosa pase de verde a rojo.
          </p>
          <div className="not-found-actions">
            <a className="button primary" href={homeSection('inicio')}><ArrowLeft size={17} /> Volver al inicio</a>
            <a className="button quiet" href={homeSection('trailer')}><Play size={16} fill="currentColor" /> Ver tráiler</a>
          </div>
        </div>
        <div className="cast-grid not-found-cast" aria-label="Reacciones de los personajes">
          {alibis.map(({ photo, quote, alt }) => (
            <figure className="cast-card not-found-card" data-reveal key={photo}>
              <div className="cast-portrait">
                <img src={media(photo)} width="294" height="345" alt={alt} />
                <span className="grain" />
              </div>
              <figcaption className="not-found-quote">{quote}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
