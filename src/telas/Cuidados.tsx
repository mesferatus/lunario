import { Pencil, Plus } from 'lucide-react'
import { useState } from 'react'
import { avisar, Campo, CampoNumero, Chave, Folha, Marca, Secao, Titulo } from '../pecas/Ui'
import { fazer, proximaVez } from '../lib/cuidados'
import { entre, extenso, falaHora, hoje, relativa } from '../lib/datas'
import { mudar, novoId, useEstado } from '../lib/estado'
import type { Cuidado } from '../lib/tipos'

const cada = (c: Cuidado) => !c.cada ? 'De quanto em quanto tempo?' : c.unidade === 'meses' ? `A cada ${c.cada} ${c.cada === 1 ? 'mês' : 'meses'}` : `A cada ${c.cada} ${c.cada === 1 ? 'dia' : 'dias'}`
export function Cuidados() {
  const e = useEstado(), h = hoje(), [ed, setEd] = useState<string | null>(null), c = e.cuidados.find(x => x.id === ed), muda = (f: (x: Cuidado) => void) => mudar(x => { const y = x.cuidados.find(z => z.id === ed); if (y) f(y) })
  const fiz = (x: Cuidado) => { mudar(y => { fazer(y.cuidados.find(z => z.id === x.id)!, h) }); avisar('Anotado para hoje.', () => mudar(y => { y.cuidados[y.cuidados.findIndex(w => w.id === x.id)] = x })) }
  return <><Titulo volta="hoje" sub="Cada um volta contando da última vez que você fez.">Cuidados</Titulo>
    {([['corpo', 'Comigo'], ['casa', 'Com a casa']] as const).map(([g, n]) => <Secao key={g} titulo={n}><ul className="itens">{e.cuidados.filter(x => x.grupo === g).map(x => { const p = proximaVez(x); return <li key={x.id}><Marca nome={`Fiz hoje: ${x.nome}`} feito={x.ultima === h} aoMudar={() => fiz(x)} /><span className="item-texto">{x.nome}<small>{[x.marcado && `marcado para ${relativa(x.marcado.data)}${x.marcado.hora ? `, ${falaHora(x.marcado.hora)}` : ''}`, x.ultima ? `Última: ${relativa(x.ultima)}` : 'Qual foi a última vez?', p ? (entre(h, p) <= 0 ? 'já pode de novo' : `próxima: ${relativa(p)}`) : cada(x)].filter(Boolean).join(' · ')}</small></span><button type="button" className="icone" aria-label={`Editar ${x.nome}`} onClick={() => setEd(x.id)}><Pencil size={18} /></button></li> })}</ul></Secao>)}
    <p className="nota-p">Skincare de manhã e à noite já está na rotina de Hoje.</p>
    <button type="button" className="botao-2 cheio" onClick={() => { const id = novoId(); mudar(x => { x.cuidados.push({ id, nome: '', cada: 7, unidade: 'dias', grupo: 'corpo' }) }); setEd(id) }}><Plus size={19} />Novo cuidado</button>
    {c && <Folha titulo={c.nome || 'Novo cuidado'} aoFechar={() => { if (!c.nome) mudar(x => { x.cuidados = x.cuidados.filter(y => y.id !== c.id) }); setEd(null) }}><Campo nome="Nome"><input defaultValue={c.nome} onBlur={x => muda(y => { y.nome = x.target.value.trim() })} /></Campo>
      <div className="dois"><Campo nome="Volta a cada"><CampoNumero nome="Intervalo" valor={c.cada ?? undefined} aoMudar={n => muda(y => { y.cada = n ? Math.round(n) || null : null })} /></Campo><Campo nome="Unidade"><select value={c.unidade} onChange={x => muda(y => { y.unidade = x.target.value as 'dias' })}><option value="dias">dias</option><option value="meses">meses</option></select></Campo></div>
      <Campo nome="Última vez" sub={c.ultima && extenso(c.ultima)}><input type="date" max={h} value={c.ultima ?? ''} onChange={x => mudar(y => { const z = y.cuidados.find(w => w.id === c.id)!; if (x.target.value) z.ultima = x.target.value; else delete z.ultima; if (c.id === 'c-progressiva' && x.target.value) { const p = y.pendencias.find(w => w.id === 'p-progressiva'); if (p) p.feita ??= h } })} /></Campo>
      <div className="dois"><Campo nome="Horário marcado"><input type="date" min={h} value={c.marcado?.data ?? ''} onChange={x => muda(y => { if (x.target.value) y.marcado = { ...y.marcado, data: x.target.value }; else delete y.marcado })} /></Campo><Campo nome="Hora"><input type="time" disabled={!c.marcado} value={c.marcado?.hora ?? ''} onChange={x => muda(y => { if (!y.marcado) return; if (x.target.value) y.marcado.hora = x.target.value; else delete y.marcado.hora })} /></Campo></div>
      {c.marcado && <Campo nome="Onde ou com quem"><input defaultValue={c.marcado.onde} maxLength={60} onBlur={x => muda(y => { if (!y.marcado) return; const v = x.target.value.trim(); if (v) y.marcado.onde = v; else delete y.marcado.onde })} /></Campo>}
      {(c.historico?.length ?? 0) > 0 && <details className="dobra"><summary>Histórico ({c.historico!.length})</summary><ul className="datas">{[...c.historico!].reverse().map((d, i, xs) => <li key={d}><span>{extenso(d)}{xs[i + 1] && <small>{entre(xs[i + 1], d)} dias depois da anterior</small>}</span></li>)}</ul></details>}
      <Campo nome="Lugar"><select value={c.grupo} onChange={x => muda(y => { y.grupo = x.target.value as 'casa' })}><option value="corpo">Comigo</option><option value="casa">Com a casa</option></select></Campo>
      <Chave nome="Só no fim de semana" on={!!c.fds} aoMudar={v => muda(y => { y.fds = v })} /><button type="button" className="botao cheio" onClick={() => setEd(null)}>Pronto</button>
      <button type="button" className="texto-botao" onClick={() => { const a = c; mudar(x => { x.cuidados = x.cuidados.filter(y => y.id !== a.id) }); setEd(null); avisar('Cuidado apagado.', () => mudar(x => { x.cuidados.push(a) })) }}>Apagar</button></Folha>}</>
}
