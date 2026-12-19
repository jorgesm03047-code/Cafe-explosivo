import { Gallery, Modal, SoundToggle } from './Experience'
import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Menu, Play, X } from 'lucide-react'
import { siFacebook, siInstagram, siTiktok, siYoutube } from 'simple-icons'
import { cast, film, posterLayers, production, socialLinks } from './content'
import { homeSection, media, page, routes } from './routes'
import { Donations, Sponsors } from './Support'

const navigation = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'trailer', label: 'Tráiler' },
  { id: 'historia', label: 'La historia' },
  { id: 'elenco', label: 'Cast' },
]

function Brand() {
  return <img className="brand" src={media('logo-blanco.webp')} alt={film.title} width="1200" height="499" />
}

function Header() {
  const [active, setActive] = useState('inicio')
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (page !== 'inicio') return
    const sections = navigation.map(({ id }) => id)
      .map(id => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(entries => {
      const section = entries.find(entry => entry.isIntersecting)
      if (section) setActive(section.target.id)
    }, { rootMargin: '-20% 0px -55% 0px' })

    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="site-header" onKeyDown={event => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <div className="wrap header-inner">
        <a href={homeSection('inicio')} onClick={() => setMenuOpen(false)}><Brand /></a>
        <button className="menu-toggle" ref={menuButton} type="button" aria-controls="navegacion"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav id="navegacion" aria-label="Navegación principal" className={menuOpen ? 'nav open' : 'nav'}>
          {navigation.map(({ id, label }) => (
            <a href={homeSection(id)} key={id} aria-current={page === 'inicio' && active === id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a href={routes.sponsors} aria-current={page === 'patrocinadores' ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}>Patrocinadores</a>
          <a className="button header-donate" href={routes.donations} aria-current={page === 'donativos' ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}>Donativos <ArrowUpRight size={15} /></a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="film-title">
      <div className="hero-scene" aria-hidden="true">
        <div className="city" />
        <div className="scene-light" />
        <div className="scene-orbit"><i /><i /><i /></div>
        <div className="grain hero-grain" />
        <div className="scene-frame"><i /><i /><i /><i /></div>
      </div>
      <div className="hero-poster" data-parallax>
        <picture className="poster-still">
          <img src={media('poster-elenco-1280.webp')}
            srcSet={`${media('poster-elenco-760.webp')} 760w, ${media('poster-elenco-1280.webp')} 1280w, ${media('poster-elenco-1680.webp')} 1680w`}
            sizes="(max-width: 820px) 105vw, (max-width: 1600px) 68vw, 1088px"
            fetchPriority="high" width="1680" height="1071"
            alt="Los cuatro personajes del póster original, dos hombres de camisa a cuadros frente a dos jóvenes con gorros rojo y verde." />
        </picture>
        <div className="poster-layers" aria-hidden="true">
          {posterLayers.map(({ image, left, top, width, height, x, y }) => (
            <img key={image} alt="" data-layer-src={media(image)} data-x={x} data-y={y}
              style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }} />
          ))}
        </div>
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy" data-hero-copy>
          <h1 id="film-title">Café explosivo<br />de Juárez<span className="sr-only">:</span><span className="subtitle"><em>De verde</em> a <em>rojo</em></span></h1>
          <p className="tagline">{film.tagline}</p>
          <div className="hero-actions">
            <a className="button primary" href="#trailer"><Play size={17} fill="currentColor" /> Ver tráiler</a>
            <a className="button quiet" href="#historia">Conoce la historia <ArrowRight size={17} /></a>
          </div>
        </div>
        <div className="hero-caption">
          <a href="#trailer"><ArrowDown size={15} /> Explora la película</a>
          <p><span /> Rodada en Xicotepec de Juárez, Puebla</p>
        </div>
      </div>
    </section>
  )
}

function SectionHeading({ label, title, id }: { label?: string; title: string; id: string }) {
  return <div className="section-heading">{label && <p className="eyebrow section-label">{label}</p>}<h2 id={id}>{title}</h2></div>
}

function Trailer() {
  const dialogue = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [isPlaying, setPlaying] = useState(false)
  const videoId = /^[\w-]{11}$/.test(film.youtubeId) ? film.youtubeId : ''

  return (
    <section className="trailer section-pad" id="trailer" aria-labelledby="trailer-title">
      <div className="wrap">
        <div className="section-intro" data-reveal>
          <SectionHeading title="Mira el tráiler" id="trailer-title" />
          <p>{film.synopsis}</p>
        </div>
        <div className="trailer-screen" data-reveal>
          <div className="screen-art">
            <img width="1280" height="720" src={media('trailer-portada-1280.webp')} loading="lazy"
              srcSet={`${media('trailer-portada-640.webp')} 640w, ${media('trailer-portada-1280.webp')} 1280w`} sizes="(max-width: 820px) 94vw, 90vw" alt="" />
            <div className="screen-vignette" aria-hidden="true" />
            <div className="screen-corners" aria-hidden="true"><i /><i /><i /><i /></div>
          </div>
          <div className="screen-content">
            {videoId ? (
              <button ref={trigger} type="button" className="play-trigger" onClick={() => {
                dialogue.current?.showModal()
                setPlaying(true)
              }}><span className="play-icon"><Play fill="currentColor" /></span> Reproducir en YouTube</button>
            ) : <p className="trailer-pending"><span className="play-icon"><Play fill="currentColor" aria-hidden="true" /></span> Tráiler oficial pendiente</p>}
          </div>
        </div>
      </div>
      {videoId && <dialog className="video-dialog" ref={dialogue} aria-label="Tráiler oficial" onClick={event => {
        if (event.target === event.currentTarget) dialogue.current?.close()
      }} onClose={() => {
        setPlaying(false)
        trigger.current?.focus()
      }}>
        <div className="video-shell">
          <button className="fullscreen-video" onClick={() => {
            const frame = dialogue.current?.querySelector('iframe')
            if (frame?.requestFullscreen) void frame.requestFullscreen().catch(() => {})
          }}>Pantalla completa</button>
          <button className="close-video" type="button" aria-label="Cerrar tráiler" onClick={() => dialogue.current?.close()} autoFocus><X /></button>
          {isPlaying && <iframe title="Tráiler de Café Explosivo de Juárez" src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />}
          <a href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noreferrer">Abrir en YouTube <ArrowUpRight size={15} /></a>
        </div>
      </dialog>}
    </section>
  )
}

function Production() {
  const [chapter, setChapter] = useState(0)
  const { photo, alt } = production[chapter]

  function moveTab(event: KeyboardEvent<HTMLButtonElement>) {
    const offsets: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1 }
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? production.length - 1
      : (chapter + offsets[event.key] + production.length) % production.length
    if (Number.isNaN(next)) return
    event.preventDefault()
    setChapter(next)
    document.getElementById(`chapter-${next}`)?.focus()
  }

  return (
    <section id="historia" className="production section-pad" aria-labelledby="story-title">
      <div className="wrap production-grid">
        <div className="production-copy" data-reveal>
          <SectionHeading label="Detrás de cámaras" title="¿Cómo lo hicimos?" id="story-title" />
          <div className="chapters" role="tablist" aria-label="Historia de la producción">
            {production.map(({ title }, index) => <button type="button" role="tab" key={title} id={`chapter-${index}`}
              aria-selected={index === chapter} aria-controls={`chapter-panel-${index}`} tabIndex={index === chapter ? 0 : -1}
              onClick={() => setChapter(index)} onKeyDown={moveTab}>{title}</button>)}
          </div>
          {production.map(({ text: chapterText }, index) => <div id={`chapter-panel-${index}`} key={index} className="chapter-panel"
            role="tabpanel" aria-labelledby={`chapter-${index}`} hidden={index !== chapter} tabIndex={index === chapter ? 0 : -1}>
            <p>{chapterText}</p>
          </div>)}
          <a className="inline-link" href="#elenco">Conoce al elenco <ArrowRight size={17} /></a>
        </div>
        <figure className="production-photo" data-reveal key={photo}>
          <img width="1200" height="800" src={media(`${photo}-1200.webp`)} srcSet={`${media(`${photo}-640.webp`)} 640w, ${media(`${photo}-1200.webp`)} 1200w`}
            sizes="(max-width: 800px) 90vw, 45vw" loading="lazy" alt={alt} />
          <figcaption><span /> Archivo del rodaje</figcaption>
        </figure>
      </div>
    </section>
  )
}

function Cast() {
  const [selected, setSelected] = useState<number | null>(null)
  const member = selected === null ? null : cast[selected]
  return (
    <section id="elenco" className="cast section-pad" aria-labelledby="cast-title">
      <div className="wrap">
        <div className="section-intro" data-reveal>
          <SectionHeading title="Cast" id="cast-title" />
          <p>Cuatro personajes del póster de la película.</p>
        </div>
        <div className="cast-grid">
          {cast.map(({ character, actor, photo }, index) => (
            <article className="cast-card" data-reveal key={photo}>
              <button className="cast-open" onClick={() => setSelected(index)} aria-label={`Ver ficha de ${character || `Personaje ${index + 1}`}`}>
              <div className="cast-portrait">
                <img src={media(photo)} width="294" height="345" loading="lazy" alt="" />
                <span className="grain" />
              </div>
              <div className="cast-label">
                <h3>{character || `Personaje ${index + 1}`}</h3>
                <p>{actor || 'Intérprete por confirmar'}</p>
              </div>
              <span className="cast-detail-link">Ver ficha <ArrowUpRight size={16} /></span>
              </button>
            </article>
          ))}
        </div>
      </div>
      <Modal open={member !== null} title="Ficha del elenco" onClose={() => setSelected(null)}>
        {member && <div className="cast-profile">
          <img src={media(member.photo)} alt={member.character || `Personaje ${selected! + 1}`} />
          <div><p className="eyebrow">Elenco</p><h2>{member.character || `Personaje ${selected! + 1}`}</h2>
            <p>{member.actor || 'Intérprete por confirmar'}</p>
            <p>Retrato del póster oficial de Café Explosivo de Juárez.</p>
          </div>
        </div>}
      </Modal>
    </section>
  )
}

function HomeSupport() {
  return (
    <section className="home-support" id="donativos" aria-labelledby="donation-title">
      <div className="wrap home-support-inner" data-reveal>
        <div>
          <h2 id="donation-title">Apoya la película</h2>
          <p>Consulta cómo apoyar el proyecto con una transferencia bancaria.</p>
        </div>
        <a className="button primary" href={routes.donations}>Ir a Donativos <ArrowRight size={17} /></a>
      </div>
    </section>
  )
}

const socialIcons = {
  instagram: siInstagram.path,
  facebook: siFacebook.path,
  youtube: siYoutube.path,
  tiktok: siTiktok.path,
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner" data-reveal>
        <a href={homeSection('inicio')}><Brand /></a>
        <p>Una película de Pan J. Gael</p>
        <SoundToggle />
        <nav id="redes" className="footer-social" aria-label="Redes sociales oficiales">
          {socialLinks.map(({ id, label, url }) => (
            <a key={id} href={url} target="_blank" rel="noreferrer" aria-label={label}>
              <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
                <path d={socialIcons[id]} />
              </svg>
            </a>
          ))}
        </nav>
        <a href={homeSection('inicio')} className="back-to-top">Volver al inicio <ArrowUp size={16} /></a>
      </div>
    </footer>
  )
}

function Home() {
  return (
    <>
      <Hero />
      <Trailer />
      <Production />
      <Gallery />
      <Cast />
      <HomeSupport />
    </>
  )
}

export function App() {
  useEffect(() => {
    const root = document.getElementById('root')
    if (!root) return

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    let active = true
    let stop: (() => void) | undefined
    let revision = 0

    function update() {
      const current = ++revision
      stop?.()
      stop = undefined
      if (!motion.matches) return

      void import('./motion').then(({ mountMotion }) => {
        if (root && active && revision === current) stop = mountMotion(root)
      }).catch(() => {})
    }

    update()
    motion.addEventListener('change', update)
    return () => {
      active = false
      motion.removeEventListener('change', update)
      stop?.()
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido" tabIndex={-1}>
        {page === 'patrocinadores' ? <Sponsors /> : page === 'donativos' ? <Donations /> : <Home />}
      </main>
      <Footer />
    </>
  )
}
