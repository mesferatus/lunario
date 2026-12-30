import { useEffect, useState } from 'react'
import type { Estado } from './tipos'
import { DA_LUA, FONTES, fundoDe, temaDe, type Tema } from '../dados/temas'
import { fileteDe, seloDe } from '../dados/selos'
import { estado, useEstado } from './estado'
import { fase } from './lua'
export { contraste } from './cores'

const claro = () => matchMedia('(prefers-color-scheme: light)')
export function temaAtual(c: Estado['config'], sistemaClaro: boolean, agora = new Date()): Tema {
  const h = agora.getHours(), dia = c.temaModo === 'horario' ? h >= 6 && h < 18 : sistemaClaro
  return temaDe(c.temaModo === 'fixo' ? c.tema : c.temaModo === 'lua' ? DA_LUA[Math.round(fase(agora).giro * 8) % 8] : dia ? c.temaClaro : c.temaEscuro, c.meuTema)
}

export function useTema(): Tema {
  const { config } = useEstado(), [, bate] = useState(0)
  useEffect(() => {
    const m = claro(), f = () => bate(n => n + 1), t = setInterval(f, 60_000)
    m.addEventListener('change', f); document.addEventListener('visibilitychange', f)
    return () => { clearInterval(t); m.removeEventListener('change', f); document.removeEventListener('visibilitychange', f) }
  }, [])
  return temaAtual(config, claro().matches)
}
export const variaveis = (t: Tema): Record<string, string> => ({
  ...Object.fromEntries(Object.entries(t.cor).map(([k, v]) => [`--${k}`, v])),
  '--magico': `${FONTES[t.fonte].familia}, Georgia, serif`, '--escala-m': String(FONTES[t.fonte].escala), '--motivo': fundoDe(t), '--filete': fileteDe(t),
})
export function vestir(t: Tema) {
  const h = document.documentElement
  for (const [k, v] of Object.entries(variaveis(t))) h.style.setProperty(k, v)
  h.classList.toggle('letra-tema', !!estado().config.letraTema)
  h.style.colorScheme = t.escuro ? 'dark' : 'light'
  h.dataset.tema = t.id
  h.classList.toggle('sem-selo', !seloDe(t.id))
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', t.cor.fundo)
}
