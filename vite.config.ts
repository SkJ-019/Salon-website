import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { apiDev } from './vite-api-dev.ts'

/** Vercel serves 404.html, with a 404 status, for any address that isn't a file or listed in vercel.json */
function notFoundPage(): Plugin {
  let outDir = ''
  return {
    name: 'not-found-page',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    writeBundle() {
      copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), notFoundPage(), apiDev()],
})
