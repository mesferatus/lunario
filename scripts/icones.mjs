// Gera todos os ícones a partir de public/luma.svg: npm run icones (usa o Chromium do Playwright)
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { chromium } from '@playwright/test'

const raiz = join(import.meta.dirname, '..'), luma = readFileSync(join(raiz, 'public/luma.svg'), 'utf8'), res = join(raiz, 'android/app/src/main/res')
const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {}), p = await b.newPage()
/** parte: quanto do quadro a Luma ocupa; canto: raio do fundo, em % */
async function tirar(arquivo, lado, parte, canto, fundo = true) {
  await p.setViewportSize({ width: lado, height: lado })
  await p.setContent(`<style>*{margin:0}body{width:${lado}px;height:${lado}px;display:grid;place-items:center;overflow:hidden;border-radius:${canto}%;${fundo ? 'background:radial-gradient(circle at 50% 42%,#3b6a53,#1d3a2e 62%,#142a21)' : ''}}svg{width:${parte * 100}%;height:auto}</style>${luma}`)
  writeFileSync(join(raiz, arquivo), await p.screenshot({ omitBackground: true }))
}
await tirar('public/icone-192.png', 192, .82, 24)
await tirar('public/icone-512.png', 512, .82, 24)
await tirar('public/icone-mascara-512.png', 512, .62, 0)
await tirar('pc/icon.png', 256, .82, 24)
for (const [nome, k] of Object.entries({ mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 })) {
  const pasta = join(res, `mipmap-${nome}`).slice(raiz.length + 1)
  await tirar(`${pasta}/ic_launcher.png`, 48 * k, .8, 22)
  await tirar(`${pasta}/ic_launcher_round.png`, 48 * k, .74, 50)
  await tirar(`${pasta}/ic_launcher_foreground.png`, 108 * k, .5, 0, false)
}
await b.close()
