export const film = {
  title: 'Café Explosivo de Juárez: De verde a rojo',
  tagline: 'Una película hecha con poco recurso, pero con mucha pasión.',
  synopsis: 'Un mismo robo, distintas perspectivas. En una ciudad ficticia inspirada en Xicotepec de Juárez, un elenco coral se reparte el protagonismo y enfrenta las consecuencias.',
  youtubeId: 'iYGpbixjtq0',
}

export const donationAccount = {
  beneficiary: 'Jesús Gael Escamilla Pelcastre',
  bank: 'Mercado Pago W',
  clabe: '722969015062399341',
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
  { name: 'TECSM', logo: 'tecsm' },
]

// Positions and sizes, as percentages of the complete poster.
export const posterLayers = [
  { image: 'poster-capa-3.webp', left: 51.7969, top: 1.8382, width: 34.375, height: 85.5392, x: 2, y: -3 },
  { image: 'poster-capa-2.webp', left: 20.3906, top: 0, width: 49.4531, height: 98.1618, x: 1, y: 2 },
  { image: 'poster-capa-1.webp', left: 0, top: 1.5931, width: 38.125, height: 96.4461, x: -2, y: -4 },
  { image: 'poster-capa-4.webp', left: 43.4375, top: 39.2157, width: 56.5625, height: 60.7843, x: 3, y: 5 },
]

export const cast = [
  { character: 'Héctor', actor: 'Jaime Rendon', photo: 'cast/hector.webp', position: 'center 22%' },
  { character: 'Duncan', actor: 'Harold Peralta', photo: 'cast/duncan.webp', position: 'center 25%' },
  { character: 'Felipe', actor: 'Enrique García', photo: 'cast/felipe.webp', position: 'center 42%' },
  { character: 'Daniel de Jesús "Danchu"', actor: 'Diego Hernández "Yiyo"', photo: 'cast/danchu.webp', position: 'center 35%' },
  { character: 'Chombo', actor: 'Sr. Luif', photo: 'cast/chombo.webp', position: 'center 18%' },
  { character: 'Chilaquil', actor: 'Álvaro "AXO" Huerta', photo: 'cast/chilaquil.webp', position: 'center 20%' },
  { character: 'Sienna Moraz', actor: 'Lili Escamilla', photo: 'cast/sienna-moraz.webp', position: 'center 16%' },
  { character: 'Samuel Cruz "el piraña"', actor: 'Luis Platonx', photo: 'cast/samuel-cruz.webp', position: 'center 20%' },
  { character: 'Yuli', actor: 'Ale Santamaría', photo: 'cast/yuli.webp', position: 'center 20%' },
  { character: 'Rebeca', actor: 'Victoria Ramírez', photo: 'cast/rebeca.webp', position: 'center 25%' },
  { character: 'Felicia (mamá de Duncan)', actor: 'Nere Cabrera', photo: 'cast/felicia.webp', position: '62% 24%' },
]

export const crew = [
  { name: 'Pan J. Gael', role: 'Escritor · Director · Director de fotografía · Editor', photo: 'crew/pan-j-gael.webp', position: 'center 25%' },
  { name: 'Alan Rivera', role: 'Diseñador sonoro · Microfonista · Edición de sonido', photo: 'crew/alan-rivera.webp', position: '60% 25%' },
  { name: 'Jesús Márquez', role: 'Diseño de producción · Diseño de utilería · Diseño gráfico', photo: 'crew/jesus-marquez.webp', position: 'center 22%' },
  { name: 'Juan Yagami', role: 'Cámara · Fotografía adicional · Asistente de iluminación', photo: 'crew/juan-yagami.webp', position: 'center 22%' },
  { name: 'Valeria Rivera A.', role: 'Asistente de dirección', photo: 'crew/valeria-rivera.webp', position: 'center 25%' },
  { name: 'Ale Santamaría', role: 'Logística · Cámara', photo: 'crew/ale-santamaria.webp', position: 'center 20%' },
  { name: 'Lalo Cabrera', role: 'Asistente de producción', photo: 'crew/lalo-cabrera.webp', position: 'center 20%' },
  { name: 'Santiago Morales', role: 'Productor asociado', photo: 'crew/santiago-morales.webp', position: 'center 24%' },
  { name: 'Ilse Escamilla', role: 'Asistente de producción', photo: 'crew/ilse-escamilla.webp', position: 'center 20%' },
]
