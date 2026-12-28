import { memo } from 'react'
import { desenhoLuz } from '../lib/lua'
import type { Ar as TipoAr, Cena } from '../dados/temas'

const sorte = (n: number) => () => { n = (n * 16807) % 2147483647; return (n - 1) / 2147483646 }
const f = (n: number) => n.toFixed(1)

function perfil(c: Cena, camada: 0 | 1): string {
  const r = sorte(camada ? 73 : 19), base = camada ? 205 : 176
  if (c === 'bosque') {
    let d = `M0 240V${base}`
    for (let x = -6; x < 410; x += camada ? 21 : 15) {
      const h = (camada ? 42 : 30) + r() * (camada ? 40 : 44), l = camada ? 17 : 12, m = x + l / 2, y = base + 6
      d += `L${f(x)} ${f(y)}L${f(m - l * .2)} ${f(y - h * .45)}H${f(m - l * .38)}L${f(m)} ${f(y - h)}L${f(m + l * .38)} ${f(y - h * .45)}H${f(m + l * .2)}L${f(x + l)} ${f(y)}`
    }
    return `${d}L400 ${base}V240Z`
  }
  if (c === 'montanhas') {
    let d = `M0 240V${base - 10}`, x = 0, cima = true
    while (x < 400) { x += 26 + r() * 34; d += `L${f(Math.min(400, x))} ${f(cima ? base - 34 - r() * (camada ? 24 : 62) : base - 4 + r() * 14)}`; cima = !cima }
    return `${d}V240H0Z`
  }
  if (c === 'mar') {
    let d = `M0 240V${base}`
    for (let x = 0; x < 400; x += 40) d += camada ? `q10 -16 20 0t20 0` : `q10 -9 20 0t20 0`
    return `${d}V240Z`
  }
  if (c === 'dunas') return camada ? 'M0 240V214C70 176 130 226 210 206S340 176 400 208V240Z' : 'M0 240V180C60 196 110 150 180 172S320 150 400 184V240Z'
  if (c === 'arcos') {
    if (!camada) return perfil('montanhas', 0)
    let d = 'M0 240V150H400V240Z'
    for (let x = 8; x < 400; x += 56) d += `M${x} 240V190a20 22 0 0 1 40 0V240Z`
    return d
  }
  if (c === 'torre') {
    let d = `M0 240V${base}`
    for (let x = 0; x < 400;) {
      const l = 22 + r() * 26, h = r() * (camada ? 26 : 50), y = base - h, ponta = r() > .45
      d += `V${f(y)}${ponta ? `L${f(x + l / 2)} ${f(y - 18 - r() * 22)}L${f(x + l)} ${f(y)}` : `H${f(x + l)}`}`; x += l
    }
    return `${d}V240Z`
  }
  if (c === 'cogumelos') {
    let d = `M0 240V${base + 10}Q100 ${base - 2} 200 ${base + 8}T400 ${base + 4}V240Z`
    for (let x = 10; x < 400; x += camada ? 44 + r() * 26 : 26 + r() * 18) { const h = 18 + r() * (camada ? 34 : 40), l = h * .55, y = base + 8 - h; d += `M${f(x - l * .16)} ${base + 16}V${f(y)}h${f(l * .32)}V${base + 16}ZM${f(x - l)} ${f(y + 2)}C${f(x - l)} ${f(y - l * 1.1)} ${f(x + l)} ${f(y - l * 1.1)} ${f(x + l)} ${f(y + 2)}Q${f(x)} ${f(y - 3)} ${f(x - l)} ${f(y + 2)}Z` }
    return d
  }
  if (c === 'pedras') {
    let d = camada ? 'M0 240V212Q120 192 220 206T400 198V240Z' : 'M0 240V188Q110 160 230 178T400 166V240Z'
    if (camada) for (const [x, h] of [[34, 40], [78, 48], [150, 34], [262, 50], [306, 44], [366, 36]]) { const y = 214 - h; d += `M${x - 9} 220L${x - 7} ${y + 3}Q${x} ${y - 3} ${x + 7} ${y + 2}L${x + 9} 220Z` }
    if (camada) d += 'M30 176L84 168V160L28 168ZM258 166L312 172V163L256 157Z'
    return d
  }
  if (c === 'castelo') {
    if (!camada) return perfil('montanhas', 0)
    let d = 'M0 240V212Q100 200 200 206T400 208V240Z'
    for (const [x, l, h, ponta] of [[36, 20, 62, 1], [56, 44, 34, 0], [100, 16, 78, 1], [116, 30, 40, 0], [270, 18, 54, 1], [288, 40, 32, 0], [328, 22, 70, 1]]) { const y = 212 - h; d += `M${x} 216V${y}${ponta ? `h-3L${x + l / 2} ${y - 30}L${x + l + 3} ${y}h-3` : `v-6h6v6h6v-6h6v6h6v-6h6v6H${x + l}`}V216Z` }
    return d
  }
  if (c === 'lago') return camada ? 'M0 240V216Q60 204 130 214C190 220 230 222 400 212V240ZM18 214q3-26-2-40l6 40ZM30 214q0-20 7-32l-1 32ZM366 214q3-30-3-46l8 46ZM380 214q0-22 8-34l-2 34Z' : 'M0 200V178Q50 164 110 174T230 170T330 176T400 168V200Z'
  if (c === 'nuvens') {
    let d = `M0 240V${base + 8}`
    for (let x = 0; x < 400;) { const l = 34 + r() * 34; d += `a${f(l / 2)} ${f(l * (camada ? .42 : .5))} 0 0 1 ${f(l)} 0`; x += l }
    return `${d}V240Z`
  }
  let d = `M0 240V${base + 8}Q100 ${base - 6} 200 ${base + 6}T400 ${base}V240Z`
  for (let x = 6; x < 400; x += camada ? 25 : 18) {
    const h = 14 + r() * (camada ? 40 : 34), y = base + 8 - h, k = 3 + r() * 4
    d += `M${f(x - .8)} ${base + 14}V${f(y)}h1.6V${base + 14}Z`
    for (let a = 0; a < 5; a++) { const t = a * 1.2566, cx = x + Math.cos(t) * k, cy = y + Math.sin(t) * k; d += `M${f(cx - k * .7)} ${f(cy)}a${f(k * .7)} ${f(k * .7)} 0 1 0 ${f(k * 1.4)} 0a${f(k * .7)} ${f(k * .7)} 0 1 0 ${f(-k * 1.4)} 0Z` }
  }
  return d
}
const ESTRELAS = (() => { const r = sorte(7); return Array.from({ length: 90 }, () => ({ x: r() * 400, y: r() * 150, s: .5 + r() * 1.3 })).filter(e => e.x > 245 || e.y > 128) /* o canto da data fica limpo */ })()

