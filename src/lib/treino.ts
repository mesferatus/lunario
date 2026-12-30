import type { Estado, Serie, Treino } from './tipos'
import { MOVIMENTOS } from '../dados/movimentos'
import { comoFazer, opcaoDe, opcoesPara, OPCOES } from '../dados/opcoes'
import { FICHAS, FICHAS4, type Exercicio, type Ficha } from '../dados/treino'
import { entre, mais, segunda } from './datas'

type ComFichas = Pick<Estado, 'minhasFichas'> & Partial<Pick<Estado, 'escala' | 'planoMeu'>>
const comoDeixou = (fs: Ficha[], e: ComFichas) => fs.map(f => e.minhasFichas[f.letra] ? { ...f, ex: e.minhasFichas[f.letra] } : f)
const doPlano = (e: ComFichas): Ficha[] => (e.planoMeu ?? []).map(p => ({ letra: p.id, nome: p.nome, ex: e.minhasFichas[p.id] ?? [] }))
/** as fichas da escala em uso, como a pessoa deixou */
export const fichasDe = (e: ComFichas): Ficha[] => e.escala?.minha && e.planoMeu?.length ? doPlano(e) : comoDeixou(e.escala?.vezes === 4 ? FICHAS4 : FICHAS, e)
/** as de todas as escalas: o histórico e um treino aberto continuam valendo depois de trocar */
export const todasFichas = (e: ComFichas): Ficha[] => [...comoDeixou([...FICHAS, ...FICHAS4], e), ...doPlano(e)]
/** segue a ordem a partir do último feito desta escala; o leve e os da outra escala não contam */
export const proximaLetra = (ts: Treino[], letras = 'ABC') => {
  const u = ts.filter(t => t.fim && letras.includes(t.letra)).at(-1)
  return u ? letras[(letras.indexOf(u.letra) + 1) % letras.length] : letras[0]
}
/** semana 1 é a do primeiro treino com carga; o movimento leve não gasta a adaptação */
export const semanaDeTreino = (ts: Treino[], hoje: string) => { const p = ts.find(t => t.fim && t.letra !== 'D'); return p ? Math.floor(entre(segunda(p.data), hoje) / 7) + 1 : 1 }
export const ehLeve = (semana: number) => semana > 2 && semana % 8 === 0
export const seriesDe = (x: Exercicio, semana: number) => semana <= 2 ? 2 : ehLeve(semana) ? Math.max(1, Math.round(x.series / 2)) : x.series

