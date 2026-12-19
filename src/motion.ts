import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function mountHero(hero: HTMLElement, poster: HTMLElement) {
  const layers = [...poster.querySelectorAll<HTMLImageElement>('[data-layer-src]')]
  const desktop = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 900px)')
  let mounted = true
  let stopPointer: (() => void) | undefined
  let layerObserver: IntersectionObserver | undefined
  let visibilityObserver: IntersectionObserver | undefined
  let updateVisibility: (() => void) | undefined

  const context = gsap.context(() => {
    gsap.from('[data-hero-copy] > *', {
      y: 10, opacity: 0.78, duration: 0.6, stagger: 0.065, ease: 'power2.out', clearProps: 'transform,opacity',
    })

    const timeline = gsap.timeline({
      defaults: { ease: 'none', duration: 1 },
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.35, invalidateOnRefresh: true },
    })

    const distance = () => Math.min(1, poster.clientWidth / 750)
    timeline.to(poster, { y: () => 40 * distance() }, 0)
      .to(layers, {
        x: (_, layer: HTMLImageElement) => Number(layer.dataset.x) * distance(),
        y: (_, layer: HTMLImageElement) => Number(layer.dataset.y) * 1.6 * distance(),
      }, 0)
      .to('.city', { y: () => 14 * distance() }, 0)
      .to('.scene-light', { '--light-intensity': .5 }, 0)
      .to('.scene-orbit', { rotation: -9 }, 0)

    const drift = layers.map((layer, index) => gsap.to(layer, {
      '--drift-x': [1.2, -.9, -1.4, .8][index],
      '--drift-y': [-2.4, 1.8, -1.6, 2.8][index],
      duration: 2.8 + index * .45,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      paused: true,
    }))
    let inView = false
    updateVisibility = () => {
      drift.forEach(tween => tween.paused(!inView || document.hidden || poster.dataset.layered !== 'true'))
    }
    visibilityObserver = new IntersectionObserver(entries => {
      inView = entries.some(entry => entry.isIntersecting)
      updateVisibility?.()
    })
    visibilityObserver.observe(hero)
    document.addEventListener('visibilitychange', updateVisibility)

    if (desktop.matches) {
      const offset = gsap.quickTo(poster, 'x', { duration: 0.65, ease: 'power3.out' })
      const pointer = layers.map(layer => ({
        x: gsap.quickTo(layer, '--pointer-x', { duration: .75, ease: 'power3.out' }),
        y: gsap.quickTo(layer, '--pointer-y', { duration: .75, ease: 'power3.out' }),
      }))

      const move = (event: PointerEvent) => {
        const rect = hero.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - .5
        const y = (event.clientY - rect.top) / rect.height - .5
        offset(x * 10)
        pointer.forEach((layer, index) => {
          layer.x(x * (index + 1) * 2)
          layer.y(y * (index + 1) * 1.2)
        })

      }
      const reset = () => {
        offset(0)
        pointer.forEach(layer => { layer.x(0); layer.y(0) })

      }
      hero.addEventListener('pointermove', move)
      hero.addEventListener('pointerleave', reset)
      stopPointer = () => {
        hero.removeEventListener('pointermove', move)
        hero.removeEventListener('pointerleave', reset)
      }
    }

    layerObserver = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      layerObserver?.disconnect()

      void Promise.all(layers.map(layer => {
        if (!layer.getAttribute('src')) layer.src = layer.dataset.layerSrc!
        return layer.decode()
      })).then(() => {
        if (mounted) {
          poster.dataset.layered = 'true'
          updateVisibility?.()
        }
      }).catch(() => {})
    })
    layerObserver.observe(hero)
  }, hero)

  return () => {
    mounted = false
    layerObserver?.disconnect()
    visibilityObserver?.disconnect()
    if (updateVisibility) document.removeEventListener('visibilitychange', updateVisibility)
    delete poster.dataset.layered
    stopPointer?.()
    context.revert()
  }
}

export function mountMotion(root: HTMLElement) {
  const reveal = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue
      target.setAttribute('data-revealing', '')
      reveal.unobserve(target)
    }
  }, { rootMargin: '0px 0px -6% 0px' })

  const blocks = root.querySelectorAll('[data-reveal]')
  blocks.forEach(block => reveal.observe(block))

  const hero = root.querySelector<HTMLElement>('.hero')
  const poster = hero?.querySelector<HTMLElement>('[data-parallax]')
  const stopHero = hero && poster ? mountHero(hero, poster) : undefined

  return () => {
    reveal.disconnect()
    blocks.forEach(block => block.removeAttribute('data-revealing'))
    stopHero?.()
  }
}
