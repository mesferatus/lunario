import type { Estado } from './tipos'
import { minutos } from './datas'
import { topicoDoIta } from './conteudo'
import { paraHoje } from './revisao'
import { diaDe } from './rotina'

const LIVRES = ['livre', 'pausa', 'leve', 'casa']
/** Quantos minutos livres há agora, até o próximo compromisso. Zero no trabalho, na aula ou num bloco que ainda está por fazer. */
export function tempoLivre(e: Estado, h: string, agora: number): number {
  const feitos = e.dias[h]?.feitos ?? [], bs = diaDe(e, h), vale = (b: (typeof bs)[number]) => !LIVRES.includes(b.tipo) && !feitos.includes(b.id) && !b.opcional || b.id.endsWith(':dormir')
  const pend = e.pendencias.filter(p => p.data === h && p.hora && !p.feita && !p.largada).map(p => minutos(p.hora!))
  if (bs.some(b => vale(b) && b.tipo !== 'cuidado' && minutos(b.ini) <= agora && agora < minutos(b.fim)) || agora < 6 * 60) return 0
  const depois = [23 * 60, ...bs.filter(vale).map(b => minutos(b.ini)), ...pend].filter(x => x > agora)
  return depois.length ? Math.min(...depois) - agora : 0
}
export interface Cabe { id: string; nome: string; porque: string; min: number; ir?: string; criar?: 'revisar'; pend?: string }
/** O que dá para fazer em tantos minutos, do que mais ajuda para o que é só gostoso. Nunca mais de três. */
export function oQueCabe(e: Estado, h: string, min: number): Cabe[] {
  const xs: Cabe[] = [], fila = paraHoje(e, h).length, feitos = e.dias[h]?.feitos ?? [], topico = topicoDoIta(e, h), solta = e.pendencias.find(p => !p.feita && !p.largada && !p.hora && p.data === h) ?? e.pendencias.find(p => !p.feita && !p.largada && !p.data), erro = e.erros.find(x => !x.refeito && x.volta && x.volta <= h)
  if (fila) xs.push({ id: 'cartoes', nome: `Revisar ${fila} ${fila === 1 ? 'cartão' : 'cartões'}`, porque: 'Voltam hoje', min: Math.max(3, Math.ceil(fila / 3)), criar: 'revisar' })
  if (min >= 45 && topico) xs.push({ id: 'topico', nome: topico.t.nome, porque: 'O próximo do ITA', min: 45, ir: `topico/${topico.t.id}` })
  if (erro) xs.push({ id: 'erro', nome: 'Refazer uma questão que errou', porque: 'Está na hora de voltar nela', min: 10, ir: 'ita/erros' })
  if (solta) xs.push({ id: 'pend', nome: solta.texto, porque: solta.data ? 'Está para hoje' : 'Pendência sem data', min: 10, pend: solta.id })
  xs.push({ id: 'questao', nome: 'Uma questão de prova', porque: e.ultimaQuestao ? 'De onde você parou' : 'Para começar', min: 12, ir: e.ultimaQuestao ? `prova/${e.ultimaQuestao}` : 'ita/mapa' })
  if (!feitos.includes('along:estudo')) xs.push({ id: 'alongar', nome: 'Pausa para alongar', porque: 'Na cadeira mesmo', min: 3, ir: 'treino/alongar' })
  xs.push({ id: 'ingles', nome: 'Palavras de inglês', porque: 'Cartões rápidos', min: 5, ir: 'ita/ingles' })
  return xs.filter(x => x.min <= min).slice(0, 3)
}
