import { BedDouble, Brush, Check, Eye, Feather, FileText, Hand, Heart, House, Leaf, Pencil, Plus, Scissors, Shirt, Smile, SprayCan, Trash2, type LucideIcon } from 'lucide-react'
import { useRef, useState } from 'react'
import { GraficoDoBem } from '../pecas/GraficoDoBem'
import { Bem } from './Bem'
import { Um } from '../pecas/Diario'
import { Abas, avisar, Campo, CampoNumero, Chave, Folha, PeEditar, Secao, segurar, Titulo } from '../pecas/Ui'
import { vibrar } from '../lib/nativo'
import { tocar } from '../lib/som'
import { fazer, naoFiz, proximaVez } from '../lib/cuidados'
import { curta, entre, extenso, falaHora, hoje, relativa } from '../lib/datas'
import { mudar, novoId, useEstado } from '../lib/estado'
import { ir, trocar } from '../lib/rota'
import type { Cuidado } from '../lib/tipos'

const VEZES: [string, string][] = [['', 'escolher'], ['1 dias', 'todo dia'], ['7 dias', 'a cada 7 dias'], ['14 dias', 'a cada 14 dias'], ['21 dias', 'a cada 21 dias'], ['1 meses', 'a cada mês'], ['2 meses', 'a cada 2 meses'], ['3 meses', 'a cada 3 meses'], ['6 meses', 'a cada 6 meses']]
const DESENHOS: [RegExp, LucideIcon][] = [[/cama|len[cç]ol/i, BedDouble], [/roupa|lavar/i, Shirt], [/pinc/i, Brush], [/limp|faxina|varr|pano/i, SprayCan], [/c[ií]lio|sobrancelha|olho/i, Eye], [/unha|m[aã]o/i, Hand], [/progressiva|cabelo|corte|escova/i, Scissors], [/depila|cera/i, Feather], [/planta|regar/i, Leaf], [/dente/i, Smile]]
const icone = (c: Cuidado) => { const I = DESENHOS.find(d => d[0].test(c.nome))?.[1] ?? (c.grupo === 'casa' ? House : Heart); return <I size={19} /> }
const cada = (c: Cuidado) => !c.cada ? 'De quanto em quanto tempo?' : c.unidade === 'meses' ? `A cada ${c.cada} ${c.cada === 1 ? 'mês' : 'meses'}` : `A cada ${c.cada} ${c.cada === 1 ? 'dia' : 'dias'}`
export function Cuidados({ aba }: { aba?: string }) {
  const g = aba === 'casa' ? 'casa' : 'corpo', parte = aba === 'bem' || aba === 'graficos' ? aba : g, n = g === 'casa' ? 'Com a casa' : 'Comigo'
  const e = useEstado(), h = hoje(), [ed, setEd] = useState<string | null>(null), c = e.cuidados.find(x => x.id === ed), muda = (f: (x: Cuidado) => void) => mudar(x => { const y = x.cuidados.find(z => z.id === ed); if (y) f(y) })
  const fiz = (x: Cuidado) => { const ja = x.ultima === h; mudar(y => { (ja ? naoFiz : fazer)(y.cuidados.find(z => z.id === x.id)!, h) }); vibrar(); tocar(ja ? 'desfeito' : 'feito'); avisar(ja ? 'Tirei o de hoje.' : 'Anotado para hoje.', () => mudar(y => { y.cuidados[y.cuidados.findIndex(w => w.id === x.id)] = x })) }
  const antes = useRef(c), [novo, setN] = useState<Record<string, string>>({}); if (antes.current?.id !== ed) antes.current = c
  const criar = (grupo: 'corpo' | 'casa') => { const nome = novo[grupo]?.trim(); if (!nome) return; const id = novoId(); mudar(x => { x.cuidados.push({ id, nome, cada: 7, unidade: 'dias', grupo }) }); setN({ ...novo, [grupo]: '' }); setEd(id) }
  const apagar = (a: Cuidado) => { mudar(x => { x.cuidados = x.cuidados.filter(y => y.id !== a.id) }); setEd(null); avisar(`“${a.nome}” apagado.`, () => mudar(x => { x.cuidados.push(a) })) }
  const vence = (x: Cuidado) => { const p = proximaVez(x); return !!p && entre(h, p) <= 0 }
  return <><Titulo sub="Cada um volta contando da última vez que você fez">Cuidados</Titulo>
    <Abas nome="Partes dos cuidados" atual={parte} aoMudar={k => trocar(k === 'corpo' ? 'cuidados' : `cuidados/${k}`)} itens={[['corpo', 'Comigo'], ['bem', 'Água e remédios'], ['casa', 'Com a casa'], ['graficos', 'Gráficos']]} />
    {parte === 'bem' && <Bem />}{parte === 'graficos' && <><GraficoDoBem /><button type="button" className="botao-2 cheio" onClick={() => ir('relatorio')}><FileText size={18} />Relatório do mês</button></>}
    {parte === 'corpo' && <Secao titulo="Como você está hoje?"><Um qual="sono" titulo="Como dormi" /><Um qual="humor" titulo="Como estou" /></Secao>}
    {parte === g && (() => { const xs = e.cuidados.filter(x => x.grupo === g), para = xs.filter(vence).length, hj = xs.filter(x => x.ultima === h).length
      return <Secao key={g} titulo={g === 'casa' ? n : 'De tempos em tempos'} acao={<small>{[para && `${para} para hoje`, hj && `${hj} ${hj === 1 ? 'feito' : 'feitos'}`].filter(Boolean).join(' · ')}</small>}><ul className="habitos">{xs.map(x => { const p = proximaVez(x), on = x.ultima === h, passou = p ? entre(p, h) : -1, usado = x.ultima && p ? Math.min(1, entre(x.ultima, h) / Math.max(1, entre(x.ultima, p))) : 0
        return <li key={x.id} className={on ? 'on' : undefined} {...segurar(x.nome, () => [{ nome: on ? 'Desmarcar' : 'Fiz hoje', icone: <Check size={17} />, faz: () => fiz(x) }, { nome: 'Abrir', icone: <Pencil size={17} />, faz: () => setEd(x.id) }, { nome: 'Apagar', icone: <Trash2 size={17} />, perigo: true, faz: () => apagar(x) }])}>
          <button type="button" role="checkbox" aria-checked={on} aria-label={`Fiz hoje: ${x.nome}`} className="quadradinho" onClick={() => fiz(x)}>{on ? <Check size={20} strokeWidth={2.6} /> : icone(x)}</button>
          <button type="button" className="item-texto" onClick={() => setEd(x.id)}>{x.nome}<small className={passou >= 0 && !on ? 'agora' : undefined}>{x.marcado ? `marcado para ${relativa(x.marcado.data)}${x.marcado.hora ? `, ${falaHora(x.marcado.hora)}` : ''}` : !x.ultima ? 'toque para dizer a última vez' : on ? 'feito hoje' : `${p ? passou > 0 ? `passou ${passou} ${passou === 1 ? 'dia' : 'dias'}` : passou === 0 ? 'é hoje' : `volta ${relativa(p)}` : 'sem intervalo'} · última ${curta(x.ultima)}`}{x.cada && <span className="so-cel">{cada(x).toLowerCase()}</span>}</small>{usado > 0 && <span className="barra" aria-hidden="true"><span style={{ width: `${usado * 100}%` }} /></span>}</button>
          <select aria-label={`De quanto em quanto tempo: ${x.nome}`} value={x.cada ? `${x.cada} ${x.unidade}` : ''} onChange={y => { const [q, u] = y.target.value.split(' '); mudar(z => { const w = z.cuidados.find(k => k.id === x.id)!; w.cada = q ? +q : null; if (u) w.unidade = u as 'dias' }) }}>{[...(x.cada && !VEZES.some(v => v[0] === `${x.cada} ${x.unidade}`) ? [[`${x.cada} ${x.unidade}`, cada(x).toLowerCase()]] : []), ...VEZES].map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></li> })}</ul>
        <form className="rapida" onSubmit={x => { x.preventDefault(); criar(g) }}><input value={novo[g] ?? ''} onChange={x => setN({ ...novo, [g]: x.target.value })} aria-label={`Novo cuidado, ${n.toLowerCase()}`} placeholder="Novo cuidado…" enterKeyHint="done" /><button className="botao-2" aria-label="Adicionar"><Plus size={20} /></button></form></Secao> })()}
    {c && <Folha titulo="Editar cuidado" lado aoFechar={() => setEd(null)} rodape={<PeEditar apagar={() => apagar(c)} cancelar={() => { const a = antes.current; if (a) mudar(x => { x.cuidados[x.cuidados.findIndex(y => y.id === a.id)] = a }); setEd(null) }} salvar={() => setEd(null)} />}><Campo nome="Nome"><input defaultValue={c.nome} onBlur={x => muda(y => { y.nome = x.target.value.trim() || y.nome })} /></Campo>
      <div className="dois"><Campo nome="Volta a cada"><CampoNumero nome="Intervalo" valor={c.cada ?? undefined} aoMudar={n => muda(y => { y.cada = n ? Math.round(n) || null : null })} /></Campo><Campo nome="Unidade"><select value={c.unidade} onChange={x => muda(y => { y.unidade = x.target.value as 'dias' })}><option value="dias">dias</option><option value="meses">meses</option></select></Campo></div>
      <Campo nome="Última vez" sub={c.ultima && extenso(c.ultima)}><input type="date" max={h} value={c.ultima ?? ''} onChange={x => mudar(y => { const z = y.cuidados.find(w => w.id === c.id)!; if (x.target.value) z.ultima = x.target.value; else delete z.ultima; if (c.id === 'c-progressiva' && x.target.value) { const p = y.pendencias.find(w => w.id === 'p-progressiva'); if (p) p.feita ??= h } })} /></Campo>
      <div className="dois"><Campo nome="Horário marcado"><input type="date" min={h} value={c.marcado?.data ?? ''} onChange={x => muda(y => { if (x.target.value) y.marcado = { ...y.marcado, data: x.target.value }; else delete y.marcado })} /></Campo><Campo nome="Hora"><input type="time" disabled={!c.marcado} value={c.marcado?.hora ?? ''} onChange={x => muda(y => { if (!y.marcado) return; if (x.target.value) y.marcado.hora = x.target.value; else delete y.marcado.hora })} /></Campo></div>
      {c.marcado && <Campo nome="Onde ou com quem"><input defaultValue={c.marcado.onde} maxLength={60} onBlur={x => muda(y => { if (!y.marcado) return; const v = x.target.value.trim(); if (v) y.marcado.onde = v; else delete y.marcado.onde })} /></Campo>}
      {(c.historico?.length ?? 0) > 0 && <details className="dobra"><summary>Histórico ({c.historico!.length})</summary><ul className="datas">{[...c.historico!].reverse().map((d, i, xs) => <li key={d}><span>{extenso(d)}{xs[i + 1] && <small>{entre(xs[i + 1], d)} dias depois da anterior</small>}</span></li>)}</ul></details>}
      <Campo nome="Lugar"><select value={c.grupo} onChange={x => muda(y => { y.grupo = x.target.value as 'casa' })}><option value="corpo">Comigo</option><option value="casa">Com a casa</option></select></Campo>
      <Chave nome="Só no fim de semana" on={!!c.fds} aoMudar={v => muda(y => { y.fds = v })} /></Folha>}</>
}