/** A paisagem atrás da Luma, desenhada com as cores do tema. */
export const Paisagem = memo(function Paisagem({ cena, escuro }: { cena: Cena; escuro: boolean }) {
  return <svg className="paisagem" viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    {escuro && ESTRELAS.map((e, i) => <circle key={i} cx={e.x} cy={e.y} r={e.s} fill="var(--tinta)" opacity={.25 + (i % 5) * .13} className={i % 7 ? undefined : 'pisca'} />)}
    {(cena === 'mar' || cena === 'lago') && <path d="M150 178h100M165 188h70M180 170h40" stroke="var(--acento)" strokeWidth="2" strokeLinecap="round" opacity=".5" />}
    <path d={perfil(cena, 0)} className="longe" /><path d={perfil(cena, 1)} className="perto" fillRule={cena === 'arcos' ? 'evenodd' : undefined} />
  </svg>
})

const VOO = (() => { const r = sorte(41); return Array.from({ length: 16 }, () => ({ x: r() * 100, y: r() * 86, d: 9 + r() * 9, a: -r() * 18, s: .6 + r() * .8, v: r() * 40 - 20 })) })()
const FORMA: Partial<Record<TipoAr, string>> = { estrelas: 'M10 2l1.800 6.200L18 10l-6.200 1.800L10 18l-1.800-6.200L2 10l6.200-1.800Z', petalas: 'M10 18C2 14 3 5 10 2c7 3 8 12 0 16Z', folhas: 'M3 17C2 7 8 2 18 3 18 13 12 18 3 17ZM3 17L13 8', neve: 'M10 1v18M2 5.500l16 9M18 5.500l-16 9', chuva: 'M10 0v20' }
/** O que flutua no ar do tema. Some com "reduzir movimento" e nunca recebe toque. */
export const Ar = memo(function Ar({ tipo, fundo }: { tipo: TipoAr; fundo?: boolean }) {
  if (tipo === 'nada') return null
  return <div className={`ar ar-${tipo}${fundo ? ' ar-fundo' : ''}`} aria-hidden="true">{VOO.map((p, i) => <i key={i} style={{ left: `${p.x}%`, '--y': `${p.y}%`, '--v': `${p.v}px`, '--s': p.s, animationDuration: `${p.d}s`, animationDelay: `${p.a}s` } as React.CSSProperties}>{FORMA[tipo] && <svg viewBox="0 0 20 20"><path d={FORMA[tipo]} /></svg>}</i>)}</div>
})
/** Luzes que sobem da tela quando o dia fecha inteiro. */
export function Festa() { return <div className="festa" aria-hidden="true">{VOO.concat(VOO).map((p, i) => <i key={i} style={{ left: `${(p.x + i * 3) % 100}%`, '--v': `${p.v * 2}px`, '--s': p.s, animationDelay: `${(i % 9) * .09}s` } as React.CSSProperties}><svg viewBox="0 0 20 20"><path d={i % 3 ? FORMA.estrelas : desenhoLuz(.32, 10, 10, 8)} /></svg></i>)}</div> }
