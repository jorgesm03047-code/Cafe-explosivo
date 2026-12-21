import { ArrowRight } from 'lucide-react'
import { cast, crew } from './content'
import { media, routes } from './routes'

export function CastPage() {
  return (
    <section className="support-page crew-page section-pad" aria-labelledby="cast-title">
      <div className="wrap">
        <div className="crew-intro" data-reveal>
          <p className="eyebrow section-label">Elenco</p>
          <h1 id="cast-title">Cast</h1>
          <p className="support-lead">El elenco de Café Explosivo de Juárez: De verde a rojo.</p>
        </div>
        <div className="cast-grid">
          {cast.map(({ character, actor, photo, position }, index) => (
            <article className="cast-card" data-reveal key={photo}>
              <div className="cast-portrait">
                <img src={media(photo)} width="294" height="345" loading="lazy" alt={character || `Personaje ${index + 1}`} style={position ? { objectPosition: position } : undefined} />
                <span className="grain" />
              </div>
              <div className="cast-label">
                <h2>{character || `Personaje ${index + 1}`}</h2>
                <p>{actor || 'Intérprete por confirmar'}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="support-links crew-links" data-reveal>
          <a className="inline-link" href={routes.production}>Conoce a la producción <ArrowRight size={17} /></a>
          <a className="inline-link" href={routes.makingOf}>¿Cómo lo hicimos? <ArrowRight size={17} /></a>
        </div>
      </div>
    </section>
  )
}

export function Crew() {
  return (
    <section className="support-page crew-page section-pad" aria-labelledby="crew-title">
      <div className="wrap">
        <div className="crew-intro" data-reveal>
          <p className="eyebrow section-label">Detrás de cámaras</p>
          <h1 id="crew-title">Producción</h1>
          <p className="support-lead">El equipo que hizo posible Café Explosivo de Juárez: De verde a rojo detrás de cámaras.</p>
        </div>
        <div className="cast-grid">
          {crew.map(({ name, role, photo, position }) => (
            <article className="cast-card" data-reveal key={photo}>
              <div className="cast-portrait">
                <img src={media(photo)} width="294" height="345" loading="lazy" alt={name} style={position ? { objectPosition: position } : undefined} />
                <span className="grain" />
              </div>
              <div className="cast-label">
                <h2>{name}</h2>
                <p>{role}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="support-links crew-links" data-reveal>
          <a className="inline-link" href={routes.cast}>Conoce al elenco <ArrowRight size={17} /></a>
          <a className="inline-link" href={routes.makingOf}>¿Cómo lo hicimos? <ArrowRight size={17} /></a>
        </div>
      </div>
    </section>
  )
}
