import { proximaVez } from './cuidados'
import { DIAS_CURTOS, diaSemana, falaHora } from './datas'
import { feriadosDe } from './feriados'
import { comDia, proximaData } from './pendencias'
import { diaDe } from './rotina'
import type { Bloco, Estado, Evento, Pendencia } from './tipos'

/** o dia escolhido no calendário, para o + criar nele */
export const diaAberto: { v?: string } = {}
export type Classe = 'feriado' | 'agenda' | 'cuidado' | 'meta' | 'data' | 'prazo' | 'pendencia' | 'rotina'
export interface Marcado { id: string; data: string; nome: string; tipo: Classe; hora?: string; sub?: string; feito?: boolean; /** tela que abre ao tocar */ para?: string; pend?: Pendencia; bloco?: Bloco }

/** tudo o que tem data entre dois dias, sem os blocos da rotina */
export function marcados(e: Estado, de: string, ate: string, eventos: Evento[] = []): Marcado[] {
  const xs: Marcado[] = [], cabe = (d?: string): d is string => !!d && d >= de && d <= ate
  for (let a = +de.slice(0, 4); a <= +ate.slice(0, 4); a++) for (const f of feriadosDe(e, a)) if (cabe(f.data)) xs.push({ id: `f${f.data}`, data: f.data, tipo: 'feriado', nome: f.nome, sub: f.facultativo ? 'ponto facultativo' : 'feriado' })
  for (const v of eventos) if (cabe(v.data)) xs.push({ id: v.id, data: v.data, tipo: 'agenda', nome: v.nome, hora: v.ini, sub: v.onde || 'da sua agenda' })
  for (const c of e.cuidados) {
    if (cabe(c.marcado?.data)) xs.push({ id: `m${c.id}`, data: c.marcado!.data, tipo: 'cuidado', nome: c.nome, hora: c.marcado!.hora, sub: c.marcado!.onde || 'horário marcado', para: c.grupo === 'casa' ? 'cuidados/casa' : 'cuidados' })
    else { const p = c.grupo === 'corpo' ? proximaVez(c) : undefined; if (cabe(p)) xs.push({ id: `c${c.id}`, data: p, tipo: 'cuidado', nome: c.nome, sub: 'já pode de novo', para: 'cuidados' }) }
  }
  for (const m of e.metas) if (cabe(m.prazo)) xs.push({ id: m.id, data: m.prazo, tipo: 'meta', nome: m.nome, sub: 'prazo da meta', para: 'metas' })
  for (const d of e.datas) if (cabe(d.data)) xs.push({ id: d.id, data: d.data, tipo: 'data', nome: d.nome, sub: d.quando, para: 'metas/datas' })
  for (const m of e.materias) for (const p of m.prazos) if (cabe(p.data)) xs.push({ id: p.id, data: p.data, tipo: 'prazo', nome: p.nome, sub: m.nome, feito: !!p.feito, para: 'faculdade' })
  if (cabe(e.config.provaIta)) xs.push({ id: 'ita', data: e.config.provaIta, tipo: 'prazo', nome: 'Prova do ITA', sub: 'Mestrado', para: 'ita' })
  for (const p of e.pendencias) {
    if (p.largada || !p.data) continue
    if (cabe(p.feita ?? p.data)) xs.push({ id: p.id, data: p.feita ?? p.data, tipo: 'pendencia', nome: p.texto, hora: p.hora, feito: !!p.feita, pend: p })
    // as próximas de quem repete aparecem, menos as de todo dia, que encheriam o mês
    if (p.repete && !p.feita && p.repete.unidade !== 'dia' && !(p.repete.dias && p.repete.dias.length > 2)) for (let r = comDia(p.repete, p.data), d = proximaData(r, p.data, p.data), i = 0; d <= ate && i < 400; d = proximaData(r, d, d), i++) if (cabe(d)) xs.push({ id: `${p.id}:${d}`, data: d, tipo: 'pendencia', nome: p.texto, hora: p.hora, sub: 'repete' })
  }
  return xs.sort((a, b) => a.data.localeCompare(b.data) || (a.hora ?? '').localeCompare(b.hora ?? ''))
}
/** a rotina de um dia, no mesmo formato, para a lista */
export const rotinaDo = (e: Estado, data: string): Marcado[] => diaDe(e, data).filter(b => !['fixo', 'pausa'].includes(b.tipo)).map(b => ({ id: b.id, data, tipo: 'rotina', nome: b.nome, hora: b.ini, sub: `até ${falaHora(b.fim)}`, feito: e.dias[data]?.feitos.includes(b.id), bloco: b }))
/** as 42 casas do mês, da segunda ao domingo */
export function casas(ano: number, mes: number) { const um = new Date(ano, mes, 1), ini = 1 - (um.getDay() + 6) % 7, dias = new Date(ano, mes + 1, 0).getDate(), n = Math.ceil((dias + 1 - ini) / 7) * 7; return Array.from({ length: n }, (_, i) => new Date(ano, mes, ini + i)) }
export const diaCurto = (d: string) => `${DIAS_CURTOS[diaSemana(d)]}, ${+d.slice(8)}`
