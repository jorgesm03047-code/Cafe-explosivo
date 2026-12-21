const entry = document.getElementById('root')?.dataset.page
export const page = entry === 'patrocinadores' || entry === 'donativos' || entry === 'como-lo-hicimos' || entry === 'produccion' || entry === 'cast' || entry === '404' ? entry : 'inicio'

const root = page === '404' ? '/' : page === 'inicio' ? './' : '../'

export const routes = {
  makingOf: `${root}como-lo-hicimos/`,
  cast: `${root}cast/`,
  production: `${root}produccion/`,
  sponsors: `${root}patrocinadores/`,
  donations: `${root}donativos/`,
}

export const homeSection = (id: string) => `${page === 'inicio' ? '' : root}#${id}`
export const media = (file: string) => `${root}media/${file}`
