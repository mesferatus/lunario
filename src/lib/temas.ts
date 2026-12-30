import { useEffect, useState } from 'react'
import { hoje, mais } from './datas'
import { novoId } from './estado'
import { acharQuestao, trancada, type Provas } from './provas'
import type { Estado, Pratica } from './tipos'

/** um assunto da prova do ITA, com tudo o que já caiu dele */
export interface Tema { id: string; nome: string; ingles?: true; topicos: string[]; /** cada questão está em um tema só */ questoes: string[]; tambem?: string[]; /** em quantas provas caiu */ provas: number; /** questões por prova */ media: number; /** a média nas oito últimas */ recente: number; /** de 0 a 100 */ peso: number }
export interface Palavra { id: string; termo: string; pt: string; frase: string; frasePt: string; grupo: string; baralho?: string; provas?: string[] }

// o arquivo que ainda não chegou não derruba a tela: ela só não mostra a parte dele
const ARQUIVOS = import.meta.glob<{ default: unknown }>('../dados/estudos/{temas,vocabulario,resumos,leituras}.json')
const guardados = new Map<string, unknown>()
export const temArquivo = (n: string) => `../dados/estudos/${n}.json` in ARQUIVOS
export function useLista<T>(n: string): T[] | undefined {
  const [, pinta] = useState(0), v = guardados.get(n) as T[] | undefined
  useEffect(() => { if (guardados.has(n)) return; let vivo = true; void (ARQUIVOS[`../dados/estudos/${n}.json`]?.() ?? Promise.resolve({ default: [] })).then(m => { guardados.set(n, m.default); if (vivo) pinta(x => x + 1) }); return () => { vivo = false } }, [n])
  return v
}
export const useTemas = () => useLista<Tema>('temas')
export const usePalavras = () => useLista<Palavra>('vocabulario')

type Feitas = Pick<Estado, 'praticas' | 'simulados' | 'metodo'>
/** a última resposta dada a cada questão, venha de onde vier */
export function respostasDadas(e: Feitas): Map<string, { ok: boolean; data: string }> {
  const m = new Map<string, { ok: boolean; data: string }>(), por = (id: string, ok: boolean, data: string) => { const a = m.get(id); if (!a || a.data <= data) m.set(id, { ok, data }) }
  for (const [id, x] of Object.entries(e.metodo)) if (x.ok !== undefined) por(id, x.ok, x.data ?? '')
  for (const s of e.simulados) s.gabarito.forEach((g, i) => { if (g && s.marcou[i]) por(`${s.prova}/${i + 1}`, g === s.marcou[i], s.data) })
  for (const p of e.praticas) for (const id of p.qs) if (p.marcou[id]) por(id, p.certas.includes(id), p.data)
  return m
}
export interface Situacao { tema: Tema; feitas: number; certas: number; /** de 0 a 1: acerto, descontado enquanto há poucas respostas */ dominio: number; /** o que rende mais estudar agora */ urgencia: number }
const BASTANTE = 8
export function situacao(t: Tema, r: ReturnType<typeof respostasDadas>): Situacao {
  const xs = t.questoes.flatMap(id => r.get(id) ?? []), certas = xs.filter(x => x.ok).length, alvo = Math.min(BASTANTE, t.questoes.length) || 1
  const dominio = xs.length ? certas / xs.length * Math.min(1, xs.length / alvo) : 0
  return { tema: t, feitas: xs.length, certas, dominio, urgencia: t.peso * (1 - dominio) }
}
export const mapa = (e: Feitas, ts: Tema[]) => { const r = respostasDadas(e); return ts.map(t => situacao(t, r)) }

const embaralhar = <T,>(xs: T[], sorte: () => number) => { const r = [...xs]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(sorte() * (i + 1)); [r[i], r[j]] = [r[j], r[i]] } return r }
/** as do tema que podem ser vistas: as de simulado guardado ficam de fora */
export const livresDe = (e: Pick<Estado, 'provas' | 'simulados'>, t: Tema, ps: Provas) => t.questoes.filter(id => { const x = acharQuestao(ps, id); return x && !trancada(e, x.prova, ps[x.prova]) })
/** primeiro as que faltam, depois as erradas, por último as já certas, das mais antigas */
export function sortearQuestoes(e: Estado, t: Tema, ps: Provas, n: number, sorte = Math.random) {
  const r = respostasDadas(e), grau = (id: string) => { const x = r.get(id); return !x ? 0 : x.ok ? 2 : 1 }
  return embaralhar(livresDe(e, t, ps), sorte).sort((a, b) => grau(a) - grau(b) || (r.get(a)?.data ?? '').localeCompare(r.get(b)?.data ?? '')).slice(0, n)
}
/** o tempo da prova: 16 questões em 90 minutos */
export const minutosPara = (n: number) => Math.round(n * 90 / 16)
export function terminarPratica(e: Estado, ps: Provas, agora = new Date()): string | undefined {
  const a = e.praticaAberta; if (!a) return
  const h = hoje(), certas = a.qs.filter(id => a.marcou[id] === acharQuestao(ps, id)?.q.letra.toUpperCase()), min = Math.min(480, Math.max(1, Math.round((+agora - Date.parse(a.comecou)) / 60000)))
  const p: Pratica = { id: a.id, nome: a.nome, tema: a.tema, data: h, min, qs: a.qs, marcou: a.marcou, certas }
  e.praticas.push(p); delete e.praticaAberta; e.tempo.push({ data: h, min, area: 'ita' })
  for (const id of a.qs) {
    const x = acharQuestao(ps, id); if (!x || certas.includes(id)) continue
    // em branco também volta: é o que ainda não sabe fazer
    const origem = `prat:${id}`; if (!e.erros.some(y => y.origem === origem && !y.refeito)) e.erros.push({ id: novoId(), questao: `Prova ${x.prova}, ${x.ingles ? 'inglês, ' : ''}questão ${x.q.n}: ${x.q.pede}`, tema: a.nome, motivo: 'teoria', resolucao: '', criado: h, volta: mais(h, 7), origem })
  }
  return p.id
}
