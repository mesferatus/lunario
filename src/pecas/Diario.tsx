import { hoje, mais } from '../lib/datas'
import { mudar, useEstado } from '../lib/estado'
import { vibrar } from '../lib/nativo'

/** Cinco luas, da nova à cheia. Um toque guarda; tocar de novo apaga. */
const NOMES = { sono: ['péssimo', 'ruim', 'mais ou menos', 'bom', 'ótimo'], humor: ['bem difícil', 'difícil', 'neutro', 'bom', 'ótimo'] }
const LuaNota = ({ n, on }: { n: number; on: boolean }) => <svg viewBox="0 0 24 24" width="27" height="27" aria-hidden="true"><circle cx="12" cy="12" r="9.5" className={on ? 'nota-lua on' : 'nota-lua'} /><path d={n === 5 ? 'M12 2.500a9.5 9.5 0 1 0 .01 0Z' : n === 1 ? '' : `M12 2.500A9.5 9.5 0 0 1 12 21.500A${[0, 0, 9.5, 400, 13][n]} ${[0, 0, 11, 400, 13][n]} 0 0 ${n === 4 ? 1 : 0} 12 2.500Z`} className={on ? 'nota-luz on' : 'nota-luz'} /></svg>
export function Um({ qual, titulo }: { qual: 'sono' | 'humor'; titulo: string }) {
  const e = useEstado(), h = hoje(), v = e.diario[h]?.[qual]
  return <div className="um-toque" role="group" aria-label={titulo}><span>{titulo}</span><div>{[1, 2, 3, 4, 5].map(n => <button type="button" key={n} aria-pressed={v === n} aria-label={NOMES[qual][n - 1]} title={NOMES[qual][n - 1]} onClick={() => { vibrar(); mudar(x => { const d = (x.diario[h] ??= {}); if (d[qual] === n) delete d[qual]; else d[qual] = n }) }}><LuaNota n={n} on={v === n} /></button>)}</div></div>
}
/** os últimos 14 dias lado a lado */
export function Historia() {
  const e = useEstado(), h = hoje(), dias = Array.from({ length: 14 }, (_, i) => mais(h, i - 13)), tem = dias.filter(d => e.diario[d]?.sono || e.diario[d]?.humor).length
  if (tem < 2) return <p className="nota-p">Depois de dois dias marcados, os últimos 14 aparecem aqui.</p>
  return <div className="historia">{(['sono', 'humor'] as const).map(k => { const xs = dias.map(d => e.diario[d]?.[k]), c = xs.filter((x): x is number => !!x), m = c.length ? c.reduce((a, b) => a + b, 0) / c.length : 0
    return <figure key={k}><figcaption>{k === 'sono' ? 'Sono' : 'Humor'}{c.length > 0 && <small>em média, {NOMES[k][Math.round(m) - 1]}</small>}</figcaption><div role="img" aria-label={`${k}, últimos 14 dias: ${c.length ? `em média ${NOMES[k][Math.round(m) - 1]}` : 'sem marcas'}`}>{xs.map((x, i) => <i key={i} style={{ height: `${x ? x * 20 : 4}%` }} className={x ? undefined : 'vazia'} />)}</div></figure> })}</div>
}
