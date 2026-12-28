import type { Estado } from './tipos'
import { DIAS, diaSemana, extenso, falaHora, mais } from './datas'
import { diaDe } from './rotina'

const DIAS_A_FRENTE = 7, LINHAS = 7
/** O que o widget mostra em cada um dos próximos dias, para ele virar o dia sem o app abrir. */
export function diasDoWidget(e: Estado, h: string) {
  return Object.fromEntries(Array.from({ length: DIAS_A_FRENTE }, (_, i) => {
    const d = mais(h, i), feitos = e.dias[d]?.feitos ?? []
    const xs = [
      ...diaDe(e, d).filter(b => b.marca && !b.opcional && b.tipo !== 'cuidado' && !feitos.includes(b.id)).map(b => ({ hora: b.ini, texto: `${falaHora(b.ini)}  ${b.nome}` })),
      ...e.pendencias.filter(p => !p.feita && !p.largada && (!p.data || p.data === d)).map(p => ({ hora: p.hora ?? (p.data ? '98' : '99'), texto: `${p.hora ? `${falaHora(p.hora)}  ` : ''}${p.texto}` })),
    ].sort((a, b) => a.hora.localeCompare(b.hora)).map(x => x.texto).slice(0, LINHAS)
    return [d, { titulo: `${DIAS[diaSemana(d)]}, ${extenso(d)}`, linhas: xs.join('\n') || 'Tudo feito por aqui.' }]
  }))
}
