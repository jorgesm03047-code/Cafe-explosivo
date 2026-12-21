import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const { SITE_URL } = loadEnv(mode, process.cwd(), 'SITE_')
  const rawSiteUrl = SITE_URL || 'https://deverdearojo.online/'
  const publicSite = new URL(rawSiteUrl.endsWith('/') ? rawSiteUrl : rawSiteUrl + '/')
  if (publicSite.protocol !== 'https:') throw new Error('SITE_URL debe usar HTTPS')

  return {
    plugins: [
      react(),
      {
        name: 'public-page-url',
        transformIndexHtml: {
          order: 'pre',
          handler(html, context) {
            if (context.path === '/404.html') return html
            const relativePage = context.path.replace(/^\//, '').replace(/index\.html$/, '')
            const url = new URL(relativePage, publicSite).href
            const shareImage = new URL('media/compartir-poster.jpg', publicSite).href
            return {
              html,
              tags: [
                { tag: 'meta', attrs: { property: 'og:url', content: url }, injectTo: 'head' },
                { tag: 'meta', attrs: { property: 'og:image', content: shareImage }, injectTo: 'head' },
                { tag: 'meta', attrs: { property: 'og:image:secure_url', content: shareImage }, injectTo: 'head' },
                { tag: 'meta', attrs: { name: 'twitter:image', content: shareImage }, injectTo: 'head' },
                { tag: 'link', attrs: { rel: 'canonical', href: url }, injectTo: 'head' },
              ],
            }
          },
        },
      },
      {
        name: 'not-found-root-assets',
        transformIndexHtml: {
          order: 'post',
          handler(html, context) {
            if (context.path !== '/404.html') return html
            return html.replace(/(src|href)="\.\/(assets|media)\//g, '$1="/$2/')
          },
        },
      },
    ],
    base: './',
    build: {
      rolldownOptions: {
        input: ['index.html', 'patrocinadores/index.html', 'donativos/index.html', 'como-lo-hicimos/index.html', 'cast/index.html', 'produccion/index.html', '404.html']
          .map(file => fileURLToPath(new URL(file, import.meta.url))),
      },
    },
  }
})
