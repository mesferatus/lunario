import { TOPICOS } from './conteudo'
import { mais, entre, segunda } from './datas'
import { APOSTILA } from './provas'
import type { Duvida, Estado, Grifo } from './tipos'

/** o nome de um lugar do app a partir do endereço dele: "apostila/ita-algebra/c2", "topico/ita-1.1/anotacoes", "prova/2024-2/5" */
export function nomeDoLugar(onde: string): string {
  const [tela, a, b] = onde.split('/')
  if (tela === 'apostila') { const x = APOSTILA.get(a), c = x?.capitulos.find(y => y.id === b); return x ? c ? `${x.nome}: ${c.nome}` : x.nome : 'Apostila' }
  if (tela === 'topico') return TOPICOS.get(a)?.t.nome ?? 'Aula'
  if (tela === 'prova') return b ? `Prova ${a}, ${b[0] === 'i' ? `inglês ${b.slice(1)}` : `questão ${b}`}` : `Prova ${a}`
  return 'Geral'
}
/** agrupa pelo lugar, na ordem em que cada lugar apareceu */
export function porLugar(gs: Grifo[]): [string, Grifo[]][] { const m = new Map<string, Grifo[]>(); for (const g of gs) m.set(g.onde, [...(m.get(g.onde) ?? []), g]); return [...m] }
export const textoDosGrifos = (gs: Grifo[]) => porLugar(gs).map(([o, xs]) => `${nomeDoLugar(o)}\n${xs.map(x => `- ${x.texto}`).join('\n')}`).join('\n\n')
export const textoDasDuvidas = (ds: Duvida[]) => ds.map((d, i) => `${i + 1}. ${d.onde ? `${nomeDoLugar(d.onde)}. ` : ''}${d.texto}${d.foto ? ' (tenho foto da conta)' : ''}`).join('\n\n')

/** Questões respondidas em cada semana. A mesma questão conta uma vez por semana. */
export function questoesPorSemana(e: Pick<Estado, 'praticas' | 'simulados' | 'metodo'>, h: string, semanas = 6) {
  const m = new Map<string, Set<string>>(), por = (d: string | undefined, id: string) => { if (!d) return; const s = segunda(d); m.set(s, (m.get(s) ?? new Set()).add(id)) }
  for (const p of e.praticas) for (const q of p.qs) if (p.marcou[q]) por(p.data, q)
  for (const s of e.simulados) s.marcou.forEach((l, i) => { if (l) por(s.data, `${s.prova}/${i + 1}`) })
  for (const [id, x] of Object.entries(e.metodo)) if (x.vezes) por(x.data, id)
  return Array.from({ length: semanas }, (_, i) => { const data = mais(segunda(h), (i - semanas + 1) * 7); return { data, v: m.get(data)?.size ?? 0 } })
}
/** quantas por semana para passar por todas até uma semana antes da prova */
export function metaSugerida(faltam: number, prova: string | undefined, h: string) {
  const semanas = Math.max(1, Math.floor((entre(h, prova && prova > h ? prova : mais(h, 140)) - 7) / 7)); return { semanas, porSemana: Math.max(5, Math.ceil(faltam / semanas)) }
}
