import type { Estado, Pendencia, Repete } from './tipos'
import { DIAS, diaSemana, mais, maisMeses, segunda } from './datas'

/** o próximo dia de uma repetição, sempre depois de "hoje" para não empilhar o que ficou para trás */
export function proximaData(r: Repete, de: string, hoje: string): string {
  const cada = Math.max(1, Math.round(r.cada))
  if (r.unidade === 'mes') { const dia = r.diaMes ?? +de.slice(8); for (let i = 1; i < 600; i++) { const um = maisMeses(`${de.slice(0, 7)}-01`, cada * i), d = mais(um, Math.min(dia, +mais(maisMeses(um, 1), -1).slice(8)) - 1); if (d > hoje) return d } }
  const dias = r.unidade === 'semana' && r.dias?.length ? r.dias : null
  if (dias) for (let i = 1, base = segunda(de); i < 3700; i++) { const d = mais(de, i); if (d > hoje && dias.includes(diaSemana(d)) && Math.round((Date.parse(segunda(d)) - Date.parse(base)) / 6048e5) % cada === 0) return d }
  const passo = cada * (r.unidade === 'semana' ? 7 : 1)
  let d = de; do d = mais(d, passo); while (d <= hoje); return d
}
export function falaRepete(r: Repete) {
  if (r.unidade === 'semana' && r.dias?.length) { const n = r.dias.join() === '1,2,3,4,5' ? 'de segunda a sexta' : r.dias.map(d => DIAS[d]).join(', ').replace(/, ([^,]*)$/, ' e $1'); return r.cada > 1 ? `${n}, a cada ${r.cada} semanas` : r.dias.join() === '1,2,3,4,5' ? n : `toda semana: ${n}` }
  const [um, varios] = { dia: ['todo dia', 'dias'], semana: ['toda semana', 'semanas'], mes: ['todo mês', 'meses'] }[r.unidade]
  return r.cada > 1 ? `a cada ${r.cada} ${varios}` : um
}
/** guarda o dia combinado do mensal, para o dia 31 não virar 28 para sempre depois de fevereiro */
export const comDia = (r: Repete, data?: string): Repete => r.unidade === 'mes' && !r.diaMes && data ? { ...r, diaMes: +data.slice(8) } : { ...r }
/** Leva para outro dia sem mudar o dia combinado de quem repete. */
export function levar(p: Pendencia, data: string) { if (p.repete) p.repete = comDia(p.repete, p.data); p.data = data }
/** "Deixar pra lá": quem repete só pula esta vez; o resto sai da lista. */
export function largar(p: Pendencia, hoje: string) { if (p.repete) levar(p, proximaData(p.repete, p.data ?? hoje, hoje)); else p.largada = hoje }
/** Marca ou desmarca. Ao concluir uma que se repete, a próxima já nasce; desmarcar no mesmo dia a retira. */
export function alternar(e: Estado, id: string, hoje: string, novoId: () => string) {
  const p = e.pendencias.find(x => x.id === id); if (!p) return
  if (p.feita) { delete p.feita; e.pendencias = e.pendencias.filter(x => x.veio !== id || x.feita) }
  else {
    p.feita = hoje
    if (p.repete && !e.pendencias.some(x => x.veio === id)) {
      const nova: Pendencia = { id: novoId(), texto: p.texto, data: proximaData(p.repete, p.data ?? hoje, hoje), repete: comDia(p.repete, p.data), veio: id }
      if (p.hora) nova.hora = p.hora; if (p.avisar !== undefined) nova.avisar = p.avisar
      if (p.sub) nova.sub = p.sub.map(s => ({ id: s.id, t: s.t }))
      e.pendencias.push(nova)
    }
  }
  const feito = p.feita
  if (p.passo) { const [m, q] = p.passo.split(':'), passo = e.metas.find(x => x.id === m)?.passos.find(x => x.id === q); if (passo) { if (feito) passo.feito = feito; else delete passo.feito } }
  const pronto = ({ 'p-roupa': 'roupa', 'p-academia': 'academia' } as const)[id as 'p-roupa']
  if (pronto) { if (feito) e.prontoTreino[pronto] = feito; else delete e.prontoTreino[pronto] }
}
