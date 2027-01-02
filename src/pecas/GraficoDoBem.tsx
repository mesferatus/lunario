import { useState } from 'react'
import { achados, serie, type DiaDoGrafico } from '../lib/bem'
import { curta, DIAS_CURTOS, diaSemana, extenso, hoje } from '../lib/datas'
import { useEstado } from '../lib/estado'
import { Entenda, Abas, mostra, Secao } from './Ui'

export function BarrasDoBem({ itens, meta, nome, fala }: { itens: { data: string; v: number }[]; meta?: number; nome: string; fala: (v: number) => string }) {
  const max = Math.max(meta ?? 0, ...itens.map(i => i.v), 1)
  return <ol className="colunas" aria-label={nome}>{itens.map(i => <li key={i.data} title={`${curta(i.data)}: ${fala(i.v)}`}><span className="so-leitor">{extenso(i.data)}: {fala(i.v)}</span><i aria-hidden="true"><b style={{ height: `${i.v / max * 100}%` }} className={meta && i.v >= meta ? 'cheia' : undefined} /></i><small aria-hidden="true">{DIAS_CURTOS[diaSemana(i.data)]}</small></li>)}</ol>
}

const NOTAS = ['', 'péssimo', 'ruim', 'mais ou menos', 'bom', 'ótimo'], L = 340, E = 64, D = 8
/** Sono, humor e movimento em faixas separadas, com a mesma régua de dias. A faixa do ciclo atravessa todas. */
export function GraficoDoBem() {
  const e = useEstado(), h = hoje(), [n, setN] = useState('30'), xs = serie(e, h, +n), [sel, setS] = useState<number | null>(null), larg = (L - E - D) / xs.length, x = (i: number) => E + i * larg, tem = xs.filter(d => d.sono || d.humor).length, as = achados(serie(e, h, 90)), i = sel ?? xs.length - 1, d = xs[i]
  const temCiclo = xs.some(y => y.ciclo), faixas: [string, 'sono' | 'humor', number][] = [['Sono', 'sono', 12], ['Humor', 'humor', 72]]
  const diz = (y: DiaDoGrafico) => [y.sono && `sono ${NOTAS[y.sono]}`, y.humor && `humor ${NOTAS[y.humor]}`, y.treino && 'treino', y.cardio > 0 && `${y.cardio} min de cardio`, y.ciclo && 'menstruação'].filter(Boolean).join(', ') || 'nada anotado'
  const move = (z: React.PointerEvent<SVGSVGElement>) => { const r = z.currentTarget.getBoundingClientRect(); setS(Math.max(0, Math.min(xs.length - 1, Math.floor(((z.clientX - r.left) / r.width * L - E) / larg)))) }
  return <><Secao titulo="Seus dias lado a lado"><Abas nome="Período" atual={n} aoMudar={k => { setN(k); setS(null) }} itens={[['30', '30 dias'], ['60', '60 dias'], ['90', '90 dias']]} />
    {tem < 2 ? <p className="nota-p">O gráfico aparece depois de dois dias com sono ou humor marcados. É só tocar nas luas em Início ou em Cuidados.</p> : <figure className="grafico bem-g"><figcaption aria-live="polite"><b>{extenso(d.data)}</b> {diz(d)}</figcaption>
      <svg viewBox={`0 0 ${L} 192`} role="img" aria-label={`Sono, humor e movimento nos últimos ${n} dias. ${tem} dias com anotação.`} onPointerDown={move} onPointerMove={move} onPointerLeave={() => setS(null)}>
        {temCiclo && xs.map((y, k) => y.ciclo && <rect key={k} x={x(k)} y="6" width={larg + .3} height="164" className="g-ciclo" />)}
        {faixas.map(([nome, k, y0]) => <g key={k}><text x="0" y={y0 + 27}>{nome}</text><line x1={E} x2={L - D} y1={y0 + 46} y2={y0 + 46} className="grade" />{xs.map((y, j) => { const v = y[k]; return v ? <rect key={j} x={x(j) + larg * .14} width={larg * .72} y={y0 + 46 - v * 9} height={v * 9} rx={Math.min(2, larg * .2)} className={`g-${k}`} /> : null })}</g>)}
        <text x="0" y="153">Movimento</text>{xs.map((y, j) => (y.treino || y.cardio > 0) && <circle key={j} cx={x(j) + larg / 2} cy="149" r={Math.min(4, larg * .42)} className={y.treino ? 'g-treino' : 'g-cardio'} />)}
        <line x1={x(i) + larg / 2} x2={x(i) + larg / 2} y1="6" y2="170" className="g-aqui" /><text x={E} y="187">{curta(xs[0].data)}</text><text x={L - D} y="187" textAnchor="end">{curta(h)}</text></svg>
      <ul className="legenda"><li><i className="l-treino" />Treino</li><li><i className="l-cardio" />Só cardio</li>{temCiclo && <li><i className="l-ciclo" />Menstruação</li>}</ul></figure>}</Secao>
    <Secao titulo="O que os seus dias contam">{as.length ? <><ul className="achados-bem">{as.map(a => <li key={a.texto}><p>{a.texto}</p><small>{a.rotulos[0]}: {mostra(a.a)} de 5, em {a.n[0]} dias · {a.rotulos[1]}: {mostra(a.b)}, em {a.n[1]} dias</small></li>)}</ul><Entenda titulo="Como ler isto">É uma comparação dos últimos 90 dias que você anotou. Mostra o que andou junto, não o que causou o quê.</Entenda></> : <p className="nota-p">Com uns dias a mais anotados, aqui aparecem comparações como o seu humor nos dias com e sem treino.</p>}</Secao></>
}
