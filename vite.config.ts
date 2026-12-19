import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rolldownOptions: {
      input: ['index.html', 'patrocinadores/index.html', 'donativos/index.html', 'como-lo-hicimos/index.html']
        .map(file => fileURLToPath(new URL(file, import.meta.url))),
    },
  },
})
