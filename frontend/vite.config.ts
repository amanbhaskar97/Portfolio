import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

const path = (relative: string) => fileURLToPath(new URL(relative, import.meta.url))
const contentFile = path('../content/portfolio.json')

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Fills the <title> and description in index.html from the content file, for link previews and search engines. */
function profileMeta(): Plugin {
  return {
    name: 'profile-meta',
    configureServer(server) {
      server.watcher.add(contentFile)
      server.watcher.on('change', (file) => {
        if (resolve(file) === resolve(contentFile)) server.ws.send({ type: 'full-reload' })
      })
    },
    transformIndexHtml(html) {
      const { name, role, headline } = JSON.parse(readFileSync(contentFile, 'utf8')).profile
      return html
        .replaceAll('%PROFILE_TITLE%', escapeHtml(`${name}, ${role.toLowerCase()}`))
        .replaceAll('%PROFILE_DESCRIPTION%', escapeHtml(`${name}, ${role.toLowerCase()}. ${headline}`))
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), profileMeta()],
  resolve: {
    alias: { '@content': path('../content'), '@': path('./src') },
  },
  server: {
    port: 5173,
    strictPort: true,
    proxy: { '/api': 'http://localhost:8080' },
    fs: { allow: ['.', '../content'] },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
