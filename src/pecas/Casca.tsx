import { Plus, Search } from 'lucide-react'
import { useState } from 'react'
import { Logo } from './Logo'
import { Luma } from './Luma'
import { Folha } from './Ui'
import { fala, FALAS } from '../dados/falas'
import { useEstado } from '../lib/estado'
import { contaDoDia, useHumor } from '../lib/humor'
import { hoje } from '../lib/datas'
import { ir } from '../lib/rota'
import { useTema } from '../lib/tema'

// ícones da casa, no mesmo traço dos desenhos do almanaque
const TRACO: Record<string, string> = {
  hoje: 'M15.5 3.500a9 9 0 1 0 5 12.500A7.5 7.5 0 0 1 15.5 3.500ZM19 4v4M17 6h4',
  semana: 'M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2ZM4 10h16M8 3v4M16 3v4M12 12.500l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z',
  estudos: 'M12 7C9.5 5 6 4.5 3 5v13.500c3-.5 6.5 0 9 2 2.5-2 6-2.5 9-2V5c-3-.5-6.5 0-9 2ZM12 7v13.500',
  treino: 'M7 7v10M4 9v6M17 7v10M20 9v6M7 12h10',
  cuidados: 'M12 21C5 16 3 12.5 3 9a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 3.5-2 7-9 12Z',
  espirito: 'M2.5 12C7 5.5 17 5.5 21.5 12 17 18.5 7 18.5 2.5 12ZM12 9a3 3 0 1 0 .1 0M12 2v2M12 20v2M5 4l1 1.500M19 4l-1 1.5',
  metas: 'M5 21V4c4-2 7 2 14 0v10c-7 2-10-2-14 0',
  ceu: 'M4 17 9 8l6 5 5-9M4 17h.1M9 8h.1M15 13h.1M20 4h.1M8 20h.1M18 19h.1',
  ciclo: 'M12 3c-4 5-6 8-6 11a6 6 0 0 0 12 0c0-3-2-6-6-11ZM14 18a4 4 0 0 1-4-6',
  ajustes: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5a2 2 0 1 0 .1 0M9 15a2 2 0 1 0 .1 0',
}
export const Traco = ({ k, t = 20 }: { k: string; t?: number }) => <svg viewBox="0 0 24 24" width={t} height={t} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={TRACO[k]} /></svg>
export const NAV: [string, string][] = [['hoje', 'Início'], ['semana', 'Semana'], ['estudos', 'Estudos'], ['treino', 'Treino']]
export const MAIS: [string, string, string, string][] = [['cuidados', 'Cuidados', 'Pele, casa, sono e humor', '#e57f9b,#b8476b'], ['ciclo', 'Ciclo', 'Calendário e previsão', '#d86a78,#93304d'], ['espirito', 'Espiritualidade', 'Tarô, lua e rituais', '#a98bea,#6646b4'], ['metas', 'Metas e datas', 'O que você quer e quando', '#e6b064,#a86a20'], ['ceu', 'Meu céu', 'Suas constelações', '#7f9df0,#3c57b3'], ['ajustes', 'Ajustes', 'Temas, avisos e backup', '#9c938d,#5f5651']]

export const saudacao = (nome?: string, h = new Date().getHours()) => `${h < 5 ? 'Boa madrugada' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'}${nome ? `, ${nome}` : ''}`

/** a Luma do canto: mostra o humor do dia e abre a janelinha dela */
function MiniLuma({ tamanho, aoAbrir }: { tamanho: number; aoAbrir: () => void }) {
  const e = useEstado(), t = useTema(), { humor, cheia } = useHumor()
  return <Luma cheia={cheia} humor={humor} roupa={e.config.roupa === 'tema' ? t.roupa : e.config.roupa as never} tamanho={tamanho} nome={`Falar com a ${e.config.nomeLuma}`} aoTocar={aoAbrir} />
}
function JanelaLuma({ fechar }: { fechar: () => void }) {
  const e = useEstado(), t = useTema(), { humor, cheia, falando } = useHumor(), { prontos, total } = contaDoDia(e, hoje()), [frase, setF] = useState(() => fala(falando, new Date().getDate()))
  const leva = (r: string) => { fechar(); ir(r) }
  return <Folha titulo={e.config.nomeLuma} aoFechar={fechar}><div className="janela-luma"><Luma cheia={cheia} humor={humor} roupa={e.config.roupa === 'tema' ? t.roupa : e.config.roupa as never} tamanho={150} nome={e.config.nomeLuma} aoTocar={() => setF(fala('toque', Math.floor(Math.random() * FALAS.toque.length)))} /><p className="balao">{frase}</p>{total > 0 && <p className="nota-p">{prontos === total ? 'Dia completo, lua cheia.' : `${prontos} de ${total} de hoje. Cada item feito me deixa mais cheia.`}</p>}</div>
    <div className="par"><button type="button" className="botao-2" onClick={() => leva('ceu')}>Ver meu céu</button><button type="button" className="botao-2" onClick={() => leva('ajustes/luma')}>Trocar roupinha</button></div></Folha>
}

