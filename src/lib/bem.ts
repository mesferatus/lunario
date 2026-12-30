import type { Aviso } from './avisos'
import { resumir } from './ciclo'
import { diaSemana, entre, hora, iso, ler, mais, minutos } from './datas'
import type { Bem, Estado, Gasto, Refeicao, Remedio } from './tipos'

export const BEM: Bem = { agua: {}, metaAgua: 2000, copo: 250, remedios: [], tomados: {}, refeicoes: [] }

// ---------- água ----------
export const litros = (ml: number) => ml < 1000 ? `${ml} ml` : `${(ml / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 2 })} L`
export const beber = (e: Estado, data: string, ml: number) => { const v = Math.max(0, (e.bem.agua[data] ?? 0) + ml); if (v) e.bem.agua[data] = v; else delete e.bem.agua[data] }
/** as horas em que o lembrete de água toca */
export function horasDaAgua(l: NonNullable<Bem['lembraAgua']>): string[] { const r: string[] = []; if (l.cada < 30) return r; for (let m = minutos(l.ini); m <= minutos(l.fim) && r.length < 14; m += l.cada) r.push(hora(m)); return r }

// ---------- remédios e vitaminas ----------
export interface Dose { r: Remedio; hora: string; chave: string; tomou?: string }
const valeEm = (r: Remedio, data: string) => data >= r.desde && (!r.ate || data <= r.ate) && (!r.dias?.length || r.dias.includes(diaSemana(data)))
export function dosesDo(b: Bem, data: string): Dose[] {
  const t = b.tomados[data] ?? {}
  return b.remedios.filter(r => valeEm(r, data)).flatMap(r => r.horas.map(h => { const chave = `${r.id} ${h}`; return { r, hora: h, chave, tomou: t[chave] } })).sort((a, c) => a.hora.localeCompare(c.hora))
}
export function tomar(e: Estado, data: string, chave: string, agora: string) { const t = (e.bem.tomados[data] ??= {}); if (t[chave]) { delete t[chave]; if (!Object.keys(t).length) delete e.bem.tomados[data] } else t[chave] = agora }

/** Água só nos próximos 2 dias e remédios em 7: o Android limita quantos alarmes um app pode deixar marcados. */
export function avisosDoBem(e: Estado, agora: Date): Aviso[] {
  const b = e.bem, h = iso(agora), out: Omit<Aviso, 'id'>[] = [], agua: Omit<Aviso, 'id'>[] = [], em = (d: string, x: string) => { const q = ler(d); q.setMinutes(minutos(x)); return q }
  for (let i = 0; i < 7; i++) for (const x of dosesDo(b, mais(h, i))) if (x.r.avisar && !x.tomou) out.push({ quando: em(mais(h, i), x.hora), /* a tela bloqueada é pública */ titulo: `Um recado da ${e.config.nomeLuma}`, texto: 'Hora do seu cuidado. Toque para ver.', ir: 'cuidados/bem' })
  if (b.lembraAgua) for (let i = 0; i < 2; i++) { const d = mais(h, i); if ((b.agua[d] ?? 0) < b.metaAgua) for (const x of horasDaAgua(b.lembraAgua)) agua.push({ quando: em(d, x), titulo: 'Um golinho de água?', texto: 'Só se der vontade. A lua também puxa as marés.', ir: 'cuidados/bem' }) }
  const juntos = new Map<number, Omit<Aviso, 'id'>>(); for (const x of out) juntos.set(+x.quando, x)
  const so = (xs: Omit<Aviso, 'id'>[], de: number, n: number) => xs.filter(x => x.quando > agora).sort((a, c) => +a.quando - +c.quando).slice(0, n).map((x, i) => ({ ...x, id: de + i }))
  return [...so([...juntos.values()], 2001, 60), ...so(agua, 3001, 30)]
}

// ---------- refeições ----------
export const REFEICOES: [Refeicao['qual'], string][] = [['cafe', 'Café da manhã'], ['almoco', 'Almoço'], ['lanche', 'Lanche'], ['jantar', 'Jantar'], ['ceia', 'Ceia']]
/** proteína aproximada de porções comuns, em gramas: valores arredondados de tabelas de alimentos, só para ter uma noção */
export const COMIDAS: [string, number][] = [['Ovo', 6], ['Frango, 1 filé médio', 31], ['Carne, 1 bife médio', 26], ['Peixe, 1 filé médio', 22], ['Atum, 1 lata', 26], ['Feijão, 1 concha', 5], ['Lentilha, 1 concha', 8], ['Arroz, 4 colheres', 3], ['Leite, 1 copo', 6], ['Iogurte natural, 1 pote', 7], ['Queijo, 1 fatia', 7], ['Tofu, 100 g', 8], ['Soja texturizada, meia xícara', 13], ['Grão-de-bico, 1 concha', 7], ['Pasta de amendoim, 1 colher', 4], ['Whey, 1 dose', 22], ['Pão, 1 unidade', 4], ['Aveia, 3 colheres', 4]]
export const refeicoesDo = (b: Bem, data: string) => b.refeicoes.filter(r => r.data === data)
export const proteina = (xs: Refeicao[]) => xs.reduce((n, r) => n + (r.prot ?? 0), 0)

