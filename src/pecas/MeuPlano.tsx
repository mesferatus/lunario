import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { mudar, novoId, useEstado } from '../lib/estado'
import { sinalLivre, SINAIS, sugestaoPara } from '../lib/plano'
import { fichasDe } from '../lib/treino'
import { EditarFicha } from './EditarFicha'
import { avisar, Folha } from './Ui'

const DIAS = [1, 2, 3, 4, 5, 6]
/** Monta o plano da pessoa: quantos dias, quais fichas e o que vai em cada uma. */
export function MeuPlano({ usar, aoFechar }: { usar: (vezes: number) => void; aoFechar: () => void }) {
  const e = useEstado(), ps = e.planoMeu, [dias, setD] = useState(e.escala.minha ? e.escala.vezes : ps.length || 3), [ed, setEd] = useState<string | null>(null), fs = fichasDe({ ...e, escala: { ...e.escala, minha: true } })
  if (ed) return <EditarFicha letra={ed} aoFechar={() => setEd(null)} />
  const Dias = <div className="grupo"><span>Treinos por semana</span><div className="chips" role="group" aria-label="Treinos por semana">{DIAS.map(n => <button type="button" key={n} aria-pressed={dias === n} onClick={() => setD(n)}>{n}</button>)}</div></div>
  const sugerir = () => mudar(x => { x.planoMeu = sugestaoPara(dias).map((f, i) => { x.minhasFichas[SINAIS[i]] = f.ex.map(y => ({ ...y, id: `meu-${novoId()}`, alternativa: { ...y.alternativa } })); return { id: SINAIS[i], nome: f.nome } }) })
  const nova = () => { const id = sinalLivre(ps.map(p => p.id)); if (id) mudar(x => { x.minhasFichas[id] = []; x.planoMeu.push({ id, nome: `Treino ${x.planoMeu.length + 1}` }) }) }
  if (!ps.length) return <Folha titulo="Meu plano" aoFechar={aoFechar}><p>Escolha quantos dias quer treinar. Depois dá para mudar cada ficha.</p>{Dias}<button type="button" className="botao cheio" onClick={sugerir}>Partir de uma sugestão</button><button type="button" className="botao-2 cheio" onClick={() => mudar(x => { x.planoMeu = SINAIS.slice(0, dias).map((id, i) => { x.minhasFichas[id] = []; return { id, nome: `Treino ${i + 1}` } }) })}>Começar em branco</button></Folha>
  const vazias = fs.filter(f => !f.ex.length).length, move = (i: number, d: number) => mudar(x => { const y = x.planoMeu; [y[i], y[i + d]] = [y[i + d], y[i]] })
  const tirar = (i: number) => { const p = ps[i], ex = e.minhasFichas[p.id]; mudar(x => { x.planoMeu.splice(i, 1); delete x.minhasFichas[p.id] }); avisar(`${p.nome} saiu do plano.`, () => mudar(x => { x.planoMeu.splice(i, 0, p); x.minhasFichas[p.id] = ex })) }
  return <Folha titulo="Meu plano" aoFechar={aoFechar}>{Dias}<div className="grupo"><span>Fichas, na ordem em que se repetem</span><ol className="plano-fichas">{ps.map((p, i) => { const n = fs[i].ex.length; return <li key={p.id} className="cartaz"><div><b aria-hidden="true">{p.id}</b><input key={p.nome} aria-label={`Nome da ficha ${i + 1}`} defaultValue={p.nome} maxLength={40} onBlur={x => { const v = x.target.value.trim(); if (v) mudar(y => { y.planoMeu[i].nome = v }); else x.target.value = p.nome }} /></div>
      <small>{n ? `${n} ${n === 1 ? 'exercício' : 'exercícios'}: ${fs[i].ex.slice(0, 3).map(x => x.nome).join(', ')}${n > 3 ? '…' : ''}` : 'Ainda sem exercícios'}</small>
      <span className="plano-botoes"><button type="button" className="botao-2" aria-label={`Exercícios de ${p.nome}`} onClick={() => setEd(p.id)}>{n ? <Pencil size={17} /> : <Plus size={17} />}Exercícios</button><button type="button" className="icone" aria-label={`Subir ${p.nome}`} disabled={!i} onClick={() => move(i, -1)}><ArrowUp size={18} /></button><button type="button" className="icone" aria-label={`Descer ${p.nome}`} disabled={i === ps.length - 1} onClick={() => move(i, 1)}><ArrowDown size={18} /></button><button type="button" className="icone" aria-label={`Tirar ${p.nome}`} disabled={ps.length === 1} onClick={() => tirar(i)}><Trash2 size={17} /></button></span></li> })}</ol></div>
    {ps.length < SINAIS.length && <button type="button" className="botao-2 cheio" onClick={nova}><Plus size={18} />Mais uma ficha</button>}
    {vazias > 0 && <p className="nota-p">{vazias === 1 ? 'Falta pôr exercícios em uma ficha.' : `Falta pôr exercícios em ${vazias} fichas.`}</p>}
    <button type="button" className="botao cheio" disabled={vazias > 0} onClick={() => usar(dias)}>{e.escala.minha && e.escala.vezes === dias ? 'Pronto' : `Usar este plano, ${dias}× por semana`}</button></Folha>
}
