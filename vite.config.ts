/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import pacote from './package.json' with { type: 'json' }

// lista dos arquivos do app: o service worker guarda tudo na primeira visita e o app abre sem internet
const paraOffline = (): Plugin => ({
  name: 'lunario-offline', apply: 'build',
  generateBundle(_, pacote) {
    const arquivos = Object.keys(pacote).filter(a => !a.endsWith('.map') && !a.endsWith('.woff'))
    this.emitFile({ type: 'asset', fileName: 'offline.json', source: JSON.stringify({ v: Date.now(), arquivos }) })
  },
})

export default defineConfig({
  define: { __VERSAO__: JSON.stringify(process.env.VERSAO_TESTE ?? pacote.version) },
  base: process.env.PAGES_BASE ?? '/',
  plugins: [react(), paraOffline()],
  build: { chunkSizeWarningLimit: 900 },
  test: { include: ['src/testes/**/*.test.ts?(x)'] },
})