/** como está hoje: quanto tempo tem, se está cansada, ou se só quer fazer apoiada */
export type Ajuste = NonNullable<Treino['ajuste']>
const POR_SERIE = 45, TROCA = 75, AQUECE = 5
/** segundos de um exercício com tantas séries; os de um lado por vez levam o dobro */
export const segundosDe = (x: Exercicio, series: number) => TROCA + series * (POR_SERIE * (x.lado ? 2 : 1) + x.descanso) - x.descanso
const APOIADA = (n: string) => { const j = opcaoDe(n)?.jeito; return !!j && j !== 'de pé' }
/** A ficha cortada para caber no dia. Os primeiros são os mais importantes, então são os últimos a perder série. */
export function ajustar(xs: Exercicio[], semana: number, a: Ajuste): { x: Exercicio; nome: string; series: number }[] {
  const usados = new Set<string>(), base: { x: Exercicio; nome: string; series: number }[] = []
  for (const x of xs) {
    const nome = a.como !== 'apoiada' || APOIADA(x.nome) ? x.nome : opcoesPara(x).find(o => o.jeito !== 'de pé' && !usados.has(o.nome) && !xs.some(y => y.nome === o.nome))?.nome
    if (!nome || usados.has(nome)) continue
    usados.add(nome); base.push({ x, nome, series: Math.max(1, seriesDe(x, semana) - (a.como === 'cansada' ? 1 : 0)) })
  }
  if (!a.min) return base
  const cabe = (a.min - AQUECE) * 60, custa = (ys: typeof base) => ys.reduce((n, y) => n + segundosDe(comoFazer(y.x, y.nome), y.series), 0)
  const dentro: typeof base = []
  for (const y of base) { const z = { ...y, series: Math.min(2, y.series) }; if (dentro.length < 2 || custa([...dentro, z]) <= cabe) dentro.push(z); else break }
  for (let mudou = true; mudou;) { mudou = false; for (const z of dentro) if (z.series < base.find(y => y.x === z.x)!.series) { z.series++; if (custa(dentro) > cabe) z.series--; else mudou = true } }
  return dentro
}
export const minutosDe = (xs: ReturnType<typeof ajustar>) => Math.round(AQUECE + xs.reduce((n, y) => n + segundosDe(comoFazer(y.x, y.nome), y.series), 0) / 60)
export function montarAjustado(letra: string, semana: number, hoje: string, id: string, a: Ajuste, fichas = FICHAS): Treino {
  const xs = ajustar(fichas.find(x => x.letra === letra)?.ex ?? [], semana, a)
  return { id, letra, data: hoje, ajuste: a, ex: Object.fromEntries(xs.map(y => [y.x.id, { nome: y.nome, series: Array.from({ length: y.series }, () => ({})) }])) }
}
export function montar(letra: string, semana: number, hoje: string, id: string, curto = false, fichas = FICHAS): Treino {
  const f = fichas.find(x => x.letra === letra)
  const ex: Treino['ex'] = {}
  for (const x of (f?.ex ?? []).slice(0, curto ? 3 : undefined)) ex[x.id] = { nome: x.nome, series: Array.from({ length: seriesDe(x, semana) }, () => ({})) }
  return { id, letra, data: hoje, ...(curto ? { curto } : {}), ex }
}
const temCarga = (s: Serie[]) => s.some(x => x.carga || x.reps)
/** Última vez que fez este exercício, pelo nome, porque cada opção tem a sua carga. Sem registro nesta ficha, vale o de outra. */
export function ultimaVez(ts: Treino[], id: string, nome: string): { data: string; series: Serie[] } | undefined {
  const serve = (x?: Treino['ex'][string]) => x?.nome === nome && temCarga(x.series), daqui = ts.filter(t => t.fim && serve(t.ex[id])).at(-1)
  if (daqui) return { data: daqui.data, series: daqui.ex[id].series }
  for (const t of [...ts].reverse()) if (t.fim) { const x = Object.values(t.ex).find(serve); if (x) return { data: t.data, series: x.series } }
}
/** todas as séries no topo da faixa, ou com muita força sobrando: hora de subir. Se alguma foi no limite, espera mais um treino */
export function deveSubir(x: Exercicio, series: Serie[] | undefined) {
  if (!series?.length || series.length < Math.min(x.series, 2) || !series.every(s => s.ok) || series.some(s => s.sobra === 0)) return false
  return series.every(s => (s.reps ?? 0) >= x.max) || series.every(s => (s.reps ?? 0) >= x.min && (s.sobra ?? 0) >= 4)
}
/** séries feitas de glúteo em cada uma das últimas semanas, da mais antiga para a atual */
export function gluteoPorSemana(e: Pick<Estado, 'treinos' | 'treinoAberto' | 'minhasFichas'> & ComFichas, hoje: string, semanas = 6) {
  const desenho = new Map<string, string>(OPCOES.map(o => [o.nome, o.desenho]))
  for (const f of [...FICHAS, ...todasFichas(e)]) for (const x of f.ex) { desenho.set(x.nome, x.desenho); desenho.set(x.alternativa.nome, x.alternativa.desenho) }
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
  const h = ['a-pelvica', '1-pelvica'].map(id => historico(e.treinos, id, 'Elevação pélvica')).sort((a, b) => (b.at(-1)?.data ?? '').localeCompare(a.at(-1)?.data ?? ''))[0].slice(-4)
  if (h.length > 1 && h.at(-1)!.v > h[0].v) return `A carga da elevação pélvica subiu de ${h[0].v} para ${h.at(-1)!.v} kg. Isso é progresso.`
  return null
}
