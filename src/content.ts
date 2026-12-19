export const film = {
  title: 'Café Explosivo de Juárez: De verde a rojo',
  tagline: 'Una película hecha con poco recurso, pero con mucha pasión.',
  synopsis: 'Un mismo robo, distintas perspectivas. En una ciudad ficticia inspirada en Xicotepec de Juárez, un elenco coral se reparte el protagonismo y enfrenta las consecuencias.',
  youtubeId: 'iYGpbixjtq0',
}

export const donationAccount = {
  beneficiary: '',
  bank: '',
  clabe: '',
}

export const instagramUrl = 'https://www.instagram.com/cafexplosivodejuarez.oficial?vrfl=dmdncG9vcm1yazc0'

export const socialLinks = [
  { id: 'instagram', label: 'Instagram', url: instagramUrl },
  { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/share/1C6k7hUoKo/' },
  { id: 'youtube', label: 'YouTube', url: 'https://youtube.com/@cafeexplosivodejuarezoficial?si=UL1LsaRNPy-E2B7U' },
  { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@deverdearojo.oficial?_r=1&_t=ZS-9BSGQUI6n2b' },
] as const

export const sponsors = [
  { name: 'Lukka', logo: 'lukka' },
  { name: 'Puemon', logo: 'puemon' },
  { name: 'Notaría Pública 4', logo: 'notaria-4' },
  { name: 'Óptica Londres', logo: 'optica-londres' },
  { name: 'Novedades y Deportes Liz', logo: 'deportes-liz' },
  { name: 'La Ilusión', logo: 'la-ilusion' },
  { name: 'Farmacia Hidalgo', logo: 'farmacia-hidalgo' },
  { name: 'Café Delicias de Xicotepec', logo: 'delicias-de-xicotepec' },
  { name: 'Salón Princess', logo: 'salon-princess' },
  { name: 'Yagami', logo: 'yagami' },
  { name: 'Perfiles y Herrajes El Taller', logo: 'el-taller' },
  { name: 'Hotel Tres Reinas', logo: 'tres-reinas' },
  { name: 'CVF y Asociados', logo: 'cvf' },
  { name: 'Habala Joyería', logo: 'habala' },
]

// Positions and sizes, as percentages of the complete poster.
export const posterLayers = [
  { image: 'poster-capa-3.webp', left: 51.7969, top: 1.8382, width: 34.375, height: 85.5392, x: 2, y: -3 },
  { image: 'poster-capa-2.webp', left: 20.3906, top: 0, width: 49.4531, height: 98.1618, x: 1, y: 2 },
  { image: 'poster-capa-1.webp', left: 0, top: 1.5931, width: 38.125, height: 96.4461, x: -2, y: -4 },
  { image: 'poster-capa-4.webp', left: 43.4375, top: 39.2157, width: 56.5625, height: 60.7843, x: 3, y: 5 },
]

export const cast = [
  { character: '', actor: '', photo: 'personaje-1.webp' },
  { character: '', actor: '', photo: 'personaje-2.webp' },
  { character: '', actor: '', photo: 'personaje-3.webp' },
  { character: '', actor: '', photo: 'personaje-4.webp' },
]

export const production = [
  {
    title: 'El origen',
    photo: 'claqueta',
    alt: 'Integrante del equipo con una claqueta durante el rodaje.',
    text: 'A los 19 años, Jesús Gael Escamilla Pelcastre, conocido como Pan J. Gael, tomó un guion personal titulado EGO y lo convirtió en un largometraje. Escribió, dirigió y produjo el proyecto en su ciudad de origen, Xicotepec de Juárez.',
  },
  {
    title: 'El rodaje',
    photo: 'rodaje',
    alt: 'Equipo de cámara filmando a dos actores en un interior de Xicotepec.',
    text: 'Cerca de 50 personas de Xicotepec y la región acudieron al casting. El rodaje comenzó el 1 de julio de 2026, con 12 personas detrás de cámaras y 8 intérpretes principales. El clima de Xicotepec fue uno de los mayores retos de la filmación.',
  },
  {
    title: 'La historia',
    photo: 'equipo',
    alt: 'Integrantes de la producción en una camioneta durante el rodaje.',
    text: 'La ciudad ficticia del filme toma sus calles y su habla de Xicotepec. Lugares como la Xochipila y el Zócalo aparecen en pantalla junto con las calles cotidianas. Del mismo robo surgen perspectivas que cruzan el drama, la acción y la sátira.',
  },
]
