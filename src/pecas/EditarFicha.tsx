import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { OPCOES, trocarDeVez, type Opcao } from '../dados/opcoes'
import { FICHAS, PREPARO, type Exercicio } from '../dados/treino'
import { mudar, novoId, useEstado } from '../lib/estado'
import { todasFichas } from '../lib/treino'
import { Boneco } from './Boneco'
import { EscolherExercicio } from './TrocarExercicio'
import { avisar, Campo, CampoNumero, Folha } from './Ui'

/** nome de cada movimento que já tem boneco */
const DESENHOS = [...new Map([...FICHAS.flatMap(f => f.ex.flatMap(x => [[x.desenho, x.nome], [x.alternativa.desenho, x.alternativa.nome]])), ...PREPARO.map(p => [p.desenho, p.nome]), ...[...OPCOES].reverse().map(o => [o.desenho, o.nome])].reverse() as [string, string][])].sort((a, b) => a[1].localeCompare(b[1]))
const vazio = (): Exercicio => ({ id: `meu-${novoId()}`, nome: '', desenho: 'pelvica', series: 3, min: 10, max: 12, descanso: 90, dica: '', alternativa: { nome: 'Outro parecido', desenho: 'pelvica' } })
const daLista = (o: Opcao): Exercicio => ({ ...trocarDeVez(vazio(), o.nome), alternativa: { nome: 'Outro parecido', desenho: o.desenho } })

function Um({ x: ini, novo, aoGuardar, aoFechar }: { x: Exercicio; novo: boolean; aoGuardar: (x: Exercicio) => void; aoFechar: () => void }) {
  const [x, setX] = useState(ini), por = (p: Partial<Exercicio>) => setX(y => ({ ...y, ...p }))
  const ok = () => {
    if (!x.nome.trim()) return avisar('Dê um nome ao exercício.')
    if (x.min > x.max) return avisar('O mínimo não pode passar do máximo.')
    aoGuardar({ ...x, nome: x.nome.trim(), alternativa: { ...x.alternativa, nome: x.alternativa.nome.trim() || 'Outro parecido' } })
  }
  const lim = (k: 'series' | 'min' | 'max' | 'descanso', a: number, b: number) => (n?: number) => por({ [k]: Math.min(b, Math.max(a, Math.round(n ?? a))) })
  return <Folha titulo={novo ? 'Novo exercício' : 'Mudar exercício'} aoFechar={aoFechar}>
    <Campo nome="Nome"><input value={x.nome} maxLength={60} placeholder="Agachamento sumô" onChange={y => por({ nome: y.target.value })} /></Campo>
    <Campo nome="O boneco mostra"><select value={x.desenho} onChange={y => por({ desenho: y.target.value })}>{DESENHOS.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></Campo><Boneco key={x.desenho} qual={x.desenho} nome={x.nome || 'exercício'} />
    <div className="dois"><Campo nome="Séries"><CampoNumero nome="Séries" valor={x.series} aoMudar={lim('series', 1, 10)} /></Campo><Campo nome="Descanso"><CampoNumero nome="Descanso em segundos" sufixo="s" valor={x.descanso} aoMudar={lim('descanso', 0, 600)} /></Campo>
      <Campo nome="De"><CampoNumero nome="Mínimo" sufixo={x.unidade ?? 'reps'} valor={x.min} aoMudar={lim('min', 1, 600)} /></Campo><Campo nome="Até"><CampoNumero nome="Máximo" sufixo={x.unidade ?? 'reps'} valor={x.max} aoMudar={lim('max', 1, 600)} /></Campo></div>
    <Campo nome="Conta por"><select value={x.unidade ?? 'r'} onChange={y => setX(z => { const n = { ...z }; if (y.target.value === 's') n.unidade = 's'; else delete n.unidade; return n })}><option value="r">Repetições</option><option value="s">Segundos</option></select></Campo>
    <Campo nome="Se estiver ocupado"><input value={x.alternativa.nome} maxLength={60} onChange={y => por({ alternativa: { ...x.alternativa, nome: y.target.value } })} /></Campo>
    <Campo nome="Lembrete para mim"><input value={x.dica} maxLength={160} onChange={y => por({ dica: y.target.value })} /></Campo>
    <button type="button" className="botao cheio" onClick={ok}>Guardar</button></Folha>
}
export function EditarFicha({ letra, aoFechar }: { letra: string; aoFechar: () => void }) {
  const e = useEstado(), xs = todasFichas(e).find(f => f.letra === letra)!.ex, doPlano = e.planoMeu.some(p => p.id === letra), [ed, setEd] = useState<Exercicio | null>(null), minha = !!e.minhasFichas[letra], [lista, setLista] = useState(false)
  const por = (ys: Exercicio[]) => mudar(x => { x.minhasFichas[letra] = ys })
  const move = (i: number, d: number) => { const ys = [...xs]; [ys[i], ys[i + d]] = [ys[i + d], ys[i]]; por(ys) }
  if (ed) return <Um x={ed} novo={!xs.some(x => x.id === ed.id)} aoFechar={() => setEd(null)} aoGuardar={x => { por(xs.some(y => y.id === x.id) ? xs.map(y => y.id === x.id ? x : y) : [...xs, x]); setEd(null) }} />
  if (lista) return <EscolherExercicio tem={xs.map(x => x.nome)} aoFechar={() => setLista(false)} doZero={() => { setLista(false); setEd(vazio()) }} aoEscolher={o => { setLista(false); setEd(daLista(o)) }} />
  return <Folha titulo={`Ficha ${letra}`} aoFechar={aoFechar}>{!xs.length && <p className="nota-p">Escolha o primeiro exercício. Os mais pesados costumam vir antes.</p>}<ol className="ficha-ed">{xs.map((x, i) => <li key={x.id}><span className="item-texto">{x.nome}<small>{x.series} × {x.min === x.max ? x.min : `${x.min} a ${x.max}`}{x.unidade ?? ''}</small></span>
    <button type="button" className="icone" aria-label={`Subir ${x.nome}`} disabled={!i} onClick={() => move(i, -1)}><ArrowUp size={18} /></button><button type="button" className="icone" aria-label={`Descer ${x.nome}`} disabled={i === xs.length - 1} onClick={() => move(i, 1)}><ArrowDown size={18} /></button>
    <button type="button" className="icone" aria-label={`Mudar ${x.nome}`} onClick={() => setEd(x)}><Pencil size={17} /></button><button type="button" className="icone" aria-label={`Tirar ${x.nome}`} disabled={xs.length === 1} onClick={() => { const antes = xs; por(xs.filter(y => y.id !== x.id)); avisar(`${x.nome} saiu da ficha. As cargas antigas continuam guardadas.`, () => por(antes)) }}><Trash2 size={17} /></button></li>)}</ol>
    <button type="button" className="botao-2 cheio" onClick={() => setLista(true)}><Plus size={18} />Novo exercício</button>
    {minha && !doPlano && <button type="button" className="texto-botao" onClick={() => { const antes = xs; mudar(x => { delete x.minhasFichas[letra] }); avisar('Ficha original de volta.', () => por(antes)) }}>Voltar à ficha original</button>}
    <button type="button" className="botao cheio" onClick={aoFechar}>Pronto</button></Folha>
}
