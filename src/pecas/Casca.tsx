import { Heart, Music, Plus, Rocket, Search, Sparkles } from 'lucide-react'
import { Fragment, useEffect, useRef, useState, type PointerEvent } from 'react'
import { Logo } from './Logo'
import type { Humor } from './Luma'
import { LumaViva, lumaFaz, truqueDoTema, type Gesto } from './LumaViva'
import { Folha } from './Ui'
import { fala, FALAS } from '../dados/falas'
import { useEstado } from '../lib/estado'
import { contaDoDia, useHumor } from '../lib/humor'
import { hoje } from '../lib/datas'
import { daqui, mudarDaqui, useDaqui } from '../lib/aparelho'
import { tocar } from '../lib/som'
import { roupaHoje } from '../lib/epoca'
import { ir, useRota } from '../lib/rota'
import { useTema } from '../lib/tema'
import { RodaMagica } from './Selo'
import { TRUQUES } from './magia'

// ícones da casa, no mesmo traço dos desenhos do almanaque
const TRACO: Record<string, string> = {
  hoje: 'M15.5 3.500a9 9 0 1 0 5 12.500A7.5 7.5 0 0 1 15.5 3.500ZM19 4v4M17 6h4',
  semana: 'M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2ZM4 10h16M8 3v4M16 3v4M12 12.500l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z',
  estudos: 'M12 7C9.5 5 6 4.5 3 5v13.500c3-.5 6.5 0 9 2 2.5-2 6-2.5 9-2V5c-3-.5-6.5 0-9 2ZM12 7v13.500',
  treino: 'M7 7v10M4 9v6M17 7v10M20 9v6M7 12h10',
  cuidados: 'M12 21C5 16 3 12.5 3 9a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 3.5-2 7-9 12Z',
  espirito: 'M2.5 12C7 5.5 17 5.5 21.5 12 17 18.5 7 18.5 2.5 12ZM12 9a3 3 0 1 0 .1 0M12 2v2M12 20v2M5 4l1 1.500M19 4l-1 1.5',
  metas: 'M5 21V4c4-2 7 2 14 0v10c-7 2-10-2-14 0',
  listas: 'M4 6.500l1.500 1.500L8 5M4 13l1.500 1.500L8 11.500M4 19.500l1.500 1.500L8 18M12 6.500h8M12 13h8M12 19.500h8',
  diario: 'M6 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6ZM6 3v18M3.500 7.500H6M3.500 12H6M3.500 16.500H6M14.500 8a3.500 3.500 0 1 0 1.500 6 3 3 0 0 1-1.500-6Z',
  gastos: 'M4 8a2 2 0 0 1 2-2h11v3M4 8v9a2 2 0 0 0 2 2h13a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1H5a1 1 0 0 1-1-1ZM16 13.500h.1',
  ceu: 'M4 17 9 8l6 5 5-9M4 17h.1M9 8h.1M15 13h.1M20 4h.1M8 20h.1M18 19h.1',
  ciclo: 'M12 3c-4 5-6 8-6 11a6 6 0 0 0 12 0c0-3-2-6-6-11ZM14 18a4 4 0 0 1-4-6',
  ajustes: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5a2 2 0 1 0 .1 0M9 15a2 2 0 1 0 .1 0',
}
export const Traco = ({ k, t = 20 }: { k: string; t?: number }) => <svg viewBox="0 0 24 24" width={t} height={t} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={TRACO[k]} /></svg>
/** todas as telas, na ordem do menu: as quatro primeiras ficam na barra de baixo, até a pessoa trocar em Ajustes */
export const TELAS: Record<string, { n: string; d: string; c: string }> = {
  hoje: { n: 'Início', d: 'O seu dia', c: '#e8c98f,#b07a3c' }, semana: { n: 'Calendário', d: 'Mês, semana e lista', c: '#8fb4ee,#4a6fc0' }, estudos: { n: 'Estudos', d: 'Cursos, ITA e faculdade', c: '#8fd0b4,#3f8a6c' }, treino: { n: 'Treino', d: 'Fichas, cargas e corpo', c: '#f0a184,#b9573a' },
  cuidados: { n: 'Cuidados', d: 'Água, remédios, casa e sono', c: '#e57f9b,#b8476b' }, ciclo: { n: 'Ciclo', d: 'Calendário e previsão', c: '#d86a78,#93304d' }, espirito: { n: 'Espiritualidade', d: 'Tarô, lua e rituais', c: '#a98bea,#6646b4' }, metas: { n: 'Metas', d: 'O que você quer e quando', c: '#e6b064,#a86a20' }, listas: { n: 'Listas', d: 'Mercado, mala e o que quiser', c: '#9fc98a,#55813f' }, diario: { n: 'Diário', d: 'Uma página por dia, com fotos', c: '#c9a2d8,#7d4f92' }, gastos: { n: 'Gastos', d: 'Para onde foi o mês', c: '#8ec7a6,#3f7d5c' }, ceu: { n: 'Meu céu', d: 'Suas constelações', c: '#7f9df0,#3c57b3' }, ajustes: { n: 'Ajustes', d: 'Temas, avisos e backup', c: '#9c938d,#5f5651' },
}
export const NA_BARRA = 4
export function telasNaOrdem(barra = daqui().barra) { const todas = Object.keys(TELAS), b = [...new Set(barra ?? [])].filter(k => k in TELAS).slice(0, NA_BARRA); return b.length === NA_BARRA ? [...b, ...todas.filter(k => !b.includes(k))] : todas }
export const useTelas = () => telasNaOrdem(useDaqui().barra)

