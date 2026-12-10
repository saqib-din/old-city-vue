import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [
    vue({
      // keep /logo.png, /media/hero.mp4 etc. as plain public URLs (no build-time resolving)
      template: { transformAssetUrls: { includeAbsolute: false } }
    })
  ],
  build: { target: 'es2022' },
  server: { port: 5173, open: true, proxy: { '/api': 'http://localhost:8787' } }
})
