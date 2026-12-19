import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { media } from './routes'

export function Modal({ open, title, children, onClose }: { open: boolean; title: string; children: ReactNode; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const element = dialog.current!
    const overflow = document.body.style.overflow
    element.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = overflow
      previous?.focus()
    }
  }, [open])
  return <dialog ref={dialog} className="experience-dialog" aria-label={title} onCancel={onClose}
    onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <button className="experience-close" onClick={onClose} aria-label="Cerrar"><X /></button>
    {open && children}
  </dialog>
}

const gallery = [
  { image: 'rodaje', caption: 'Preparación de una escena', alt: 'Equipo filmando a dos actores en un interior de Xicotepec.' },
  { image: 'claqueta', caption: 'Antes de la toma', alt: 'Integrante del equipo sosteniendo la claqueta del rodaje.' },
  { image: 'equipo', caption: 'Entre escenas', alt: 'Integrantes de la producción reunidos en una camioneta.' },
]

export function Gallery() {
  const [selected, setSelected] = useState<number | null>(null)
  const [zoomed, setZoomed] = useState(false)
  const move = (offset: number) => {
    setSelected(current => current === null ? null : (current + offset + gallery.length) % gallery.length)
    setZoomed(false)
  }
  return <section className="gallery section-pad" aria-labelledby="gallery-title">
    <div className="wrap">
      <div className="section-intro" data-reveal><h2 id="gallery-title">Desde el rodaje</h2><p>Un vistazo al trabajo detrás de cada escena.</p></div>
      <div className="gallery-grid">
        {gallery.map(({ image, caption, alt }, index) => <button className="gallery-print" data-reveal key={image}
          onClick={() => { setSelected(index); setZoomed(false) }} aria-label={`Ampliar imagen. ${caption}`}>
          <img src={media(`${image}-640.webp`)} width="640" height="426" loading="lazy" alt={alt} />
        </button>)}
      </div>
    </div>
    <Modal open={selected !== null} title="Fotografías del rodaje" onClose={() => setSelected(null)}>
      {selected !== null && <div className="gallery-viewer" onKeyDown={event => {
        if (event.key === 'ArrowRight') { event.preventDefault(); move(1) }
        if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) }
      }}>
        <div className={zoomed ? 'gallery-zoom zoomed' : 'gallery-zoom'}>
          <button onClick={() => setZoomed(!zoomed)} aria-label={zoomed ? 'Reducir imagen' : 'Acercar imagen'} aria-pressed={zoomed}>
            <img src={media(`${gallery[selected].image}-1200.webp`)} alt={gallery[selected].alt} />
          </button>
        </div>
        <div className="gallery-controls">
          <button onClick={() => move(-1)} aria-label="Foto anterior"><ChevronLeft /></button>
          <p aria-live="polite"><span className="sr-only">Fotografía </span>{selected + 1} / {gallery.length}</p>
          <button onClick={() => move(1)} aria-label="Foto siguiente"><ChevronRight /></button>
        </div>
      </div>}
    </Modal>
  </section>
}
