import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Volume2, VolumeX, X, ZoomIn } from 'lucide-react'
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
          <span>{caption}<ZoomIn size={17} /></span>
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
          <p aria-live="polite">{gallery[selected].caption} <small>{selected + 1} / {gallery.length}</small></p>
          <button onClick={() => move(1)} aria-label="Foto siguiente"><ChevronRight /></button>
        </div>
      </div>}
    </Modal>
  </section>
}

export function SoundToggle() {
  const [enabled, setEnabled] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const sound = useRef<AudioContext | null>(null)

  useEffect(() => () => { void sound.current?.close() }, [])
  useEffect(() => {
    const pause = () => {
      if (document.hidden || document.querySelector('dialog[open]')) {
        void sound.current?.suspend()
      } else if (enabled) {
        void sound.current?.resume()
      }
    }
    document.addEventListener('visibilitychange', pause)
    const observer = new MutationObserver(pause)
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] })
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', pause) }
  }, [enabled])

  async function toggle() {
    try {
      if (enabled) {
        await sound.current?.suspend()
        setEnabled(false)
        return
      }
      if (!sound.current) {
        const audio = new AudioContext()
        sound.current = audio
        const volume = audio.createGain()
        volume.gain.setValueAtTime(0, audio.currentTime)
        volume.gain.linearRampToValueAtTime(0.022, audio.currentTime + 1.8)
        volume.connect(audio.destination)
        for (const frequency of [65.406, 98, 130.813]) {
          const tone = audio.createOscillator()
          const envelope = audio.createGain()
          tone.type = 'sine'
          tone.frequency.value = frequency
          envelope.gain.value = 0.33
          tone.connect(envelope).connect(volume)
          tone.start()
        }
      }
      await sound.current.resume()
      setEnabled(true)
    } catch {
      await sound.current?.close().catch(() => {})
      sound.current = null
      setUnavailable(true)
    }
  }

  return <button className="sound-toggle" aria-pressed={enabled} disabled={unavailable} onClick={() => void toggle()}>
    {enabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
    {unavailable ? 'Audio no disponible' : enabled ? 'Silenciar ambiente' : 'Activar ambiente'}
  </button>
}
