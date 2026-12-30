import { produce } from 'immer'
import { useSyncExternalStore } from 'react'
import type { Estado } from './tipos'
import { guardar, pegar } from './idb'
import { BEM } from './bem'
import { CUIDADOS } from '../dados/cuidados'
import { DATAS, METAS } from '../dados/metas'
import { PENDENCIAS } from '../dados/rotina'

const TEMA_PADRAO = { temaModo: 'fixo', temaEscuro: 'cafe', temaClaro: 'papiro', tema: 'cafe' } as const
export const novo = (): Estado => ({
  v: 1,
  config: {
    nomeLuma: 'Luma', esconderLuma: false, pouco: false,
    ...TEMA_PADRAO, ar: 'ceu', sons: false, vibra: true,
    letra: 1, roupa: 'tema',
    noites: [], ferias: false, inicio: '2027-01-04',
    horas: { acordar: '06:00', skincare: '22:00', dormir: '22:30' },
    trabalho: { ida: '07:10', entrada: '08:00', almoco: '12:00', volta: '13:00', saida: '17:00', casa: '18:00' }, feriados: true, folgas: [],
    lembretes: { ligado: false, manha: true, noite: true, preparar: true, dormir: true, hora: '06:20', pendencias: true, ciclo: true },
    ordem: ['base', 'ia', 'blue', 'java'],
  },
  checks: {}, notas: {}, respostas: {}, meusEx: {}, revisao: {}, revistos: {}, erros: [], provas: {}, metodo: {},
  pendencias: structuredClone(PENDENCIAS), dias: {}, trocas: { sempre: {}, semanas: {} }, noitesDaSemana: {}, tempo: [],
  prontoTreino: {}, treinos: [], corpo: { pesos: [], medidas: [], plano: '' },
  materias: [], cuidados: structuredClone(CUIDADOS), tiragens: [], rituais: [], kali: '', cartaDoDia: {},
  metas: structuredClone(METAS), datas: structuredClone(DATAS), fichas: {}, matriz: [], artigosMeus: [],
  pontos: {}, simulados: [], praticas: [], grifos: [], duvidas: [], meusCartoes: {}, planoIta: {}, minhasFichas: {}, escala: { vezes: 3 }, planoMeu: [], listas: [], cardio: [], metaCardio: 90, fechos: {}, ciclo: { periodos: [], dias: {} }, diario: {}, bem: structuredClone(BEM), paginas: {}, gastos: [],
})

const objeto = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x)
/** completa o que faltar com o padrão, sem nunca descartar o que a pessoa tem guardado */
function completar(base: unknown, dado: unknown): unknown {
  if (dado === undefined || dado === null) return base
  if (Array.isArray(base)) return Array.isArray(dado) ? dado : base
  if (objeto(base)) {
    if (!objeto(dado)) return base
    const r: Record<string, unknown> = { ...dado }
    for (const k in base) r[k] = completar(base[k], dado[k])
    return r
  }
  return base === undefined || typeof base === typeof dado ? dado : base
}
export const normalizar = (x: unknown) => completar(novo(), x) as Estado

let atual = novo()
const ouvintes = new Set<() => void>()
const avisa = () => ouvintes.forEach(f => f())
let espera: ReturnType<typeof setTimeout> | undefined, sujo = false
export let falhaAoSalvar = false

export async function salvarJa() {
  clearTimeout(espera)
  if (!sujo) return
  sujo = false
  try { await guardar('estado', atual); falhaAoSalvar = false } catch (e) { sujo = true; falhaAoSalvar = true; console.error('não consegui salvar', e) }
}
const agendar = () => { sujo = true; clearTimeout(espera); espera = setTimeout(() => void salvarJa(), 250) }

export const estado = () => atual
export function mudar(f: (e: Estado) => void) {
  const depois = produce(atual, r => { f(r) })
  if (depois === atual) return
  // letras digitadas em seguida viram um passo só no desfazer
  const agora = Date.now(); if (agora - ultima > 700 || !antes.length) { antes.push(atual); if (antes.length > 60) antes.shift() }
  ultima = agora; frente = []
  atual = depois; agendar(); avisa()
}
let antes: Estado[] = [], frente: Estado[] = [], ultima = 0
const anda = (de: Estado[], para: Estado[]) => { const x = de.pop(); if (!x) return false; para.push(atual); atual = x; ultima = 0; agendar(); avisa(); return true }
export const desfazer = () => anda(antes, frente)
export const refazer = () => anda(frente, antes)
/** o que veio antes daqui não volta mais com o desfazer */
export const esquecerPassos = () => { antes = []; frente = []; ultima = 0 }
export async function trocarTudo(e: Estado) { esquecerPassos(); atual = e; sujo = true; avisa(); await salvarJa() }

export async function carregar() {
  const g = await pegar<unknown>('estado')
  if (g) { atual = normalizar(g); const c = atual.config; if (c.temaModo === 'sistema' && c.temaEscuro === 'bosque' && c.temaClaro === 'herbario' && c.tema === 'bosque') atual = { ...atual, config: { ...c, ...TEMA_PADRAO } } }
  avisa()
  addEventListener('visibilitychange', () => { if (document.hidden) void salvarJa() })
  addEventListener('pagehide', () => void salvarJa())
}
const ouvir = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }
export const useEstado = () => useSyncExternalStore(ouvir, estado, estado)
export const assinar = ouvir
export const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)

/** liga ou desliga um check guardado por id */
export const marcar = (id: string, data: string) => mudar(e => { if (e.checks[id]) delete e.checks[id]; else e.checks[id] = data })
