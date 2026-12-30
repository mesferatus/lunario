import { useSyncExternalStore } from 'react'
import { daqui, mudarDaqui } from './aparelho'
import { nativo, vozNativa } from './nativo'
import { pedacos } from './texto'

// ---------- do texto escrito para o falado ----------
const CIMA: Record<string, string> = Object.fromEntries([...'⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿⁱᵃᵇᵏᵐˣʸᵗᵀ'].map((c, i) => [c, [...'0123456789+−niabkmxytT'][i]]))
const BAIXO: Record<string, string> = Object.fromEntries([...'₀₁₂₃₄₅₆₇₈₉₊₋ₐₑₒₓₙₖₘₚₛₜᵢⱼᵣᵤᵥ'].map((c, i) => [c, [...'0123456789+−aeoxnkmpstijruv'][i]]))
const SINAIS: [RegExp, string][] = [
  [/⇔|↔/g, ' equivale a '], [/⇒/g, ' implica '], [/→/g, ' leva a '], [/≠/g, ' diferente de '], [/≤/g, ' menor ou igual a '], [/≥/g, ' maior ou igual a '], [/≈|≅/g, ' aproximadamente '], [/≡/g, ' equivalente a '],
  [/±/g, ' mais ou menos '], [/[×·∙]/g, ' vezes '], [/÷/g, ' dividido por '], [/√\s*\(?/g, ' raiz de '], [/∛\s*\(?/g, ' raiz cúbica de '], [/∞/g, ' infinito '], [/∫/g, ' integral de '], [/∑|Σ/g, ' soma de '], [/∏/g, ' produto de '], [/∂/g, ' derivada parcial '], [/∇/g, ' gradiente de '],
  [/∉/g, ' não pertence a '], [/∈/g, ' pertence a '], [/∪/g, ' união '], [/∩/g, ' interseção '], [/⊂|⊆/g, ' contido em '], [/∅/g, ' conjunto vazio '], [/∀/g, ' para todo '], [/∃/g, ' existe '], [/¬/g, ' não '], [/∧/g, ' e '], [/∨/g, ' ou '], [/⊥/g, ' perpendicular a '], [/∥/g, ' paralelo a '], [/∠/g, ' ângulo '], [/∴/g, ', portanto '],
  [/Δ/g, ' delta '], [/π/g, ' pi '], [/θ/g, ' teta '], [/α/g, ' alfa '], [/β/g, ' beta '], [/γ/g, ' gama '], [/λ/g, ' lambda '], [/μ/g, ' mi '], [/σ/g, ' sigma '], [/ρ/g, ' rô '], [/φ|ϕ/g, ' fi '], [/ω/g, ' ômega '], [/ε/g, ' épsilon '], [/δ/g, ' delta '], [/°/g, ' graus '],
  [/−/g, ' menos '], [/=/g, ' igual a '], [/</g, ' menor que '], [/>/g, ' maior que '], [/\+/g, ' mais '],
]
const elevado = (n: string) => n === '2' ? ' ao quadrado ' : n === '3' ? ' ao cubo ' : ` elevado a ${n} `
export function falado(s: string): string {
  let t = s.replace(/https?:\/\/\S+/g, ' o link que está na tela ').replace(/[*`]/g, '').replace(/\\\|/g, '|')
  t = t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿⁱᵃᵇᵏᵐˣʸᵗᵀ]+/g, x => { const n = [...x].map(c => CIMA[c]).join(''); return n === 'T' ? ' transposta ' : elevado(n) })
  t = t.replace(/\^\(([^)]*)\)|\^([\p{L}\d]+)/gu, (_, a?: string, b?: string) => elevado(a ?? b ?? '')).replace(/[₀₁₂₃₄₅₆₇₈₉₊₋ₐₑₒₓₙₖₘₚₛₜᵢⱼᵣᵤᵥ]+/g, x => ` ${[...x].map(c => BAIXO[c]).join('')} `).replace(/(?<=\p{L})_(?=[\p{L}\d(])/gu, ' ')
  // barras: divisão entre números, letras soltas e parênteses; nas palavras (e/ou) fica como está
  t = t.replace(/(?<=^|[^\p{L}])(\d+|\p{L}|[^\s]*\))\s*\/\s*(?=\d|\(|\p{L}(?!\p{L}))/gu, '$1 sobre ').replace(/\|([^|]{1,20})\|/g, ' módulo de $1 ').replace(/(?<![\p{L}])(\p{L})'/gu, '$1 linha ')
  for (const [r, v] of SINAIS) t = t.replace(r, v)
  return t.replace(/[()[\]{}|]/g, ' ').replace(/\s+([.,;:!?])/g, '$1').replace(/\s+/g, ' ').trim()
}
/** a voz do navegador se perde em frases muito compridas; parar e voltar também fica mais fino em pedaços */
const TAMANHO = 220
export function trechosDe(md: string): string[] {
  const out: string[] = [], por = (s: string) => {
    let junto = ''
    for (const f of falado(s).match(/[^.!?;:]+(?:[.!?;:]+|$)\s*/g) ?? []) for (const x of f.length <= TAMANHO ? [f] : f.match(new RegExp(`.{1,${TAMANHO}}(?:[\\s,]|$)|\\S+`, 'g')) ?? []) { if (junto && junto.length + x.length > TAMANHO) { out.push(junto.trim()); junto = '' } junto += x }
    if (/[\p{L}\d]/u.test(junto)) out.push(junto.trim())
  }
  for (const p of pedacos(md)) {
    if (p.t === 'p') por(p.s.replace(/^#+\s*/gm, '').replace(/\n/g, '. ').replace(/([.:;,!?])\.\s/g, '$1 '))
    else if (p.t === 'codigo') out.push('Aqui tem um trecho de código, que está na tela.')
    else if (p.t === 'lista') p.itens.forEach((x, i) => { por(`${p.ordem ? `${i + 1}. ` : ''}${x.s}`); x.sub.forEach(por) })
    else if (p.linhas.length > 9) out.push('Aqui tem uma tabela grande, que está na tela.')
    else for (const l of p.linhas.slice(1)) por(l.map((c, i) => p.linhas[0][i] && i ? `${p.linhas[0][i]}: ${c}` : c).filter(Boolean).join('; '))
  }
  return out
}

// ---------- o tocador ----------
export interface Faixa { nome: string; /** a tela deste capítulo */ ir: string; trechos: string[] }
export interface Leitura { titulo: string; faixas: Faixa[]; /** capítulo e trecho de agora */ f: number; t: number; tocando: boolean; aviso?: string }
let agora: Leitura | null = null, vez = 0
const ouvintes = new Set<() => void>(), avisa = () => ouvintes.forEach(f => f())
const poe = (x: Partial<Leitura>) => { if (agora) { agora = { ...agora, ...x }; avisa() } }
export const useLeitura = () => useSyncExternalStore(f => { ouvintes.add(f); return () => { ouvintes.delete(f) } }, () => agora)
export const RITMOS = [0.8, 1, 1.25, 1.5, 1.75]
export const ritmo = () => daqui().ritmoVoz ?? 1
export const temVoz = () => nativo || 'speechSynthesis' in globalThis
/** o número corrido do trecho, somando os capítulos de antes */
const corrido = (x: Leitura) => x.faixas.slice(0, x.f).reduce((n, y) => n + y.trechos.length, 0) + x.t
const lugar = (x: Leitura, n: number) => { let f = 0; while (f < x.faixas.length - 1 && n >= x.faixas[f].trechos.length) n -= x.faixas[f++].trechos.length; return { f, t: Math.min(n, Math.max(0, x.faixas[f].trechos.length - 1)) } }
let aoCapitulo: ((f: Faixa) => void) | undefined
function chegou(n: number) { if (!agora) return; const l = lugar(agora, n), antes = agora; poe(l); if (l.f > antes.f) aoCapitulo?.(antes.faixas[antes.f]) }
function acabou() { if (!agora) return; aoCapitulo?.(agora.faixas[agora.f]); agora = null; avisa() }
const SEM_VOZ = 'Este aparelho não tem uma voz em português. No Android, instale em Configurações, Acessibilidade, Conversão de texto em voz.'

function tocar() {
  if (!agora) return
  const minha = ++vez, xs = agora.faixas.flatMap(f => f.trechos), de = corrido(agora); poe({ tocando: true, aviso: undefined })
  if (nativo) { vozNativa.falar(xs, de, ritmo(), agora.titulo, (que, n) => { if (minha !== vez) return; if (que === 'trecho') chegou(n); else if (que === 'fim') acabou(); else poe({ tocando: false, ...(que === 'semvoz' ? { aviso: SEM_VOZ } : que === 'erro' ? { aviso: 'A voz do aparelho não respondeu.' } : {}) }) }).catch(() => { if (minha === vez) poe({ tocando: false, aviso: 'Para ouvir, instale a versão nova do app.' }) }); return }
  speechSynthesis.cancel()
  const diz = (n: number) => {
    if (minha !== vez) return
    if (n >= xs.length) return acabou()
    chegou(n)
    const u = new SpeechSynthesisUtterance(xs[n]), v = speechSynthesis.getVoices().find(y => /^pt[-_]BR/i.test(y.lang)) ?? speechSynthesis.getVoices().find(y => /^pt/i.test(y.lang))
    u.lang = 'pt-BR'; if (v) u.voice = v; u.rate = ritmo(); u.onend = () => diz(n + 1)
    u.onerror = x => { if (minha === vez && x.error !== 'canceled' && x.error !== 'interrupted') poe({ tocando: false, aviso: /voice|language/.test(x.error) ? SEM_VOZ : 'A voz deste aparelho não respondeu.' }) }
    speechSynthesis.speak(u)
  }
  diz(de)
}
function calar() { vez++; if (nativo) vozNativa.calar(); else speechSynthesis.cancel() }
export function ouvir(titulo: string, faixas: Faixa[], f = 0, cap?: (f: Faixa) => void) { calar(); const xs = faixas.filter(x => x.trechos.length); if (!xs.length) return; aoCapitulo = cap; agora = { titulo, faixas: xs, f: Math.max(0, xs.indexOf(faixas[f])), t: 0, tocando: true }; tocar() }
export function pausar() { if (!agora) return; if (agora.tocando) { calar(); poe({ tocando: false }) } else tocar() }
export function fecharVoz() { calar(); agora = null; avisa() }
export function pular(n: 1 | -1) { if (!agora) return; const total = agora.faixas.reduce((s, x) => s + x.trechos.length, 0), alvo = Math.min(total - 1, Math.max(0, corrido(agora) + n)), toca = agora.tocando; calar(); poe(lugar(agora, alvo)); if (toca) tocar() }
export function mudarRitmo(r: number) { mudarDaqui({ ritmoVoz: r }); avisa(); if (agora?.tocando) { calar(); tocar() } }
