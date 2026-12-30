import { Play } from 'lucide-react'
import { useState } from 'react'
import { tipoDe } from '../lib/cardio'
import { hoje } from '../lib/datas'
import { mudar, novoId, useEstado } from '../lib/estado'
import { contaSessao, OBJETIVOS, ondeEsta, sessaoDe, type Objetivo, type SessaoCardio } from '../lib/plano'
import type { PlanoCardio as Plano } from '../lib/tipos'
import { avisar, Barra, Folha, Secao } from './Ui'

function Escolher({ aoFechar }: { aoFechar: () => void }) {
  const [obj, setO] = useState<Objetivo>('folego'), [semanas, setS] = useState(6), [vezes, setV] = useState(3), o = OBJETIVOS.find(x => x.id === obj)!, [t, setT] = useState<string>(o.tipos[0]), tipo = (o.tipos as readonly string[]).includes(t) ? t : o.tipos[0], p = { obj, semanas, vezes }
  const Chips = <T extends string | number>({ nome, itens, atual, por }: { nome: string; itens: readonly [T, string][]; atual: T; por: (x: T) => void }) => <div className="grupo"><span>{nome}</span><div className="chips" role="group" aria-label={nome}>{itens.map(([k, n]) => <button type="button" key={k} aria-pressed={k === atual} onClick={() => por(k)}>{n}</button>)}</div></div>
  return <Folha titulo="Plano de cardio" aoFechar={aoFechar}>{Chips<Objetivo>({ nome: 'Objetivo', itens: OBJETIVOS.map(x => [x.id, x.nome] as [Objetivo, string]), atual: obj, por: setO })}<p className="nota-p">{o.texto}</p>
    {Chips({ nome: 'Onde', itens: o.tipos.map(x => [x as string, tipoDe(x).nome] as [string, string]), atual: tipo, por: setT })}{Chips({ nome: 'Duração', itens: [[4, '4 semanas'], [6, '6 semanas'], [8, '8 semanas']] as [number, string][], atual: semanas, por: setS })}{Chips({ nome: 'Por semana', itens: [[2, '2 vezes'], [3, '3 vezes'], [4, '4 vezes']] as [number, string][], atual: vezes, por: setV })}
    <div className="plano-ponta"><p><small>Começa com</small>{contaSessao(sessaoDe(p, 1), obj)}</p><p><small>Termina com</small>{contaSessao(sessaoDe(p, semanas), obj)}</p></div>
    <button type="button" className="botao cheio" onClick={() => { mudar(e => { e.planoCardio = { id: novoId(), obj, semanas, vezes, tipo, desde: hoje() } }); avisar('Plano pronto. A primeira sessão espera por você.'); aoFechar() }}>Começar este plano</button></Folha>
}
function Semanas({ p, agora, aoFechar }: { p: Plano; agora: number; aoFechar: () => void }) {
  return <Folha titulo="As semanas do plano" aoFechar={aoFechar}><ol className="plano-semanas">{Array.from({ length: p.semanas }, (_, i) => <li key={i} className={i + 1 === agora ? 'on' : undefined}><b>Semana {i + 1}</b><span>{contaSessao(sessaoDe(p, i + 1), p.obj)}</span></li>)}</ol>
    <button type="button" className="texto-botao" onClick={() => { mudar(e => { delete e.planoCardio }); avisar('Plano encerrado. As sessões continuam guardadas.', () => mudar(e => { e.planoCardio = p })); aoFechar() }}>Encerrar o plano</button></Folha>
}
export function CartaoPlano({ comecar }: { comecar: (tipo: string, s: SessaoCardio, plano: string) => void }) {
  const e = useEstado(), p = e.planoCardio, [novo, setN] = useState(false), [ver, setV] = useState(false)
  if (!p) return <><Secao titulo="Plano de cardio" acao={<button type="button" className="texto-botao" onClick={() => setN(true)}>Escolher</button>}><p className="nota-p">De 4 a 8 semanas, com cada sessão já combinada.</p></Secao>{novo && <Escolher aoFechar={() => setN(false)} />}</>
  const w = ondeEsta(p, e.cardio), o = OBJETIVOS.find(x => x.id === p.obj)!
  return <><Secao titulo={o.nome} acao={<button type="button" className="texto-botao" onClick={() => setV(true)}>Ver semanas</button>}>{w.acabou ? <><p><b>Plano completo.</b> Foram {w.total} sessões, no seu tempo.</p><button type="button" className="botao cheio" onClick={() => setN(true)}>Escolher outro plano</button></>
    : <><p>Semana {w.semana} de {p.semanas}, sessão {w.n + 1} de {p.vezes}</p><Barra v={w.feitas} total={w.total} nome="Quanto do plano" /><p><b>{tipoDe(p.tipo).nome}</b>, {contaSessao(w.sessao, p.obj)}.</p><button type="button" className="botao cheio" onClick={() => comecar(p.tipo, w.sessao, p.id)}><Play size={18} />Começar a sessão</button></>}</Secao>
    {ver && <Semanas p={p} agora={w.semana} aoFechar={() => setV(false)} />}{novo && <Escolher aoFechar={() => setN(false)} />}</>
}
