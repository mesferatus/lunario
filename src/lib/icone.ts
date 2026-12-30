import type { Tema } from '../dados/temas'
import { seloDe, simboloPuro } from '../dados/selos'
import { mistura } from './cores'
import { iconeNativo } from './nativo'
import { pc } from './versao'

const misturar = (a: string, b: string, parte: number) => mistura(b, a, parte)
const LUA = 'M29 13.500A19.500 19.500 0 1 0 50.500 35 A15.500 15.500 0 0 1 29 13.500Z', ESTRELA = 'M43.500 13Q44.820 19.680 51.500 21 44.820 22.320 43.500 29 42.180 22.320 35.500 21 42.180 19.680 43.500 13Z'
/** A marca com as cores do tema e o símbolo dele dentro da lua. `solto`: fundo até a borda, porque o Android recorta sozinho. */
export function desenhoDoIcone(t: Tema, solto = false) {
  const { papel, papel2, acento2, acento } = t.cor, f1 = misturar(acento2, papel2, .24), f2 = misturar(acento2, papel, .08), l1 = misturar(acento2, '#000000', .78)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${solto ? '-13 -13 90 90' : '0 0 64 64'}" width="432" height="432"><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient><linearGradient id="l" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${l1}"/><stop offset="1" stop-color="${acento2}"/></linearGradient></defs>${solto ? '<rect x="-13" y="-13" width="90" height="90" fill="url(#b)"/>' : '<rect width="64" height="64" rx="16" fill="url(#b)"/>'}<g stroke-linejoin="round"><path d="${LUA}" fill="url(#l)" stroke="url(#l)" stroke-width="3.500"/><path d="${ESTRELA}" fill="${acento}" stroke="${acento}" stroke-width="3"/></g>${seloDe(t.id) ? `<g transform="translate(24 39.500) scale(.74)" fill="none" stroke="${f2}" stroke-linecap="round" stroke-linejoin="round">${simboloPuro(t.id).replaceAll('#000', f2)}</g>` : ''}</svg>`
}
const url = (svg: string) => `data:image/svg+xml,${encodeURIComponent(svg)}`
export const iconeUrl = (t: Tema) => url(desenhoDoIcone(t))
async function png(t: Tema, solto: boolean, lado: number) {
  const i = new Image(); i.src = url(desenhoDoIcone(t, solto)); await i.decode()
  const c = document.createElement('canvas'); c.width = c.height = lado; c.getContext('2d')!.drawImage(i, 0, 0, lado, lado); return c.toDataURL('image/png')
}
/** no celular pede para colocar o atalho na tela inicial; se ele já existe, só troca o desenho */
export const porNaTelaInicial = async (t: Tema) => iconeNativo ? iconeNativo(await png(t, true, 432)) : undefined
/** o tema mudou: a aba, a janela do PC e o atalho que já existe acompanham */
export async function vestirIcone(t: Tema) {
  document.querySelector<HTMLLinkElement>('link[rel=icon]')?.setAttribute('href', iconeUrl(t))
  if (pc?.icone) pc.icone(await png(t, false, 256))
  if (iconeNativo) await iconeNativo(await png(t, true, 432), true)
}