export const saudacao = (nome?: string, h = new Date().getHours()) => `${h < 5 ? 'Boa madrugada' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'}${nome ? `, ${nome}` : ''}`

/** ela muda com a tela: faixinha no treino, óculos nos estudos, coraçõezinhos nos cuidados */
const naTela = (t: string, aba?: string): Humor | undefined => t === 'treino' && aba !== 'corpo' ? 'treino' : ['estudos', 'ita', 'topico', 'caderno', 'prova', 'apostila', 'resumo', 'pratica', 'faculdade'].includes(t) ? 'foco' : t === 'ciclo' || t === 'cuidados' || t === 'diario' ? 'amor' : undefined
const falaDaTela = (t: string): keyof typeof FALAS | undefined => t in FALAS_DE ? FALAS_DE[t] : undefined
const FALAS_DE: Record<string, keyof typeof FALAS> = { semana: 'semana', estudos: 'foco', ita: 'foco', topico: 'foco', caderno: 'foco', prova: 'foco', apostila: 'foco', pratica: 'foco', treino: 'treino', cuidados: 'cuidados', ciclo: 'cuidados', espirito: 'espirito', metas: 'metas', listas: 'listas', gastos: 'listas', diario: 'cuidados', ceu: 'ceu', ajustes: 'ajustes' }
/** a Luma vestida e com o humor do dia, pronta para brincar */
function LumaDoDia({ tamanho, rotulo, aoTocar }: { tamanho: number; rotulo: string; aoTocar: () => void }) {
  const e = useEstado(), t = useTema(), { humor: doDia, cheia } = useHumor(), { tela, resto } = useRota(), humor = doDia === 'animada' || doDia === 'foco' ? naTela(tela, resto[0]) ?? doDia : doDia
  return <LumaViva chega cheia={cheia} humor={humor} roupa={roupaHoje(e.config, t.roupa, hoje())} tamanho={tamanho} nome={e.config.nomeLuma} rotulo={rotulo} aoTocar={aoTocar} />
}
/** a Luma do canto: abre a janelinha e vai voando para dentro dela, por isso o lugar fica vago enquanto isso */
function MiniLuma({ aberta, aoAbrir }: { aberta: boolean; aoAbrir: () => void }) {
  const nome = useEstado().config.nomeLuma
  return aberta ? <span className="luma-fora" /> : <LumaDoDia tamanho={46} rotulo={`Falar com a ${nome}`} aoTocar={aoAbrir} />
}
const PEDIDOS: [Gesto | 'surpresa', string, typeof Heart][] = [['danca', 'Dançar', Music], ['voo', 'Voar', Rocket], ['carinho', 'Carinho', Heart], ['surpresa', 'Surpresa', Sparkles]]
function JanelaLuma({ fechar }: { fechar: () => void }) {
  const e = useEstado(), { falando } = useHumor(), { prontos, total } = contaDoDia(e, hoje()), { tela } = useRota(), t = useTema(), [truques, setT] = useState(false), [frase, setF] = useState(() => fala(falando === 'cheia' || falando === 'sono' || falando === 'antes' ? falando : falaDaTela(tela) ?? falando, new Date().getDate())), nome = e.config.nomeLuma
  const leva = (r: string) => { fechar(); ir(r) }, brinca = () => { tocar('luma'); lumaFaz('surpresa'); setF(fala('toque', Math.floor(Math.random() * FALAS.toque.length))) }
  return <Folha titulo={nome} classe="folha-canto" aoFechar={fechar}><div className="janela-luma"><span className="luma-na-roda"><RodaMagica id={t.id} /><LumaDoDia tamanho={150} rotulo={`Brincar com a ${nome}`} aoTocar={brinca} /></span><p className="balao">{frase}</p>{total > 0 && <p className="nota-p">{prontos === total ? 'Dia completo, lua cheia.' : `${prontos} de ${total} de hoje. Cada item feito me deixa mais cheia.`}</p>}</div>
    <div className="pedidos" role="group" aria-label={`Pedir para a ${nome}`}>{PEDIDOS.map(([g, n, I]) => <button type="button" key={g} onClick={() => { tocar('luma'); lumaFaz(g) }}><I size={20} aria-hidden="true" />{n}</button>)}</div>
    <button type="button" className="ver-mais" aria-expanded={truques} onClick={() => setT(v => !v)}>{truques ? 'Guardar os truques' : 'Truques mágicos'}</button>
    {truques && <div className="truques" role="group" aria-label="Truques mágicos">{[...TRUQUES].sort((a, b) => +(b[0] === truqueDoTema(t.id)) - +(a[0] === truqueDoTema(t.id))).map(([g, n]) => <button type="button" key={g} onClick={() => { tocar('luma'); lumaFaz(g) }}>{n}{g === truqueDoTema(t.id) && <small>deste tema</small>}</button>)}</div>}
    <p className="nota-p luma-dica">Arraste para passear com ela, segure para dar carinho e dê dois toques para dançar.</p>
    <div className="par"><button type="button" className="botao-2" onClick={() => leva('ceu')}>Ver meu céu</button><button type="button" className="botao-2" onClick={() => leva('ajustes/luma')}>Trocar roupinha</button></div></Folha>
}
/** cada item concluído ganha uma comemoração; o dia completo ganha a dança */
function useTorcida() {
  const e = useEstado(), h = hoje(), { prontos, total } = contaDoDia(e, h), antes = useRef({ h, prontos })
  useEffect(() => { const a = antes.current; antes.current = { h, prontos }; if (a.h === h && prontos > a.prontos) lumaFaz(prontos === total ? 'tema' : 'viva') }, [h, prontos, total])
}

