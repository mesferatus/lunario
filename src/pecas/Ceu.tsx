import { memo } from 'react'
import type { Cena } from '../dados/temas'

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
    {cena === 'mar' && <path d="M150 178h100M165 188h70M180 170h40" stroke="var(--acento)" strokeWidth="2" strokeLinecap="round" opacity=".5" />}
    <path d={perfil(cena, 0)} className="longe" fillRule="evenodd" /><path d={perfil(cena, 1)} className="perto" fillRule="evenodd" />
  </svg>
})
