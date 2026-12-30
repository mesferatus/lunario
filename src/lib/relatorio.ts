import { diasDoMes, gastosDo, mesMais, porCategoria, proteina, refeicoesDo, soma } from './bem'
import { segunda } from './datas'
import { diaDe, itaDoDia } from './rotina'
import type { Estado } from './tipos'

const media = (xs: (number | undefined)[]) => { const v = xs.filter((x): x is number => !!x); return v.length ? { m: v.reduce((a, b) => a + b, 0) / v.length, n: v.length } : undefined }
/** o mês em números, até hoje; a parte de saúde e a de gastos a tela só mostra se a pessoa pedir */
export function resumoMes(e: Estado, mes: string, h: string) {
  const dias = diasDoMes(mes, h), no = (d?: string) => !!d && d.slice(0, 7) === mes && d <= h
  const rotina = dias.filter(d => d >= e.config.inicio).map(d => { const f = e.dias[d]?.feitos ?? [], bs = diaDe(e, d).filter(b => b.marca && !b.opcional); return { d, feitos: bs.filter(b => f.includes(b.id)).length, total: bs.length } })
  const topicos = Object.entries(e.checks).filter(([k, d]) => k.startsWith('topico:') && no(d)).map(([k]) => k.slice(7)), praticas = e.praticas.filter(p => no(p.data)), foco = (a: string) => e.tempo.filter(t => no(t.data) && t.area === a).reduce((s, t) => s + t.min, 0)
  const cardio = e.cardio.filter(c => no(c.data)), agua = dias.map(d => e.bem.agua[d]), gastos = gastosDo(e.gastos, mes), prot = dias.map(d => proteina(refeicoesDo(e.bem, d)))
  return {
    dias: dias.length, rotina, feitos: rotina.reduce((s, x) => s + x.feitos, 0), total: rotina.reduce((s, x) => s + x.total, 0), melhor: rotina.filter(x => x.feitos).sort((a, b) => b.feitos / b.total - a.feitos / a.total || b.feitos - a.feitos)[0],
    ita: dias.reduce((s, d) => s + itaDoDia(e, d), 0), facul: foco('facul'), cursos: foco('estudos'), topicos, questoes: praticas.reduce((s, p) => s + p.qs.length, 0), certas: praticas.reduce((s, p) => s + p.certas.length, 0),
    treinos: e.treinos.filter(t => t.fim && no(t.data)).length, pend: e.pendencias.filter(p => no(p.feita)).length, passos: e.metas.reduce((s, m) => s + m.passos.filter(p => no(p.feito)).length, 0),
    fechos: Object.entries(e.fechos).filter(([s, f]) => s === segunda(s) && no(s) && (f.bom || f.mudar)).sort(([a], [b]) => a.localeCompare(b)),
    saude: { sono: media(dias.map(d => e.diario[d]?.sono)), humor: media(dias.map(d => e.diario[d]?.humor)), cardio: Math.round(cardio.reduce((s, c) => s + c.seg, 0) / 60), sessoes: cardio.length, agua: media(agua), prot: media(prot) },
    gastos: { total: soma(gastos), antes: soma(gastosDo(e.gastos, mesMais(mes, -1))), tipos: porCategoria(gastos) },
  }
}