// ---------- gráficos ----------
export interface DiaDoGrafico { data: string; sono?: number; humor?: number; agua?: number; treino: boolean; cardio: number; ciclo: boolean }
export function serie(e: Estado, ate: string, n: number): DiaDoGrafico[] {
  const r = resumir(e.ciclo.periodos, ate), treinos = new Set(e.treinos.map(t => t.data))
  return Array.from({ length: n }, (_, i) => { const data = mais(ate, i - n + 1), d = e.diario[data]
    return { data, sono: d?.sono, humor: d?.humor, agua: e.bem.agua[data], treino: treinos.has(data), cardio: Math.round(e.cardio.filter(c => c.data === data).reduce((s, c) => s + c.seg, 0) / 60), ciclo: e.ciclo.periodos.some(p => data >= p.ini && data <= (p.fim ?? (p === e.ciclo.periodos.at(-1) && r.agora ? ate : mais(p.ini, 4)))) } })
}
const media = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length
export interface Achado { texto: string; a: number; b: number; rotulos: [string, string]; n: [number, number] }
/** Compara os dias da própria pessoa. Só aparece com 5 dias de cada lado e diferença de pelo menos meio ponto. */
export function achados(xs: DiaDoGrafico[]): Achado[] {
  const out: Achado[] = [], ve = (oque: 'sono' | 'humor', f: (d: DiaDoGrafico, i: number) => boolean | undefined, rotulos: [string, string], texto: (mais: boolean) => string) => {
    const a: number[] = [], b: number[] = []; xs.forEach((d, i) => { const v = d[oque], l = f(d, i); if (v === undefined || l === undefined) return; (l ? a : b).push(v) })
    if (a.length < 5 || b.length < 5) return; const x = media(a), y = media(b); if (Math.abs(x - y) >= .5) out.push({ texto: texto(x > y), a: x, b: y, rotulos, n: [a.length, b.length] })
  }
  ve('humor', d => d.treino || d.cardio > 0, ['com movimento', 'sem movimento'], m => `Seu humor ficou ${m ? 'melhor' : 'mais baixo'} nos dias em que você se mexeu.`)
  ve('humor', d => d.sono === undefined || d.sono === 3 ? undefined : d.sono > 3, ['dormindo bem', 'dormindo mal'], m => `Depois das noites boas, seu humor ficou ${m ? 'melhor' : 'mais baixo'}.`)
  ve('sono', (_, i) => i ? xs[i - 1].treino || xs[i - 1].cardio > 0 : undefined, ['depois de se mexer', 'depois de parar'], m => `Você dormiu ${m ? 'melhor' : 'pior'} nas noites depois de se mexer.`)
  if (xs.some(d => d.ciclo)) ve('humor', d => d.ciclo, ['no início do ciclo', 'no resto do mês'], m => `Seu humor ficou ${m ? 'melhor' : 'mais baixo'} nos primeiros dias do ciclo.`)
  return out
}

// ---------- gastos ----------
export const CATEGORIAS: [string, string][] = [['mercado', 'Mercado'], ['casa', 'Casa'], ['transporte', 'Transporte'], ['comida', 'Comer fora'], ['saude', 'Saúde'], ['estudo', 'Estudo'], ['beleza', 'Beleza e roupa'], ['lazer', 'Lazer'], ['outros', 'Outros']]
export const reais = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
/** os do mês, com os fixos: eles contam em todo mês desde que começaram, até serem encerrados */
export const gastosDo = (gs: Gasto[], mes: string) => gs.filter(g => g.fixo ? g.data.slice(0, 7) <= mes && (!g.ate || mes <= g.ate) : g.data.slice(0, 7) === mes).sort((a, b) => b.data.slice(8).localeCompare(a.data.slice(8)))
export const porCategoria = (gs: Gasto[]) => CATEGORIAS.map(([k, n]) => ({ k, n, v: gs.filter(g => g.cat === k).reduce((s, g) => s + g.valor, 0) })).filter(x => x.v > 0).sort((a, b) => b.v - a.v)
export const soma = (gs: Gasto[]) => gs.reduce((s, g) => s + g.valor, 0)
/** os dias do mês que já chegaram */
export const diasDoMes = (mes: string, h: string) => { const ini = `${mes}-01`, n = new Date(+mes.slice(0, 4), +mes.slice(5), 0).getDate(), fim = `${mes}-${String(n).padStart(2, '0')}`, ate = fim < h ? fim : h; return ate < ini ? [] : Array.from({ length: entre(ini, ate) + 1 }, (_, i) => mais(ini, i)) }
export const mesMais = (mes: string, n: number) => iso(new Date(+mes.slice(0, 4), +mes.slice(5) - 1 + n, 1)).slice(0, 7)
