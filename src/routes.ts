const entry = document.getElementById('root')?.dataset.page
export const page = entry === 'patrocinadores' || entry === 'donativos' || entry === 'como-lo-hicimos' ? entry : 'inicio'

const root = page === 'inicio' ? './' : '../'

export const routes = {
  makingOf: `${root}como-lo-hicimos/`,
  sponsors: `${root}patrocinadores/`,
  donations: `${root}donativos/`,
}

export const homeSection = (id: string) => `${page === 'inicio' ? '' : root}#${id}`
export const media = (file: string) => `${root}media/${file}`
