import { ChevronDown, Plus } from 'lucide-react'
import { useState } from 'react'
import { grupoDe, NOME_GRUPO, OPCOES, opcoesPara, trocarDeVez, type Grupo, type Opcao } from '../dados/opcoes'
import type { Exercicio } from '../dados/treino'
import { mudar } from '../lib/estado'
import { todasFichas } from '../lib/treino'
import { Boneco, Desenho } from './Boneco'
import { avisar, Folha } from './Ui'

/** o boneco parado, pequeno, para reconhecer o exercício na lista */
export const Miniatura = ({ qual }: { qual: string }) => <svg className="mini-boneco" viewBox="0 0 240 180" aria-hidden="true"><Desenho qual={qual} t={.4} /></svg>
const FILTROS: [string, string, (o: Opcao) => boolean][] = [['todas', 'Todas', () => true], ['sem-pe', 'Sem ficar em pé', o => o.jeito !== 'de pé'], ['casa', 'Dá em casa', o => !!o.casa]]
const Filtro = ({ f, setF }: { f: string; setF: (k: string) => void }) => <div className="chips" role="group" aria-label="Mostrar">{FILTROS.map(([k, n]) => <button type="button" key={k} aria-pressed={f === k} onClick={() => setF(k)}>{n}</button>)}</div>
const passa = (f: string) => FILTROS.find(x => x[0] === f)![2]

/** Uma opção: fechada mostra a miniatura; aberta, o boneco e o que fazer com ela. */
function Linha({ o, extra, children }: { o: Opcao; extra?: string; children: React.ReactNode }) {
  return <details name="opcoes"><summary><Miniatura qual={o.desenho} /><span><b>{o.nome}</b><small>{[extra, o.jeito, o.casa && 'dá em casa'].filter(Boolean).join(' · ')}</small></span><ChevronDown size={19} aria-hidden="true" /></summary><Boneco nome={o.nome} qual={o.desenho} />{o.dica && <p className="dica">{o.dica}.</p>}{children}</details>
}

/** Troca um exercício: só hoje, quando o treino está aberto, ou de vez, na ficha. */
export function TrocarExercicio({ x, letra, agora, soHoje, aoFechar }: { x: Exercicio; letra: string; /** o nome que está em uso no treino aberto */ agora?: string; soHoje?: (nome: string) => void; aoFechar: () => void }) {
  const [f, setF] = useState('todas'), usa = agora ?? x.nome, daFicha: Opcao = { nome: x.nome, desenho: x.desenho, dica: x.dica, grupo: grupoDe(x) ?? 'centro', jeito: OPCOES.find(o => o.nome === x.nome)?.jeito ?? 'de pé' }
  const xs = [...(usa === x.nome ? [] : [daFicha]), ...opcoesPara(x).filter(o => o.nome !== usa)], ys = xs.filter(passa(f))
  const deVez = (nome: string) => {
    let antes: Exercicio[] | undefined, tinha = false
    mudar(e => { const ex = todasFichas(e).find(y => y.letra === letra)!.ex; tinha = !!e.minhasFichas[letra]; antes = ex.map(y => ({ ...y })); e.minhasFichas[letra] = ex.map(y => y.id === x.id ? trocarDeVez(y, nome) : y) })
    soHoje?.(nome); avisar(`${nome} agora faz parte da ficha ${letra}.`, () => { mudar(e => { if (tinha) e.minhasFichas[letra] = antes!; else delete e.minhasFichas[letra] }); soHoje?.(usa) }); aoFechar()
  }
  return <Folha titulo="Trocar exercício" aoFechar={aoFechar}><p>No lugar de <b>{usa}</b>, trabalhando a mesma parte. Toque para ver o movimento.</p><Filtro f={f} setF={setF} />
    <div className="previa opcoes">{ys.map(o => <Linha key={o.nome} o={o} extra={o.nome === x.nome ? 'o da ficha' : undefined}><div className={soHoje && o.nome !== x.nome ? 'par' : undefined}>{soHoje && <button type="button" className={o.nome === x.nome ? 'botao cheio' : 'botao-2'} onClick={() => { soHoje(o.nome); avisar(`Hoje é ${o.nome}.`); aoFechar() }}>{o.nome === x.nome ? 'Voltar para este' : 'Só hoje'}</button>}{o.nome !== x.nome && <button type="button" className={soHoje ? 'botao' : 'botao cheio'} onClick={() => deVez(o.nome)}>{soHoje ? 'Deixar na ficha' : 'Usar este'}</button>}</div></Linha>)}</div>
    {!ys.length && <p className="nota-p">{xs.length ? 'Nenhuma opção com esse filtro para esta parte do corpo.' : 'Ainda não há outras opções para este exercício.'}</p>}</Folha>
}

/** Escolher da lista inteira, por parte do corpo, para somar à ficha. */
export function EscolherExercicio({ tem, aoEscolher, doZero, aoFechar }: { tem: string[]; aoEscolher: (o: Opcao) => void; doZero: () => void; aoFechar: () => void }) {
  const [g, setG] = useState<Grupo>('quadril'), [f, setF] = useState('todas'), ys = OPCOES.filter(o => o.grupo === g).filter(passa(f))
  return <Folha titulo="Novo exercício" aoFechar={aoFechar}><label className="campo"><span>Parte do corpo</span><select value={g} onChange={x => setG(x.target.value as Grupo)}>{Object.entries(NOME_GRUPO).map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></label><Filtro f={f} setF={setF} />
    <div className="previa opcoes">{ys.map(o => <Linha key={o.nome} o={o} extra={tem.includes(o.nome) ? 'já está na ficha' : undefined}><button type="button" className="botao cheio" disabled={tem.includes(o.nome)} onClick={() => aoEscolher(o)}><Plus size={18} />Pôr na ficha</button></Linha>)}</div>{!ys.length && <p className="nota-p">Nenhuma opção com esse filtro para esta parte do corpo.</p>}
    <button type="button" className="texto-botao" onClick={doZero}>Não achei: criar do zero</button></Folha>
}
