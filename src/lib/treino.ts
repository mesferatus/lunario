import type { Estado, Serie, Treino } from './tipos'
import { MOVIMENTOS } from '../dados/movimentos'
import { FICHAS, type Exercicio, type Ficha } from '../dados/treino'
import { entre, mais, segunda } from './datas'

/** as fichas como a pessoa deixou */
export const fichasDe = (e: Pick<Estado, 'minhasFichas'>): Ficha[] => FICHAS.map(f => e.minhasFichas[f.letra] ? { ...f, ex: e.minhasFichas[f.letra] } : f)
export const proximaLetra = (ts: Treino[]) => {
  const u = ts.filter(t => t.fim && t.letra !== 'D').at(-1)
  return u ? 'ABC'[('ABC'.indexOf(u.letra) + 1) % 3] : 'A'
}
/** semana 1 é a do primeiro treino */
export const semanaDeTreino = (ts: Treino[], hoje: string) => { const p = ts.find(t => t.fim); return p ? Math.floor(entre(segunda(p.data), hoje) / 7) + 1 : 1 }
export const ehLeve = (semana: number) => semana > 2 && semana % 8 === 0
export const seriesDe = (x: Exercicio, semana: number) => semana <= 2 ? 2 : ehLeve(semana) ? Math.max(1, Math.round(x.series / 2)) : x.series

export function montar(letra: string, semana: number, hoje: string, id: string, curto = false, fichas = FICHAS): Treino {
  const f = fichas.find(x => x.letra === letra)
  const ex: Treino['ex'] = {}
  for (const x of (f?.ex ?? []).slice(0, curto ? 3 : undefined)) ex[x.id] = { nome: x.nome, series: Array.from({ length: seriesDe(x, semana) }, () => ({})) }
  return { id, letra, data: hoje, ...(curto ? { curto } : {}), ex }
}
const temCarga = (s: Serie[]) => s.some(x => x.carga || x.reps)
/** última vez que fez este exercício (com o mesmo nome, porque a alternativa tem outra carga) */
export const ultimaVez = (ts: Treino[], id: string, nome: string) => ts.filter(t => t.fim && t.ex[id]?.nome === nome && temCarga(t.ex[id].series)).at(-1)
/** todas as séries no topo da faixa, ou com muita força sobrando: hora de subir. Se alguma foi no limite, espera mais um treino */
export function deveSubir(x: Exercicio, series: Serie[] | undefined) {
  if (!series?.length || series.length < Math.min(x.series, 2) || !series.every(s => s.ok) || series.some(s => s.sobra === 0)) return false
  return series.every(s => (s.reps ?? 0) >= x.max) || series.every(s => (s.reps ?? 0) >= x.min && (s.sobra ?? 0) >= 4)
}
/** séries feitas de glúteo em cada uma das últimas semanas, da mais antiga para a atual */
export function gluteoPorSemana(e: Pick<Estado, 'treinos' | 'treinoAberto' | 'minhasFichas'>, hoje: string, semanas = 6) {
  const desenho = new Map<string, string>()
  for (const f of [...FICHAS, ...fichasDe(e)]) for (const x of f.ex) { desenho.set(x.nome, x.desenho); desenho.set(x.alternativa.nome, x.alternativa.desenho) }
  const conta = (seg: string) => [...e.treinos.filter(t => t.fim), ...(e.treinoAberto ? [e.treinoAberto] : [])].filter(t => segunda(t.data) === seg).flatMap(t => Object.values(t.ex)).filter(x => MOVIMENTOS[desenho.get(x.nome) ?? '']?.forte.some(m => m === 'gluteo' || m === 'medio')).reduce((n, x) => n + x.series.filter(s => s.ok).length, 0)
  return Array.from({ length: semanas }, (_, i) => { const data = mais(segunda(hoje), (i - semanas + 1) * 7); return { data, v: conta(data) } })
}
export const historico = (ts: Treino[], id: string, nome: string) => ts.filter(t => t.fim && t.ex[id]?.nome === nome).map(t => ({ data: t.data, v: Math.max(0, ...t.ex[id].series.map(s => s.carga ?? 0)) })).filter(p => p.v > 0)

// ---------- corpo ----------
/** média móvel com peso maior para o mais recente: mostra o rumo, não a oscilação do dia */
export function tendencia(ps: { data: string; kg: number }[]) {
  let m: number | undefined
  return [...ps].sort((a, b) => a.data.localeCompare(b.data)).map(p => { m = m === undefined ? p.kg : m + 0.4 * (p.kg - m); return { data: p.data, v: +m.toFixed(2) } })
}
/** marcos no caminho: 5%, 10% e depois a cada 5 kg, até a meta */
export function marcos(inicio: number, meta: number): number[] {
  if (!(inicio > meta)) return []
  const r = [inicio * 0.95, inicio * 0.9]
  for (let k = inicio * 0.9 - 5; k > meta; k -= 5) r.push(k)
  return [...r.filter(k => k > meta), meta].map(k => +k.toFixed(1))
}
/** faixa de semanas até a meta, no ritmo de 0,5 a 0,8 kg por semana */
export const faixaMeta = (agora: number, meta: number) => agora > meta ? { min: Math.ceil((agora - meta) / 0.8), max: Math.ceil((agora - meta) / 0.5) } : null
/** a média caiu mais de 1 kg por semana, três semanas seguidas */
export function rapidoDemais(ps: { data: string; kg: number }[]) {
  const t = tendencia(ps).slice(-4)
  return t.length === 4 && t.slice(1).every((p, i) => (t[i].v - p.v) / Math.max(1, entre(t[i].data, p.data)) * 7 > 1)
}
/** peso parado, mas algo melhorou */
export function progressoEscondido(e: Pick<Estado, 'corpo' | 'treinos'>): string | null {
  const t = tendencia(e.corpo.pesos).slice(-4)
  if (t.length < 3 || Math.abs(t[0].v - t.at(-1)!.v) > 0.5) return null
  const c = e.corpo.medidas.filter(m => m.cintura).slice(-2)
  if (c.length === 2 && c[1].cintura! < c[0].cintura!) return `A cintura diminuiu ${(c[0].cintura! - c[1].cintura!).toFixed(1).replace('.', ',')} cm. Isso é progresso.`
  const h = historico(e.treinos, 'a-pelvica', 'Elevação pélvica').slice(-4)
  if (h.length > 1 && h.at(-1)!.v > h[0].v) return `A carga da elevação pélvica subiu de ${h[0].v} para ${h.at(-1)!.v} kg. Isso é progresso.`
  return null
}
