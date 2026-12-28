// Gera todos os ícones a partir de public/logo.svg: npm run icones (usa o Chromium do Playwright)
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { chromium } from '@playwright/test'

const raiz = join(import.meta.dirname, '..'), logo = readFileSync(join(raiz, 'public/logo.svg'), 'utf8'), res = 'android/app/src/main/res'
const FUNDO = /<rect [^>]*\/>/, so = logo.replace(FUNDO, '')
const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {}), p = await b.newPage()
/** canto: null usa o ícone como ele é; número redesenha o fundo até a borda com esse raio, em %. parte: quanto do quadro o desenho ocupa */
async function tirar(arquivo, lado, { canto = null, parte = 1, fundo = true } = {}) {
  await p.setViewportSize({ width: lado, height: lado })
  const cor = canto !== null && fundo ? 'background:linear-gradient(135deg,#4a3222,#1f1610)' : ''
  await p.setContent(`<style>*{margin:0}div{width:${lado}px;height:${lado}px;display:grid;place-items:center;overflow:hidden;border-radius:${canto ?? 0}%;${cor}}svg{width:${parte * 100}%;height:auto}</style><div>${canto === null ? logo : so}</div>`)
  writeFileSync(join(raiz, arquivo), await p.screenshot({ omitBackground: true }))
}
await tirar('public/icone-192.png', 192)
await tirar('public/icone-512.png', 512)
await tirar('public/icone-mascara-512.png', 512, { canto: 0, parte: .86 })
await tirar('pc/icon.png', 256)
for (const [nome, k] of Object.entries({ mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 })) {
  const pasta = `${res}/mipmap-${nome}`
  await tirar(`${pasta}/ic_launcher.png`, 48 * k)
  await tirar(`${pasta}/ic_launcher_round.png`, 48 * k, { canto: 50, parte: .94 })
  await tirar(`${pasta}/ic_launcher_foreground.png`, 108 * k, { canto: 0, parte: .78, fundo: false })
}
await b.close()
