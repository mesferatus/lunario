import type { Serie, Treino } from './tipos'
import type { Exercicio } from '../dados/treino'

/** Quanto daria para levantar uma vez só, estimado pela fórmula de Epley. Acima de 15 repetições a conta erra demais, então fica de fora. */
export function umaVez(s: Serie): number {
  const n = (s.reps ?? 0) + Math.min(s.sobra ?? 0, 4); if (!s.carga || !s.reps || n > 15) return 0
  return n === 1 ? s.carga : s.carga * (1 + n / 30)
}
const feitas = (ts: Treino[], nome: string) => ts.filter(t => t.fim).flatMap(t => Object.values(t.ex).filter(x => x.nome === nome).flatMap(x => x.series.filter(s => s.ok && s.carga).map(s => ({ ...s, data: t.data }))))
export interface Recorde { nome: string; carga: { kg: number; reps?: number; data: string }; forca?: { kg: number; data: string } }
/** a maior carga e a melhor força estimada de cada exercício; no empate, fica a primeira vez */
export function recordes(ts: Treino[]): Recorde[] {
  const nomes = [...new Set(ts.filter(t => t.fim).flatMap(t => Object.values(t.ex).map(x => x.nome)))]
  return nomes.flatMap(nome => {
    const xs = feitas(ts, nome); if (!xs.length) return []
    const c = xs.reduce((a, b) => b.carga! > a.carga! || (b.carga === a.carga && (b.reps ?? 0) > (a.reps ?? 0)) ? b : a), f = xs.reduce((a, b) => umaVez(b) > umaVez(a) ? b : a), kg = Math.round(umaVez(f) * 2) / 2
    return [{ nome, carga: { kg: c.carga!, reps: c.reps, data: c.data }, ...(kg ? { forca: { kg, data: f.data } } : {}) }]
  }).sort((a, b) => (b.forca?.data ?? b.carga.data).localeCompare(a.forca?.data ?? a.carga.data) || a.nome.localeCompare(b.nome))
}
/** Esta série passou de tudo o que já foi feito neste exercício? A primeira vez não conta como recorde. */
export function bateu(ts: Treino[], nome: string, s: Serie, hoje: Serie[] = []): 'carga' | 'forca' | null {
  const antes = feitas(ts, nome), xs = [...antes, ...hoje.filter(x => x.ok && x.carga)]; if (!antes.length || !s.carga) return null
  if (s.carga > Math.max(...xs.map(x => x.carga!))) return 'carga'
  return umaVez(s) > Math.max(...xs.map(umaVez)) + .01 && umaVez(s) > 0 ? 'forca' : null
}

/** o menor salto que costuma existir: anilha pequena nas cargas maiores, 1 kg nos halteres leves */
export const degrau = (kg: number) => kg >= 20 ? 2.5 : 1
const naAnilha = (kg: number) => { const d = degrau(kg); return Math.round(kg / d) * d }
export interface Sugestao { kg: number; jeito: 'sobe' | 'desce' | 'fica'; porque: string }
/** A carga da próxima série, pelo que a última mostrou. */
export function proximaCarga(x: Pick<Exercicio, 'min' | 'max'>, s: Serie, leve = false): Sugestao | null {
  const c = s.carga, r = s.reps; if (!c || !r) return null
  const desce = (porque: string): Sugestao => { const kg = Math.min(naAnilha(c * .92), c - degrau(c)); return kg > 0 ? { kg, jeito: 'desce', porque } : { kg: c, jeito: 'fica', porque } }
  if (r < x.min) return desce(`Faltou para chegar em ${x.min}.`)
  if (s.sobra === 0 && r < x.max) return desce('A última foi no limite.')
  if (!leve && r >= x.max && (s.sobra ?? 0) >= 4) return { kg: Math.max(naAnilha(c * 1.07), c + degrau(c)), jeito: 'sobe', porque: 'Sobrou bastante na última.' }
  return { kg: c, jeito: 'fica', porque: s.sobra === undefined ? '' : 'Está na medida.' }
}
/** Séries leves antes da carga do dia, cada vez mais pesadas e mais curtas. */
export function aquecer(carga?: number): { kg: number; reps: number }[] {
  if (!carga || carga < 4) return []
  const p: [number, number][] = carga < 10 ? [[.5, 10]] : carga < 20 ? [[.5, 10], [.75, 5]] : [[.4, 10], [.6, 6], [.8, 3]]
  return p.map(([k, reps]) => ({ kg: naAnilha(carga * k), reps })).filter((a, i, xs) => a.kg > 0 && a.kg < carga && a.kg !== xs[i - 1]?.kg)
}