/** Barra de cima do celular. */
export function Topo({ aoMais, mais }: { aoMais: () => void; mais: boolean }) {
  const e = useEstado(), [luma, setL] = useState(false), nome = e.config.nome
  useTorcida()
  return <><header className="topo"><Logo tamanho={40} /><div className="topo-nome"><b>lunário<i>.</i></b><span>{saudacao(nome)}</span></div>{!e.config.esconderLuma && <MiniLuma aberta={luma} aoAbrir={() => setL(true)} />}<button type="button" className="topo-eu" aria-label="Mais telas" aria-expanded={mais} onClick={aoMais}>{nome ? nome[0].toUpperCase() : <Traco k="hoje" />}</button></header>{luma && <JanelaLuma fechar={() => setL(false)} />}</>
}
/** Barra de baixo no celular e menu do lado no computador. */
export function Menu({ parte, tela, aoCriar, aoBuscar, curto, aoEncurtar }: { parte: string; tela: string; aoCriar: (leque: boolean) => void; aoBuscar: () => void; curto: boolean; aoEncurtar: () => void }) {
  const e = useEstado(), [luma, setL] = useState(false), { falando } = useHumor(), telas = useTelas(), { larguraMenu = 248 } = useDaqui(), toque = (k: string) => { if (parte === k && tela === k) scrollTo({ top: 0, behavior: 'smooth' }); else ir(k) }
  const puxar = (x: PointerEvent<HTMLDivElement>) => { x.preventDefault(); const w = (y: { clientX: number }) => Math.round(Math.min(360, Math.max(200, y.clientX))), raiz = document.querySelector<HTMLElement>('.app')!; raiz.classList.add('medindo'); const mv = (y: globalThis.PointerEvent) => raiz.style.setProperty('--menu', `${w(y)}px`), up = (y: globalThis.PointerEvent) => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); raiz.classList.remove('medindo'); mudarDaqui({ larguraMenu: w(y) }) }; addEventListener('pointermove', mv); addEventListener('pointerup', up) }
  return <><nav className="menu" aria-label="Principal">
    <div className="menu-topo"><button type="button" className="menu-busca" aria-label="Buscar" onClick={aoBuscar}><Search size={17} /><span className="item-n">Buscar</span><kbd>Ctrl K</kbd></button><button type="button" className="menu-mais" aria-label="Criar aqui" title="Criar (N)" onClick={() => aoCriar(false)}><Plus size={19} /></button></div>
    {telas.map((k, i) => <Fragment key={k}>{i === 2 && <button type="button" className="menu-centro" aria-label="Criar" aria-haspopup="dialog" onClick={() => aoCriar(true)}><Plus size={25} /></button>}{i === NA_BARRA && <p className="menu-sec">Ferramentas</p>}
      <button type="button" className={`item${i < NA_BARRA ? '' : ' item-pc'}`} title={curto ? TELAS[k].n : undefined} aria-label={TELAS[k].n} aria-current={parte === k ? 'page' : undefined} onClick={() => toque(k)}><span className="item-ic"><Traco k={k} /></span><span className="item-n">{TELAS[k].n}</span><kbd>Alt {(i + 1) % 10}</kbd></button></Fragment>)}
    <button type="button" className="item item-pc menu-curto" title={`${curto ? 'Abrir' : 'Recolher'} o menu (Ctrl B)`} aria-label={curto ? 'Abrir o menu' : 'Recolher o menu'} onClick={aoEncurtar}><span className="item-ic">{curto ? '»' : '«'}</span><span className="item-n">Recolher menu</span></button>
    {!e.config.esconderLuma && <div className="menu-luma"><MiniLuma aberta={luma} aoAbrir={() => setL(true)} /><p className="item-n"><b>{e.config.nomeLuma}</b> · {fala(falando, new Date().getDate())}<small><i />Salvo neste aparelho</small></p></div>}
  </nav>{!curto && <div className="menu-puxa" role="separator" aria-orientation="vertical" aria-label="Largura do menu" aria-valuenow={larguraMenu} title="Arraste para mudar a largura. Dois cliques voltam ao normal" onDoubleClick={() => { document.querySelector<HTMLElement>('.app')!.style.setProperty('--menu', '248px'); mudarDaqui({ larguraMenu: undefined }) }} onPointerDown={puxar} />}{luma && <JanelaLuma fechar={() => setL(false)} />}</>
}
export function GavetaMais({ fechar, buscar }: { fechar: () => void; buscar: () => void }) {
  const telas = useTelas().slice(NA_BARRA)
  return <Folha titulo="Mais telas" classe="folha-gaveta" aoFechar={fechar}><ul className="mais">{telas.map((k, i) => <li key={k} style={{ animationDelay: `${50 + i * 40}ms` }}><button type="button" onClick={() => { fechar(); ir(k) }}><span className="mais-ic" style={{ background: `linear-gradient(140deg, ${TELAS[k].c})` }}><Traco k={k} /></span><b>{TELAS[k].n}</b><small>{TELAS[k].d}</small></button></li>)}</ul><button type="button" className="botao-2 cheio" onClick={() => { fechar(); buscar() }}><Search size={18} />Buscar em tudo</button></Folha>
}
