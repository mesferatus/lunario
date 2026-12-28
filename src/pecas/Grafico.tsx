import { useState } from 'react'
import { curta, entre } from '../lib/datas'
import { mostra } from './Ui'

export interface Ponto { data: string; v: number }
/** Linha do tempo com um só eixo. "fundo" são as medidas cruas, atrás da tendência. */
export function Linha({ pontos, fundo, unidade, nome }: { pontos: Ponto[]; fundo?: Ponto[]; unidade: string; nome: string }) {
  const [sel, setS] = useState<number | null>(null)
  if (pontos.length < 2) return <p className="nota-p">O gráfico aparece a partir do segundo registro.</p>
  const L = 320, A = 150, m = { e: 38, d: 10, c: 12, b: 22 }, todos = [...pontos, ...(fundo ?? [])].map(p => p.v), cru = [Math.min(...todos), Math.max(...todos)], folga = Math.max((cru[1] - cru[0]) * .15, .5), [lo, hi] = [cru[0] - folga, cru[1] + folga], dias = Math.max(1, entre(pontos[0].data, pontos.at(-1)!.data))
  const x = (d: string) => m.e + entre(pontos[0].data, d) / dias * (L - m.e - m.d), y = (v: number) => m.c + (hi - v) / (hi - lo) * (A - m.c - m.b), p = pontos[sel ?? pontos.length - 1]
  return <figure className="grafico"><figcaption aria-live="polite"><b>{mostra(p.v)} {unidade}</b> {curta(p.data)}</figcaption>
    <svg viewBox={`0 0 ${L} ${A}`} role="img" aria-label={`${nome}: de ${mostra(pontos[0].v)} a ${mostra(pontos.at(-1)!.v)} ${unidade}`} onPointerMove={z => { const r = z.currentTarget.getBoundingClientRect(), px = (z.clientX - r.left) / r.width * L; setS(pontos.reduce((a, q, i) => Math.abs(x(q.data) - px) < Math.abs(x(pontos[a].data) - px) ? i : a, 0)) }} onPointerLeave={() => setS(null)}>
      {[cru[1], cru[0]].map((v, i) => <g key={i}><line x1={m.e} x2={L - m.d} y1={y(v)} y2={y(v)} className="grade" /><text x={m.e - 5} y={y(v) + 4} textAnchor="end">{mostra(v)}</text></g>)}
      <text x={m.e} y={A - 5}>{curta(pontos[0].data)}</text><text x={L - m.d} y={A - 5} textAnchor="end">{curta(pontos.at(-1)!.data)}</text>
      {fundo?.map((q, i) => <circle key={i} cx={x(q.data)} cy={y(q.v)} r="2.5" className="cru" />)}
      <path d={pontos.map((q, i) => `${i ? 'L' : 'M'}${x(q.data).toFixed(1)} ${y(q.v).toFixed(1)}`).join('')} className="risco" /><circle cx={x(p.data)} cy={y(p.v)} r="4.5" className="ponto" />
    </svg></figure>
}
/** horas por semana, divididas por matéria; o número escrito dispensa adivinhar a cor */
export function Semanas({ itens, partes, nome }: { itens: { data: string; v: number[] }[]; partes: string[]; nome: string }) {
  const max = Math.max(...itens.map(i => i.v.reduce((a, b) => a + b, 0)), 1), h = (min: number) => `${(min / 60).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}h`
  return <><ul className="barras semanas" aria-label={nome}>{itens.map(i => { const t = i.v.reduce((a, b) => a + b, 0); return <li key={i.data} title={partes.map((p, k) => `${p}: ${h(i.v[k])}`).join(', ')}><span>{curta(i.data)}</span><div style={{ width: `${t / max * 100}%` }}>{i.v.map((x, k) => x > 0 && <i key={k} className={`p${k}`} style={{ flexGrow: x }} />)}</div><b>{h(t)}</b></li> })}</ul>
    <ul className="legenda">{partes.map((p, k) => <li key={p}><i className={`p${k}`} />{p}: {h(itens.at(-1)!.v[k])} nesta semana</li>)}</ul></>
}
export function Barras({ itens, nome }: { itens: [string, number][]; nome: string }) {
  const max = Math.max(...itens.map(i => i[1]), 1)
  return <ul className="barras" aria-label={nome}>{itens.map(([n, v]) => <li key={n}><span>{n}</span><i style={{ width: `${v / max * 100}%` }} /><b>{v}</b></li>)}</ul>
}
