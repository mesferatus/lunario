import { useEffect, useState } from 'react'
import type { Estado } from './tipos'
import { FONTES, fundoDe, temaDe, type Tema } from '../dados/temas'
import { useEstado } from './estado'

const claro = () => matchMedia('(prefers-color-scheme: light)')
export const temaAtual = (c: Estado['config'], sistemaClaro: boolean): Tema => temaDe(c.temaModo === 'fixo' ? c.tema : sistemaClaro ? c.temaClaro : c.temaEscuro)

export function useTema(): Tema {
  const { config } = useEstado(), [l, setL] = useState(() => claro().matches)
  useEffect(() => { const m = claro(), f = () => setL(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }, [])
  return temaAtual(config, l)
}
export const variaveis = (t: Tema): Record<string, string> => ({
  ...Object.fromEntries(Object.entries(t.cor).map(([k, v]) => [`--${k}`, v])),
  '--titulo': `${FONTES[t.fonte].familia}, Georgia, serif`, '--escala': String(FONTES[t.fonte].escala), '--motivo': fundoDe(t.motivo),
})
export function vestir(t: Tema) {
  const h = document.documentElement
  for (const [k, v] of Object.entries(variaveis(t))) h.style.setProperty(k, v)
  h.style.colorScheme = t.escuro ? 'dark' : 'light'
  h.dataset.tema = t.id
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', t.cor.fundo)
}

const luz = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
export const contraste = (a: string, b: string) => { const [x, y] = [luz(a), luz(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