/** Barra de cima do celular. */
export function Topo({ aoMais, mais }: { aoMais: () => void; mais: boolean }) {
  const e = useEstado(), [luma, setL] = useState(false), nome = e.config.nome
  return <><header className="topo"><Logo tamanho={40} /><div className="topo-nome"><b>lunário<i>.</i></b><span>{saudacao(nome)}</span></div>{!e.config.esconderLuma && <MiniLuma tamanho={46} aoAbrir={() => setL(true)} />}<button type="button" className="topo-eu" aria-label="Mais telas" aria-expanded={mais} onClick={aoMais}>{nome ? nome[0].toUpperCase() : <Traco k="hoje" />}</button></header>{luma && <JanelaLuma fechar={() => setL(false)} />}</>
}
/** Barra de baixo no celular e menu do lado no computador. */
export function Menu({ parte, tela, aoCriar, aoBuscar, curto, aoEncurtar }: { parte: string; tela: string; aoCriar: (leque: boolean) => void; aoBuscar: () => void; curto: boolean; aoEncurtar: () => void }) {
  const e = useEstado(), [luma, setL] = useState(false), { falando } = useHumor(), toque = (k: string) => { if (parte === k && tela === k) document.getElementById('conteudo')?.scrollIntoView({ behavior: 'smooth' }); else ir(k) }
  const item = (k: string, n: string, extra?: string) => <button type="button" key={k} className={`item${extra ?? ''}`} title={curto ? n : undefined} aria-label={n} aria-current={parte === k ? 'page' : undefined} onClick={() => toque(k)}><span className="item-ic"><Traco k={k} /></span><span className="item-n">{n}</span></button>
  return <><nav className="menu" aria-label="Principal">
    <div className="menu-topo"><button type="button" className="menu-busca" aria-label="Buscar" onClick={aoBuscar}><Search size={17} /><span className="item-n">Buscar</span><kbd>Ctrl K</kbd></button><button type="button" className="menu-mais" aria-label="Nova pendência" title="Nova pendência (N)" onClick={() => aoCriar(false)}><Plus size={19} /></button></div>
    {NAV.slice(0, 2).map(([k, n]) => item(k, n))}<button type="button" className="menu-centro" aria-label="Criar" aria-haspopup="dialog" onClick={() => aoCriar(true)}><Plus size={25} /></button>{NAV.slice(2).map(([k, n]) => item(k, n))}
    <p className="menu-sec">Ferramentas</p>{MAIS.map(([k, n]) => item(k, n, ' item-pc'))}
    <button type="button" className="item item-pc menu-curto" aria-label={curto ? 'Abrir o menu' : 'Recolher o menu'} onClick={aoEncurtar}><span className="item-ic">{curto ? '»' : '«'}</span><span className="item-n">Recolher menu</span></button>
    {!e.config.esconderLuma && <div className="menu-luma"><MiniLuma tamanho={46} aoAbrir={() => setL(true)} /><p className="item-n"><b>{e.config.nomeLuma}</b> · {fala(falando, new Date().getDate())}<small><i />Salvo neste aparelho</small></p></div>}
  </nav>{luma && <JanelaLuma fechar={() => setL(false)} />}</>
}
export function GavetaMais({ fechar, buscar }: { fechar: () => void; buscar: () => void }) {
  return <Folha titulo="Mais" aoFechar={fechar}><ul className="mais">{MAIS.map(([k, n, d, c]) => <li key={k}><button type="button" onClick={() => { fechar(); ir(k) }}><span className="mais-ic" style={{ background: `linear-gradient(140deg, ${c})` }}><Traco k={k} /></span><b>{n}</b><small>{d}</small></button></li>)}</ul><button type="button" className="botao-2 cheio" onClick={() => { fechar(); buscar() }}><Search size={18} />Buscar em tudo</button></Folha>
}
