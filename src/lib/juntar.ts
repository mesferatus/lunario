import type { Estado } from './tipos'
import { arrumar } from './ciclo'

/** Junta duas versões dos dados a partir da última que as duas tinham em comum. Só o que mudou de um lado passa para o outro. */
type O = Record<string, unknown>
const objeto = (x: unknown): x is O => !!x && typeof x === 'object' && !Array.isArray(x)
export const igual = (a: unknown, b: unknown): boolean => {
  if (a === b) return true
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => igual(x, b[i]))
  if (objeto(a) && objeto(b)) { const k = Object.keys(a).filter(x => a[x] !== undefined), l = Object.keys(b).filter(x => b[x] !== undefined); return k.length === l.length && k.every(x => igual(a[x], b[x])) }
  return false
}
/** o que identifica um item de lista */
const marca = (x: unknown): string | undefined => objeto(x) ? typeof x.id === 'string' ? x.id : typeof x.ini === 'string' ? `ini:${x.ini}` : typeof x.data === 'string' ? `data:${x.data}${typeof x.area === 'string' ? `:${x.area}:${String(x.min)}` : ''}${typeof x.nome === 'string' ? `:${x.nome}` : ''}` : undefined : typeof x === 'string' || typeof x === 'number' ? String(x) : undefined
const lista = (xs: unknown[]) => { const m = new Map<string, unknown>(); let n = 0; for (const x of xs) { const k = marca(x); if (k === undefined) return null; let c = k; while (m.has(c)) c = `${k}#${++n}`; m.set(c, x) } return m }

export function juntar(base: unknown, meu: unknown, outro: unknown): unknown {
  if (igual(meu, outro) || igual(outro, base)) return meu
  if (igual(meu, base)) return outro
  if (objeto(meu) && objeto(outro)) {
    const b = objeto(base) ? base : {}, r: O = {}
    for (const k of new Set([...Object.keys(meu), ...Object.keys(outro)])) { const v = juntar(b[k], meu[k], outro[k]); if (v !== undefined) r[k] = v }
    return r
  }
  if (Array.isArray(meu) && Array.isArray(outro)) {
    const b = lista(Array.isArray(base) ? base : []), m = lista(meu), o = lista(outro)
    if (b && m && o) {
      const r: unknown[] = []
      for (const [k, x] of m) { if (o.has(k)) r.push(juntar(b.get(k), x, o.get(k))); else if (!b.has(k) || !igual(x, b.get(k))) r.push(x) }
      for (const [k, x] of o) if (!m.has(k) && (!b.has(k) || !igual(x, b.get(k)))) r.push(x)
      return r
    }
  }
  // os dois mudaram a mesma coisa: apagar perde para editar, e entre duas edições fica a deste aparelho
  return meu === undefined ? outro : meu
}
/** o que só sai do aparelho se a pessoa ligar: corpo, ciclo, sono, humor, água, remédios, refeições, diário, cardio e como ficou depois do treino */
export function semSaude(e: Estado): Estado {
  const r = structuredClone(e) as Partial<Estado> & O
  delete r.corpo; delete r.ciclo; delete r.diario; delete r.cardio; delete r.cardioAberto; delete r.metaCardio; delete r.planoCardio; delete r.bem; delete r.paginas
  if (r.notas) delete r.notas.plano
  for (const t of [...(r.treinos ?? []), ...(r.treinoAberto ? [r.treinoAberto] : [])]) delete t.sentiu
  return r as Estado
}
/** devolve aos dados juntados a parte de saúde deste aparelho */
export function comMinhaSaude(junto: Estado, meu: Estado): Estado {
  const r = structuredClone(junto)
  r.corpo = meu.corpo; r.ciclo = meu.ciclo; r.diario = meu.diario; r.bem = meu.bem; r.paginas = meu.paginas; r.cardio = meu.cardio; r.metaCardio = meu.metaCardio; if (meu.planoCardio) r.planoCardio = meu.planoCardio; else delete r.planoCardio; if (meu.cardioAberto) r.cardioAberto = meu.cardioAberto; else delete r.cardioAberto
  if (meu.notas.plano) r.notas.plano = meu.notas.plano; else delete r.notas.plano
  const s = new Map(meu.treinos.map(t => [t.id, t.sentiu])); for (const t of r.treinos) { const x = s.get(t.id); if (x) t.sentiu = x; else delete t.sentiu }
  return r
}
/** O que veio do outro aparelho entra no fim das listas. Aqui volta para a ordem do tempo, porque "o último" decide o próximo treino e a tendência do peso. */
export function emOrdem(junto: Estado): Estado {
  const e = structuredClone(junto)
  const por = <T extends { data: string }>(xs: T[], k: (x: T) => string = x => x.data) => xs.sort((a, b) => k(a).localeCompare(k(b)))
  por(e.treinos, t => `${t.data} ${t.fim ?? ''}`); por(e.corpo.pesos); por(e.corpo.medidas); por(e.cardio); por(e.tempo); por(e.tiragens); por(e.simulados, s => s.comecou); por(e.praticas); por(e.gastos); por(e.bem.refeicoes)
  e.ciclo.periodos = arrumar(e.ciclo.periodos)
  return e
}
/** as fotos que os dados citam */
export function fotosDe(e: Partial<Estado>): string[] {
  const xs = new Set<string>(), anda = (x: unknown, k = ''): void => { if (typeof x === 'string') { if (['foto', 'visao'].includes(k)) xs.add(x) } else if (Array.isArray(x)) for (const y of x) { if (k === 'fotos' && typeof y === 'string') xs.add(y); else anda(y) } else if (objeto(x)) for (const [c, v] of Object.entries(x)) anda(v, c) }
  anda(e); return [...xs]
}
