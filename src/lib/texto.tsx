import { Fragment, type ReactNode } from 'react'
import { Codigo } from '../pecas/Codigo'

// ---------- fórmulas: o texto continua o mesmo; só a forma de mostrar muda ----------
const CIMA: Record<string, string> = Object.fromEntries([...'⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱᵃᵇᶜᵈᵉᶠᵍʰʲᵏˡᵐᵒᵖʳˢᵗᵘᵛʷˣʸᶻᵀ'].map((c, i) => [c, [...'0123456789+−=()niabcdefghjklmoprstuvwxyzT'][i]]))
const BAIXO: Record<string, string> = Object.fromEntries([...'₀₁₂₃₄₅₆₇₈₉₊₋ₐₑₒₓₙₖₘₚₛₜᵢⱼᵣᵤᵥ'].map((c, i) => [c, [...'0123456789+−aeoxnkmpstijruv'][i]]))
const PAR: Record<string, string> = { '(': ')', '[': ']' }

const fecha = (s: string, i: number) => {
  const a = s[i], f = PAR[a]; let n = 0
  for (let j = i; j < s.length; j++) { if (s[j] === a) n++; else if (s[j] === f && --n === 0) return j }
  return -1
}
/** palavra comum lá dentro quer dizer que não é conta */
const conta = (s: string) => s.trim() !== '' && !/\p{L}{4,}/u.test(s)
const LETRA = /[\p{L}\d]/u

