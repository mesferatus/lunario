import { useEffect, useState } from 'react'
import indice from '../dados/estudos/indice.json'
import titulos from '../dados/estudos/titulos.json'
import type { Estado } from './tipos'
import { entre, hoje, mais, segunda } from './datas'

export interface Video { id: string; nota?: string }
export interface Cartao { id: string; f: string; v: string }
export interface Exerc { id: string; p: string; r?: string; corr?: Video[] }
export interface Item { id: string; t: string }
export interface Topico { id: string; cod: string; nome: string; videos: Video[]; extras: Video[]; aulas: Video[]; notion: string[]; guias: string; checks: Item[]; frase: string; cartoes: Cartao[]; exercicios: Exerc[]; fontes: string; depois: string }
export interface Modulo { id: string; cod: string; nome: string; data?: string; horas?: number; intro: string; checks: Item[]; notion: string[]; topicos: Topico[] }
export interface Parte { id: string; nome: string; intro: string; modulos: Modulo[] }

export const PARTES = indice.partes as unknown as Parte[]
export const AVULSO = indice.avulso
export const ITA = PARTES.find(p => p.id === 'ita')!
export const ESTUDOS = PARTES.filter(p => p.id !== 'ita')
export const NOMES: Record<string, string> = { ita: 'ITA', base: 'Base', ia: 'IA', blue: 'Blue Team e forense', java: 'Java' }

export interface Onde { t: Topico; m: Modulo; p: Parte }
export const TOPICOS = new Map<string, Onde>(PARTES.flatMap(p => p.modulos.flatMap(m => m.topicos.map(t => [t.id, { t, m, p }] as [string, Onde]))))
export const CARTOES = new Map(([...TOPICOS.values()]).flatMap(o => o.t.cartoes.map(c => [c.id, { c, ...o }] as const)))
export const EXERCICIOS = new Map(([...TOPICOS.values()]).flatMap(o => o.t.exercicios.map(x => [x.id, { x, ...o }] as const)))
export const tituloVideo = (id: string) => (titulos as Record<string, string>)[id]

const carregadores: Record<string, () => Promise<{ default: Record<string, string> }>> = {
  ita: () => import('../dados/estudos/notas-ita.json'), base: () => import('../dados/estudos/notas-base.json'), ia: () => import('../dados/estudos/notas-ia.json'),
  blue: () => import('../dados/estudos/notas-blue.json'), java: () => import('../dados/estudos/notas-java.json'),
}
export const notasDe = async (parte: string) => (await carregadores[parte]()).default
export function useNotas(parte: string) {
  const [n, setN] = useState<Record<string, string>>()
  useEffect(() => { let vivo = true; void notasDe(parte).then(x => { if (vivo) setN(x) }); return () => { vivo = false } }, [parte])
  return n
}

export const feito = (e: Estado, t: Topico) => !!e.checks[`topico:${t.id}`]
export const itensDe = (m: Modulo) => [...m.topicos.map(t => `topico:${t.id}`), ...m.checks.map(c => `item:${m.id}:${c.id}`)]
export const progresso = (e: Estado, m: Modulo) => { const xs = itensDe(m); return { feitos: xs.filter(x => e.checks[x]).length, total: xs.length } }
type Plano = Record<string, string>
/** a semana do módulo: a do plano refeito, ou a que veio pronta */
export const semanaDoModulo = (m: Modulo, plano: Plano) => plano[m.id] ?? m.data
export const moduloDaSemana = (h = hoje(), plano: Plano = {}) => ITA.modulos.map(m => ({ m, d: semanaDoModulo(m, plano) })).filter(x => x.d && x.d <= h).sort((a, b) => a.d!.localeCompare(b.d!)).at(-1)?.m ?? ITA.modulos[0]
/** Espalha o que falta do ITA, pelas horas de cada módulo, desta semana até 14 dias antes da prova; o fim fica para os simulados. */
export function replanejar(e: Estado, prova: string, h = hoje()): Plano {
  const seg = segunda(h), fim = mais(prova, -14), semanas = Math.max(1, Math.floor(entre(seg, fim) / 7)), xs = ITA.modulos.filter(m => { const p = progresso(e, m); return m.data && p.feitos < p.total }), peso = (m: Modulo) => m.horas || 1, total = xs.reduce((s, m) => s + peso(m), 0)
  let antes = 0; const r: Plano = {}
  for (const m of xs) { r[m.id] = mais(seg, Math.floor(antes / total * semanas) * 7); antes += peso(m) }
  return r
}
export const partesNaOrdem = (e: Estado) => [...ESTUDOS].sort((a, b) => e.config.ordem.indexOf(a.id) - e.config.ordem.indexOf(b.id))

/** próximo tópico aberto: segue de onde parou, senão o primeiro que falta */
export function seguinte(e: Estado, partes: Parte[], depoisDe?: string): Onde | undefined {
  const xs = partes.flatMap(p => p.modulos.flatMap(m => m.topicos.map(t => ({ t, m, p }))))
  const i = depoisDe ? xs.findIndex(x => x.t.id === depoisDe) : -1
  return [...xs.slice(i + 1), ...xs.slice(0, i + 1)].find(x => !feito(e, x.t))
}
export function topicoDoIta(e: Estado, h = hoje()): Onde | undefined {
  const m = moduloDaSemana(h, e.planoIta), t = m.topicos.find(t => !feito(e, t))
  return t ? { t, m, p: ITA } : seguinte(e, [ITA])
}
export function continuar(e: Estado): Onde | undefined {
  const u = e.ultimoTopico ? TOPICOS.get(e.ultimoTopico) : undefined
  return u && u.p.id !== 'ita' && !feito(e, u.t) ? u : seguinte(e, partesNaOrdem(e), u?.p.id !== 'ita' ? u?.t.id : undefined)
}

/** Previsão pelo ritmo real das últimas 4 semanas; sem histórico, usa o ritmo combinado. */
export function previsao(e: Estado, h = hoje()) {
  const horasDe = (p: Parte) => p.modulos.reduce((s, m) => s + (m.horas ?? 0) * (m.topicos.length ? m.topicos.filter(t => !feito(e, t)).length / m.topicos.length : 0), 0)
  const falta = ESTUDOS.reduce((s, p) => s + horasDe(p), 0), ini = mais(h, -28)
  const concluidas = [...TOPICOS.values()].filter(o => o.p.id !== 'ita' && (e.checks[`topico:${o.t.id}`] ?? '') > ini).reduce((s, o) => s + (o.m.horas ?? 0) / o.m.topicos.length, 0)
  const relogio = e.tempo.filter(t => t.area === 'estudos' && t.data > ini).reduce((s, t) => s + t.min, 0) / 60
  const real = Math.max(concluidas, relogio) / 4, prova = e.config.provaIta ?? '2027-05-31'
  let resta = falta, dia = h, voltas = 0
  while (resta > 0 && voltas++ < 600) { dia = mais(dia, 7); resta -= real > 0.2 ? real : dia <= prova ? 1.5 : 8 }
  return { falta: Math.round(falta), ritmo: real > 0.2 ? real : h <= prova ? 1.5 : 8, real: real > 0.2, fim: dia }
}
