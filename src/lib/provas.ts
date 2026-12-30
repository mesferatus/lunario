import { useEffect, useState } from 'react'
import lista from '../dados/estudos/apostilas.json'
import { hoje } from './datas'
import { responder } from './revisao'
import type { Estado } from './tipos'

export interface Questao { n: number; tema: string; topicos: string[]; letra: string; /** lembrete curto do que a questão pede */ pede: string; md: string; /** a versão curta, para copiar até gravar */ copiar: string; /** só faz sentido com a figura do PDF */ figura?: boolean }
export interface Prova { url: string; urlIngles?: string; oficial?: boolean; /** o gabarito do inglês sai à parte */ inglesOficial?: boolean; /** é simulado do plano: a resolução fica fechada até ele ser feito */ trava?: boolean; matematica: Questao[]; ingles: Questao[] }
export type Provas = Record<string, Prova>
export interface Capitulo { id: string; nome: string; topicos: string[]; /** depois do texto vêm a anotação e os exercícios destes tópicos */ junta?: boolean }
export interface Apostila { id: string; nome: string; parte: string; resumo: string; min: number; modulo?: string; provas?: string[]; capitulos: Capitulo[] }
export const APOSTILAS = lista as Apostila[]
export const APOSTILA = new Map(APOSTILAS.map(a => [a.id, a]))

/** carrega um arquivo de conteúdo só quando a tela precisa dele */
function useArquivo<T>(abre: (() => Promise<{ default: T }>) | undefined, chave: string) {
  const [x, setX] = useState<{ chave: string; v: T }>()
  useEffect(() => { let vivo = true; void abre?.().then(m => { if (vivo) setX({ chave, v: m.default }) }); return () => { vivo = false } }, [chave]) // eslint-disable-line react-hooks/exhaustive-deps
  return x?.chave === chave ? x.v : undefined
}
type Textos = Record<string, string>
const PASSOS = import.meta.glob<{ default: Textos }>('../dados/estudos/passos-*.json'), TEXTOS = import.meta.glob<{ default: Textos }>('../dados/estudos/apostila-*.json')
export const abrirProvas = () => import('../dados/estudos/provas.json') as unknown as Promise<{ default: Provas }>
export const useProvas = () => useArquivo(abrirProvas, 'provas')
export const usePassos = (parte: string) => useArquivo(PASSOS[`../dados/estudos/passos-${parte}.json`], parte)
export const useTextos = (parte: string) => useArquivo(TEXTOS[`../dados/estudos/apostila-${parte}.json`], parte)

/** o endereço de uma questão: "2024-2/5", ou "2024-2/i5" no inglês */
export const questoesDe = (id: string, p: Prova) => [...p.matematica.map(q => ({ id: `${id}/${q.n}`, prova: id, q, ingles: false })), ...(p.ingles ?? []).map(q => ({ id: `${id}/i${q.n}`, prova: id, q, ingles: true }))]
export type Achada = ReturnType<typeof questoesDe>[number]
export function acharQuestao(ps: Provas, id: string): Achada | undefined { const p = ps[id.split('/')[0]]; return p && questoesDe(id.split('/')[0], p).find(x => x.id === id) }
export const nomeDaQuestao = (x: Achada) => `${x.prova}, ${x.ingles ? 'inglês, ' : ''}questão ${x.q.n}`

/** a resolução de um simulado só abre depois de ele ser feito, ou se a pessoa mandar abrir */
export const trancada = (e: Pick<Estado, 'provas' | 'simulados'>, id: string, p?: Prova) => !!p?.trava && !e.provas[id]?.aberta && !e.simulados.some(s => s.prova === id && s.fim)
/** as que serão simulado primeiro, na ordem do plano; depois, da mais nova para a mais velha */
export const ordemDasProvas = (ps: Provas) => Object.keys(ps).sort((a, b) => Number(!!ps[b].trava) - Number(!!ps[a].trava) || (ps[a].trava ? a.localeCompare(b) : b.localeCompare(a)))

export type Passo = 'ler' | 'copiar' | 'sozinho'
export const passoDe = (e: Pick<Estado, 'metodo'>, id: string): Passo => { const m = e.metodo[id]; return m?.copias ? 'sozinho' : m?.leu ? 'copiar' : 'ler' }
export const dominada = (e: Pick<Estado, 'metodo'>, id: string) => !!e.metodo[id]?.ok
/** onde continuar: a última aberta, se ainda falta, ou a primeira que falta nas provas livres */
export function proximaQuestao(e: Pick<Estado, 'metodo' | 'provas' | 'simulados' | 'ultimaQuestao'>, ps: Provas, depoisDe?: string): Achada | undefined {
  const xs = ordemDasProvas(ps).filter(id => !trancada(e, id, ps[id])).sort((a, b) => Number(!!ps[a].trava) - Number(!!ps[b].trava)).flatMap(id => questoesDe(id, ps[id])), u = e.ultimaQuestao
  if (!depoisDe && u) { const x = xs.find(y => y.id === u); if (x && !dominada(e, u)) return x }
  const i = xs.findIndex(x => x.id === (depoisDe ?? u)); return [...xs.slice(i + 1), ...xs.slice(0, Math.max(0, i))].find(x => !dominada(e, x.id))
}
/** respondeu sem olhar: entra na revisão espaçada, como os cartões */
export function semOlhar(e: Estado, id: string, lembrei: boolean, h = hoje()) {
  const m = (e.metodo[id] ??= {}); m.ok = lembrei; m.vezes = (m.vezes ?? 0) + 1; m.data = h; responder(e, `prova:${id}`, lembrei, h, false)
}
/** as letras que o app conhece, na posição de cada questão, para corrigir o simulado de uma vez */
export const gabaritoDe = (p: Prova, total: number) => Array.from({ length: total }, (_, i) => p.matematica.find(q => q.n === i + 1)?.letra.toUpperCase() ?? '')
export const capituloLido = (e: Pick<Estado, 'checks'>, a: Apostila, c: Capitulo) => !!e.checks[`apostila:${a.id}/${c.id}`]
