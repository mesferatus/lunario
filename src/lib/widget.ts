import type { Estado } from './tipos'
import { DIAS, diaSemana, extenso, falaHora, mais } from './datas'
import { diaDe, treinoLiberado } from './rotina'
import { fase } from './lua'
import { fichasDe, proximaLetra } from './treino'

const DIAS_A_FRENTE = 7, LINHAS = 7
const treinoDoDia = (e: Estado, d: string, h: string) => {
  const b = diaDe(e, d).find(x => x.tipo === 'treino'), fs = fichasDe(e), f = fs.find(x => x.letra === proximaLetra(e.treinos, fs.map(y => y.letra).join('')))!
  if (d === h && e.treinos.some(t => t.data === d && t.fim)) return { titulo: 'Treino', linhas: 'Feito hoje. Descanse bem.', ir: 'treino' }
  return b && treinoLiberado(e, d) ? { titulo: `Treino ${f.letra}, ${falaHora(b.ini)}`, linhas: f.nome, ir: 'treino' } : { titulo: 'Treino', linhas: 'Hoje é dia de descanso.', ir: 'treino' }
}
const proximaDe = (e: Estado) => { const u = e.ultimaQuestao, n = Object.values(e.metodo).filter(x => x.ok).length; return { titulo: 'Próxima questão', linhas: u ? `Prova ${u.split('/')[0]}, ${u.includes('/i') ? 'inglês ' : 'questão '}${u.split('/')[1].replace('i', '')}\n${n} já gravadas` : 'Toque para começar a primeira.' } }
const luaDoDia = (d: string) => { const f = fase(new Date(`${d}T12:00:00`)); return { titulo: f.nome[0].toUpperCase() + f.nome.slice(1), linhas: `${Math.round(f.luz * 100)}% iluminada`, ir: 'espirito' } }
/** O que o widget mostra em cada um dos próximos dias, para ele virar o dia sem o app abrir. */
export function diasDoWidget(e: Estado, h: string) {
  const questao = { ...proximaDe(e), ir: e.ultimaQuestao ? `prova/${e.ultimaQuestao}` : 'ita/provas' }
  return Object.fromEntries(Array.from({ length: DIAS_A_FRENTE }, (_, i) => {
    const d = mais(h, i), feitos = e.dias[d]?.feitos ?? []
    const xs = [
      ...diaDe(e, d).filter(b => b.marca && !b.opcional && b.tipo !== 'cuidado' && !feitos.includes(b.id)).map(b => ({ hora: b.ini, texto: `${falaHora(b.ini)}  ${b.nome}` })),
      ...e.pendencias.filter(p => !p.feita && !p.largada && (!p.data || p.data === d)).map(p => ({ hora: p.hora ?? (p.data ? '98' : '99'), texto: `${p.hora ? `${falaHora(p.hora)}  ` : ''}${p.texto}` })),
    ].sort((a, b) => a.hora.localeCompare(b.hora)).map(x => x.texto).slice(0, LINHAS)
    return [d, { titulo: `${DIAS[diaSemana(d)]}, ${extenso(d)}`, linhas: xs.join('\n') || 'Tudo feito por aqui.', treino: treinoDoDia(e, d, h), questao, lua: luaDoDia(d) }]
  }))
}
