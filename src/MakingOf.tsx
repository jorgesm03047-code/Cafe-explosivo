import streetPhoto from './assets/calle-1200.webp'
import streetPhotoSmall from './assets/calle-640.webp'
import { ArrowRight } from 'lucide-react'
import { homeSection, media } from './routes'

const chapters = [
  {
    title: 'De un guion personal a una película',
    photo: 'origen',
    alt: 'Autorretrato de un joven con gafas y camisa a cuadros en un interior.',
    paragraphs: [
      'Jesús Gael Escamilla Pelcastre, conocido como Pan J. Gael, comenzó este proyecto a los 19 años en Xicotepec de Juárez. Lo que nació como un guion personal acabaría convirtiéndose en Café Explosivo de Juárez: De verde a rojo.',
      'El primer título del guion fue EGO. A partir de ese punto de partida, Pan J. Gael asumió la escritura, la dirección y la producción del largometraje. La idea fue tomando forma con la participación de personas de su ciudad y de la región.',
    ],
  },
  {
    title: 'Encontrar a quienes darían vida a la historia',
    photo: 'equipo',
    alt: 'Integrantes del equipo reunidos en una camioneta.',
    paragraphs: [
      'La preproducción comenzó con la búsqueda del elenco. Cerca de 50 personas de Xicotepec y sus alrededores acudieron al casting. De ese proceso surgió el grupo de intérpretes que llevaría los personajes del guion a la pantalla.',
      'La producción reunió a 12 personas detrás de cámaras y 8 actores principales. La disponibilidad y el esfuerzo del equipo permitieron avanzar en la filmación.',
    ],
  },
  {
    title: 'Rodar en Xicotepec',
    photo: 'rodaje',
    alt: 'Equipo de cámara preparando una escena en un interior de Xicotepec.',
    paragraphs: [
      'Las filmaciones comenzaron el 1 de julio de 2026, aproximadamente un mes después de seleccionar al elenco final. El clima de Xicotepec fue uno de los principales retos del rodaje y ocasionó algunos retrasos.',
      'La mirada de la película se detiene en las calles comunes por las que transitan sus habitantes. La Xochipila y el Zócalo también aparecen en el filme, dentro de un recorrido que busca retratar la vida cotidiana de la ciudad.',
    ],
  },
]

export function MakingOf() {
  return <article className="support-page making-page section-pad" aria-labelledby="making-title">
    <div className="wrap">
      <header className="making-intro" data-reveal>
        <h1 id="making-title">¿Cómo lo hicimos?</h1>
        <p>El camino de un guion personal a un largometraje hecho en Xicotepec de Juárez.</p>
      </header>
      {chapters.map(({ title, photo, alt, paragraphs }) => <section className="making-chapter" key={photo}>
        <div data-reveal><h2>{title}</h2>{paragraphs.map(text => <p key={text}>{text}</p>)}</div>
        <figure data-reveal><img src={media(`${photo}-1200.webp`)}
          srcSet={`${media(`${photo}-640.webp`)} 640w, ${media(`${photo}-1200.webp`)} 1200w`}
          sizes="(max-width: 820px) 90vw, 45vw" width="1200" height="800" loading="lazy" alt={alt} /></figure>
      </section>)}
      <section className="making-chapter making-story" aria-labelledby="making-story-title">
        <div data-reveal>
        <h2 id="making-story-title">Una ciudad, distintas perspectivas</h2>
        <p>La historia sigue a un elenco coral que se reparte el protagonismo. Un mismo robo se cuenta desde distintas perspectivas, junto con las consecuencias que provoca. La ciudad ficticia del relato, llamada Ciudad de Juárez, está inspirada en Xicotepec de Juárez.</p>
        <p>Los diálogos recogen la jerga mexicana y la diversidad de modismos de sus habitantes. El drama y la acción conviven con la sátira social y política, mediante personajes y conversaciones que aportan ligereza a una historia intensa.</p>
        <a className="inline-link" href={homeSection('elenco')}>Conoce al elenco <ArrowRight size={17} /></a>
        </div>
        <figure data-reveal>
          <img src={streetPhoto} srcSet={`${streetPhotoSmall} 640w, ${streetPhoto} 1200w`}
            sizes="(max-width: 820px) 90vw, 45vw" width="1200" height="800" loading="lazy"
            alt="Cuatro integrantes del proyecto al aire libre, con las calles y las montañas de Xicotepec al fondo." />
        </figure>
      </section>
    </div>
  </article>
}