export function formula(s: string, k = 'm'): ReactNode[] {
  const out: ReactNode[] = []; let txt = ''
  const solta = () => { if (txt) { out.push(txt); txt = '' } }
  const por = (n: ReactNode) => { solta(); out.push(<Fragment key={`${k}${out.length}`}>{n}</Fragment>) }
  /** lê um pedaço que pode ser numerador ou denominador: (…), […], f(…), √(…), 2a, x² */
  const pedaco = (i: number): number => {
    let j = i
    if (s[j] === '√') j++
    if (s[j] === '|') { const f = s.indexOf('|', j + 1); return f < 0 ? i : f + 1 }
    if (s[j] in PAR) { const f = fecha(s, j); if (f < 0) return i; j = f + 1 }
    else { while (j < s.length && LETRA.test(s[j]) && !(s[j] in CIMA)) j++; if (j > i && s[j] === '(' && j - i <= 2) { const f = fecha(s, j); if (f > 0) j = f + 1 } }
    while (j < s.length && (s[j] in CIMA || s[j] === "'")) j++
    return j
  }
  const semPar = (x: string) => x[0] in PAR && fecha(x, 0) === x.length - 1 ? x.slice(1, -1) : x
  for (let i = 0; i < s.length;) {
    const c = s[i], antes = s[i - 1] ?? ' '
    // fração com parênteses em cima ou embaixo
    if ((c in PAR || c === '√' || LETRA.test(c)) && !LETRA.test(antes) && !(antes in CIMA)) {
      const a = pedaco(i)
      if (a > i && s[a] === '/') {
        const b = pedaco(a + 1), num = s.slice(i, a), den = s.slice(a + 1, b)
        if (b > a + 1 && (/[([√]/.test(num) || /^[([√]/.test(den)) && conta(num) && conta(den) && s[b] !== '/' && !LETRA.test(s[b] ?? ' ')) {
          por(<span className="fracao"><span>{formula(semPar(num), 'n')}</span><span className="so-leitor">/</span><span>{formula(semPar(den), 'd')}</span></span>); i = b; continue
        }
      }
    }
    if (c === '√') {
      let j = i + 1, dentro = ''
      if (s[j] === '(') { const f = fecha(s, j); if (f > 0) { dentro = s.slice(j + 1, f); j = f + 1 } }
      else { const m = s.slice(j).match(/^(\d+|\p{L})/u); if (m) { dentro = m[0]; j += m[0].length; while (s[j] in CIMA) dentro += s[j++] } }
      if (dentro) { por(<span className="raiz-q">√<span>{formula(dentro, 'r')}</span></span>); i = j; continue }
    }
    if (c === '^' && i) {
      let j = i + 1, dentro = ''
      if (s[j] === '(') { const f = fecha(s, j); if (f > 0) { dentro = s.slice(j + 1, f); j = f + 1 } }
      else { const m = s.slice(j).match(/^(\d+|\p{L}|∞)/u); if (m) { dentro = m[0]; j += m[0].length } }
      if (dentro) { por(<sup>{formula(dentro, 's')}</sup>); i = j; continue }
    }
    if (c === '_' && LETRA.test(antes)) {
      let j = i + 1, dentro = ''
      if (s[j] === '(') { const f = fecha(s, j); if (f > 0) { dentro = s.slice(j + 1, f); j = f + 1 } }
      else { const m = s.slice(j).match(/^[\p{L}\d]{1,2}(?![\p{L}\d_])/u); if (m) { dentro = m[0]; j += m[0].length } }
      if (dentro) { por(<sub>{formula(dentro, 'b')}</sub>); i = j; continue }
    }
    if (c in CIMA) { let t = ''; while (s[i] in CIMA || s[i] === '·' && s[i + 1] in CIMA) { t += CIMA[s[i]] ?? '·'; i++ } por(<sup>{t}</sup>); continue }
    if (c in BAIXO) { let t = ''; while (s[i] in BAIXO) t += BAIXO[s[i++]]; por(<sub>{t}</sub>); continue }
    txt += c; i++
  }
  solta(); return out
}

// ---------- texto corrido ----------
const LINHA = /(`[^`]+`)|(\*\*(?:[^*]|\*(?!\*))+\*\*)|(\*[^*\s][^*]*\*)|(https?:\/\/[^\s)\]]*[^\s)\].,;:])/
export const nomeLink = (u: string) => { try { const x = new URL(u); return x.hostname.replace(/^www\./, '') + (x.pathname.length > 1 ? '/…' : '') } catch { return u } }
export function linha(s: string, k = 'l'): ReactNode[] {
  const out: ReactNode[] = []; let resto = s, n = 0
  while (resto) {
    const m = resto.match(LINHA)
    if (!m) { out.push(...formula(resto.replace(/\\\|/g, '|'), `${k}f${n}`)); break }
    if (m.index) out.push(...formula(resto.slice(0, m.index).replace(/\\\|/g, '|'), `${k}f${n}`))
    const t = m[0], key = `${k}${n++}`
    out.push(m[1] ? <code key={key}>{t.slice(1, -1).replace(/\\\|/g, '|')}</code> : m[2] ? <strong key={key}>{linha(t.slice(2, -2), key)}</strong> : m[3] ? <em key={key}>{linha(t.slice(1, -1), key)}</em>
      : <a key={key} href={t} target="_blank" rel="noopener noreferrer">{nomeLink(t)}</a>)
    resto = resto.slice(m.index! + t.length)
  }
  return out
}

// ---------- blocos ----------
export type Pedaco = { t: 'p'; s: string } | { t: 'lista'; ordem: boolean; itens: { s: string; sub: string[] }[] } | { t: 'tabela'; linhas: string[][] } | { t: 'codigo'; ling: string; s: string }
const celulas = (l: string) => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => c.trim())

export function pedacos(md: string): Pedaco[] {
  const ls = md.split('\n'), out: Pedaco[] = []
  for (let i = 0; i < ls.length;) {
    const l = ls[i]
    if (!l.trim()) { i++; continue }
    if (l.startsWith('```')) { const s: string[] = []; const ling = l.slice(3).trim(); for (i++; i < ls.length && !ls[i].startsWith('```'); i++) s.push(ls[i]); i++; out.push({ t: 'codigo', ling, s: s.join('\n') }); continue }
    if (l.startsWith('|')) { const linhas: string[][] = []; for (; i < ls.length && ls[i].startsWith('|'); i++) if (!/^\|[\s|:-]+\|?$/.test(ls[i]) || /[^\s|:-]/.test(ls[i])) linhas.push(celulas(ls[i])); out.push({ t: 'tabela', linhas }); continue }
    const item = /^(-|\d+\.) /
    if (item.test(l)) {
      const ordem = /^\d/.test(l), itens: { s: string; sub: string[] }[] = []
      for (; i < ls.length && (item.test(ls[i]) && /^\d/.test(ls[i]) === ordem || /^\s+\S/.test(ls[i])); i++) {
        if (/^\s/.test(ls[i])) itens.at(-1)!.sub.push(ls[i].trim().replace(item, '')); else itens.push({ s: ls[i].replace(item, ''), sub: [] })
      }
      out.push({ t: 'lista', ordem, itens }); continue
    }
    const s: string[] = []
    for (; i < ls.length && ls[i].trim() && !/^(```|\|)/.test(ls[i]) && !(s.length && item.test(ls[i])); i++) s.push(ls[i])
    out.push({ t: 'p', s: s.join('\n') })
  }
  return out
}
/** só símbolos e letras soltas: ganha o tamanho de fórmula */
const ehConta = (s: string) => /[=≤≥<>→]/.test(s) && !/\p{L}{4,}/u.test(s.replace(/\*\*[^*]+\*\*/g, '')) && !/`/.test(s)

export function Pedacos({ ps }: { ps: Pedaco[] }) {
  return <>{ps.map((p, i) => {
    if (p.t === 'p') return <p key={i} className={ehConta(p.s) ? 'conta' : undefined}>{p.s.split('\n').map((l, j) => <Fragment key={j}>{j > 0 && <br />}{linha(l)}</Fragment>)}</p>
    if (p.t === 'codigo') return <Codigo key={i} ling={p.ling} texto={p.s} />
    if (p.t === 'tabela') return <div key={i} className="tabela" tabIndex={0} role="region" aria-label="Tabela"><table><thead><tr>{p.linhas[0].map((c, j) => <th key={j}>{linha(c)}</th>)}</tr></thead><tbody>{p.linhas.slice(1).map((l, j) => <tr key={j}>{l.map((c, x) => <td key={x}>{linha(c)}</td>)}</tr>)}</tbody></table></div>
    const itens = p.itens.map((x, j) => <li key={j} className={ehConta(x.s) ? 'conta' : undefined}>{linha(x.s)}{x.sub.length > 0 && <ul>{x.sub.map((y, z) => <li key={z}>{linha(y)}</li>)}</ul>}</li>)
    return p.ordem ? <ol key={i}>{itens}</ol> : <ul key={i}>{itens}</ul>
  })}</>
}
export const Texto = ({ md }: { md: string }) => <Pedacos ps={pedacos(md)} />

export type Tipo = 'ideia' | 'formula' | 'exemplo' | 'truque' | 'erro'
export interface Bloco { tipo: Tipo; titulo: string; ps: Pedaco[] }
const TIPOS: [Tipo, RegExp][] = [
  ['erro', /^(erros comuns|cuidado|atenção|duas pegadinhas|falhas)/i], ['truque', /^(truque|atalho|útil|dica|como reconhecer|critérios rápidos)/i],
  ['exemplo', /^(exemplo|no mundo real|primeiro modelo)/i], ['formula', /^(fórmula|propriedades|regras|tabela|fundamentais|medidas|relações|operações|produtos notáveis|as três básicas|as duas mães|as filhas|razões|áreas|potências|raízes|definição|teorema)/i],
]
/** o texto que vinha depois dos dois pontos vira parágrafo próprio; funções e variáveis ficam como estão */
const maiuscula = (s: string) => /^([oa] |é |[a-zà-ú]{2,}[ ,])/.test(s) && !/^(a [=+·<>−-]|sen|cos|tg|ln|log|lim|det|mdc|mmc|dx|dy|xy|ab)/.test(s) ? s[0].toUpperCase() + s.slice(1) : s
/** Divide a anotação em blocos: cada parágrafo que começa em negrito abre um. */
export function blocos(md: string): Bloco[] {
  const out: Bloco[] = []
  for (const p of pedacos(md)) {
    const m = p.t === 'p' ? p.s.match(/^\*\*((?:[^*]|\*(?!\*))+)\*\*/) : null
    if (m && p.t === 'p') {
      const titulo = m[1].replace(/[.:,]$/, ''), resto = p.s.slice(m[0].length), virgula = /^[,:.]?\s*$/.test(resto) ? '' : resto.replace(/^:/, '')
      // "**Triângulo**, com altura h": a frase continua o título, então fica inteira
      const cola = virgula !== '' && !/[.:?!]$/.test(m[1]) && !resto.startsWith(':')
      out.push({ tipo: TIPOS.find(([, r]) => r.test(titulo))?.[0] ?? 'ideia', titulo: cola ? '' : titulo, ps: cola ? [p] : virgula ? [{ t: 'p', s: maiuscula(virgula.trim()) }] : [] })
    } else if (out.length) out.at(-1)!.ps.push(p)
    else out.push({ tipo: 'ideia', titulo: '', ps: [p] })
  }
  return out
}
