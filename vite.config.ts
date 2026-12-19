import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const { SITE_URL } = loadEnv(mode, process.cwd(), 'SITE_')
  const publicSite = SITE_URL ? new URL(SITE_URL.endsWith('/') ? SITE_URL : SITE_URL + '/') : null
  if (publicSite && publicSite.protocol !== 'https:') throw new Error('SITE_URL debe usar HTTPS')

  return {
    plugins: [
      react(),
      {
        name: 'public-page-url',
        transformIndexHtml: {
          order: 'pre',
          handler(html, context) {
            if (!publicSite) return html
            const relativePage = context.path.replace(/^\//, '').replace(/index\.html$/, '')
            const url = new URL(relativePage, publicSite).href
            return {
              html,
              tags: [
                { tag: 'meta', attrs: { property: 'og:url', content: url }, injectTo: 'head' },
                { tag: 'link', attrs: { rel: 'canonical', href: url }, injectTo: 'head' },
              ],
            }
          },
        },
      },
    ],
    base: './',
    build: {
      rolldownOptions: {
        input: ['index.html', 'patrocinadores/index.html', 'donativos/index.html', 'como-lo-hicimos/index.html']
          .map(file => fileURLToPath(new URL(file, import.meta.url))),
      },
    },
  }
})
