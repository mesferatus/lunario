import { Check as Visto, ChevronDown, ChevronLeft, Ellipsis, Info, Trash2, X } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type PointerEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { daqui, mudarDaqui } from '../lib/aparelho'
import { ir, voltar } from '../lib/rota'
import { vibrar } from '../lib/nativo'
import { tocar } from '../lib/som'

/** Check em forma de lua: vazio é lua nova, feito é lua cheia. */
export function Marca({ feito, aoMudar, nome, pequeno }: { feito: boolean; aoMudar: () => void; nome: string; pequeno?: boolean }) {
  return <button type="button" role="checkbox" aria-checked={feito} aria-label={nome} className={`marca${pequeno ? ' marca-p' : ''}`} onClick={x => { x.stopPropagation(); vibrar(); tocar(feito ? 'desfeito' : 'feito'); aoMudar() }}><span><Visto size={pequeno ? 13 : 17} strokeWidth={3} /></span></button>
}
/** Arrastar para baixo, ou para o lado, fecha. Devolve os eventos da alça. */
function useArrasto(alvo: React.RefObject<HTMLElement>, fechar: () => void) {
  const g = useRef<{ y: number; t: number } | null>(null), por = (d: number) => { const e = alvo.current; if (e) e.style.translate = d ? `0 ${d}px` : '' }
  const solta = (x: PointerEvent, vale: boolean) => { const p = g.current; g.current = null; if (!p) return; const d = x.clientY - p.y; alvo.current?.classList.remove('puxando'); if (vale && (d > 110 || d > 40 && d / Math.max(1, Date.now() - p.t) > .6)) fechar(); else por(0) }
  return { onPointerDown: (x: PointerEvent) => { if (x.pointerType === 'mouse' && innerWidth > 899 || (x.target as HTMLElement).closest('button, input, select, textarea')) return; g.current = { y: x.clientY, t: Date.now() }; (x.currentTarget as HTMLElement).setPointerCapture?.(x.pointerId); alvo.current?.classList.add('puxando') }, onPointerMove: (x: PointerEvent) => { if (g.current) por(Math.max(0, x.clientY - g.current.y)) }, onPointerUp: (x: PointerEvent) => solta(x, true), onPointerCancel: (x: PointerEvent) => solta(x, false) }
}
/** Janela do app. No celular sobe de baixo e fecha arrastando; no computador fica no meio ou, com `lado`, vira painel à direita. */
export function Folha({ titulo, topo, aoFechar, children, larga, lado, rodape, classe }: { titulo: string; /** no lugar do título escrito */ topo?: ReactNode; aoFechar: () => void; children: ReactNode; larga?: boolean; lado?: boolean; rodape?: ReactNode; classe?: string }) {
  const r = useRef<HTMLDialogElement>(null), f = useRef(aoFechar), saindo = useRef(false); f.current = aoFechar
  const sai = () => { if (saindo.current) return; saindo.current = true
    // quem fecha pelo voltar, pelo Esc ou arrastando ainda não saiu do campo: sem isto o texto digitado se perdia
    const foco = document.activeElement as HTMLElement | null; if (foco && r.current?.contains(foco)) foco.blur()
    r.current?.classList.add('saindo'); setTimeout(() => f.current(), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 150) }, arrasto = useArrasto(r, sai)
  useEffect(() => { const d = r.current!; if (!d.open) d.showModal(); return () => d.close() }, [])
  return <dialog ref={r} className={`folha${larga ? ' folha-larga' : ''}${lado ? ' folha-lado' : ''}${classe ? ` ${classe}` : ''}`} aria-label={titulo} onCancel={x => { /* o React sobe este evento até a folha de baixo, e um Esc fechava as duas */ if (x.target !== r.current) return; x.preventDefault(); sai() }} onMouseDown={x => { if (x.target === r.current) sai() }}>
    <div className="folha-dentro"><header {...arrasto}><i className="alca" aria-hidden="true" />{topo ?? <h2>{titulo}</h2>}<button type="button" className="icone" onClick={sai} aria-label="Fechar"><X size={20} /></button></header>{children}{rodape && <footer className="folha-pe">{rodape}</footer>}</div>
  </dialog>
}
/** Pé de quem edita: apagar à esquerda, cancelar e salvar à direita. */
export const PeEditar = ({ apagar, cancelar, salvar, meio, trava }: { apagar?: () => void; cancelar: () => void; salvar: () => void; meio?: ReactNode; trava?: boolean }) => <>{apagar && <button type="button" className="botao-3 perigo" onClick={apagar}><Trash2 size={17} />Apagar</button>}{meio}<span className="vao" /><button type="button" className="botao-2" onClick={cancelar}>Cancelar</button><button type="button" className="botao" disabled={trava} onClick={salvar}>Salvar</button></>

/** Botão "⋯": guarda num menu só as ações menos usadas de uma tela. */
export function MenuMais({ children, nome = 'Mais opções' }: { children: ReactNode; nome?: string }) {
  const [pos, setPos] = useState<{ top: number; left: number; max: number } | null>(null), b = useRef<HTMLButtonElement>(null), m = useRef<HTMLDivElement>(null), fechar = () => setPos(null)
  const abrir = () => { if (pos) return fechar(); const r = b.current!.getBoundingClientRect(), l = 272, top = Math.max(8, Math.min(r.bottom + 6, innerHeight - 260)); setPos({ top, left: Math.max(8, Math.min(r.right - l, innerWidth - l - 8)), max: innerHeight - top - 12 }) }
  useEffect(() => { if (!pos) return; m.current?.querySelector<HTMLElement>('button, select, input')?.focus(); const h = (x: KeyboardEvent) => { if (x.key === 'Escape') { fechar(); b.current?.focus() } }; addEventListener('keydown', h); addEventListener('resize', fechar); return () => { removeEventListener('keydown', h); removeEventListener('resize', fechar) } }, [pos])
  return <><button ref={b} type="button" className="icone" aria-label={nome} title={nome} aria-haspopup="dialog" aria-expanded={!!pos} onClick={abrir}><Ellipsis size={20} /></button>
    {pos && createPortal(<div className="flutua-fundo" onClick={fechar}><div ref={m} className="flutua" role="dialog" aria-label={nome} style={{ top: pos.top, left: pos.left, maxHeight: pos.max }} onClick={x => { x.stopPropagation(); if ((x.target as HTMLElement).closest('button:not([data-fica])')) fechar() }}>{children}</div></div>, document.body)}</>
}

// ---------- menu de segurar o dedo ou clicar com o botão direito ----------
export interface Acao { nome: string; icone?: ReactNode; faz: () => void; perigo?: boolean }
let menu: { x: number; y: number; titulo: string; acoes: Acao[] } | null = null
const ms = new Set<() => void>(), porMenu = (m: typeof menu) => { menu = m; ms.forEach(f => f()) }
/** espalhe numa linha: segurar o dedo ou clicar com o botão direito abre as ações dela */
export const segurar = (titulo: string, acoes: () => Acao[]) => ({ onContextMenu: (x: React.MouseEvent) => { if ((x.target as HTMLElement).closest('input, textarea, a')) return; x.preventDefault(); vibrar(); porMenu({ x: x.clientX, y: x.clientY, titulo, acoes: acoes() }) } })
export function MenuContexto() {
  const m = useSyncExternalStore(f => { ms.add(f); return () => { ms.delete(f) } }, () => menu), r = useRef<HTMLDivElement>(null), W = 236
  useEffect(() => { if (!m) return; r.current?.querySelector('button')?.focus(); const h = (x: KeyboardEvent) => { if (x.key === 'Escape') porMenu(null) }; addEventListener('keydown', h); return () => removeEventListener('keydown', h) }, [m])
  return m && createPortal(<div className="flutua-fundo" onClick={() => porMenu(null)} onContextMenu={x => { x.preventDefault(); porMenu(null) }}><div ref={r} className="flutua" role="menu" aria-label={m.titulo} style={{ width: W, left: Math.max(8, Math.min(m.x, innerWidth - W - 8)), top: Math.max(8, Math.min(m.y, innerHeight - 64 - m.acoes.length * 44)) }}><p>{m.titulo}</p>{m.acoes.map(a => <button type="button" role="menuitem" key={a.nome} className={a.perigo ? 'perigo' : undefined} onClick={() => { porMenu(null); a.faz() }}>{a.icone}{a.nome}</button>)}</div></div>, document.body)
}
/** Cabeçalho da tela: título à esquerda, abas e ações à direita (embaixo, no celular). */
export const Titulo = ({ children, sub, acao, abas, volta }: { children: ReactNode; sub?: ReactNode; acao?: ReactNode; abas?: ReactNode; volta?: string }) => <header className={`titulo${volta ? ' titulo-volta' : ''}`}>
  {volta && <button type="button" className="icone" aria-label="Voltar" onClick={() => voltar(volta)}><ChevronLeft size={22} /></button>}
  <div className="titulo-t"><h1>{children}</h1>{sub && <p>{sub}</p>}</div>{abas}{acao && <div className="titulo-acao">{acao}</div>}
</header>
export const Secao = ({ titulo, acao, children, id }: { titulo: string; acao?: ReactNode; children: ReactNode; id?: string }) => <section className="secao" id={id}><header><h2>{titulo}</h2>{acao}</header>{children}</section>
/** largura de um nome na aba, com a folga dos lados */
const daAba = (n: string) => n.length * 6.8 + 13
/** quantas abas cabem numa largura; as outras vão para o botão Mais */
export function cabem(nomes: string[], largura: number): number {
  const soma = (xs: string[]) => xs.reduce((s, n) => s + daAba(n) + 2, 10)
  if (soma(nomes) <= largura) return nomes.length
  let n = 0; while (n < nomes.length && soma(nomes.slice(0, n + 1)) + 84 <= largura) n++
  return Math.max(1, n)
}
/** Abas que sempre cabem na tela: no celular, o que passar da largura fica no botão Mais, com todos os nomes à vista. */
export function Abas({ itens, atual, aoMudar, nome }: { itens: [string, string][]; atual: string; aoMudar: (k: string) => void; nome: string }) {
  const r = useRef<HTMLDivElement>(null), m = useRef<HTMLDivElement>(null), b = useRef<HTMLButtonElement>(null), [largo, setL] = useState(() => Math.min(innerWidth, 899) - 32), [pos, setP] = useState<{ top: number; right: number } | null>(null), celular = innerWidth < 900
  useLayoutEffect(() => {
    const mede = () => { setP(null); const p = r.current?.parentElement; if (!p) return; const c = getComputedStyle(p); setL(p.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight)) }
    mede(); addEventListener('resize', mede); return () => removeEventListener('resize', mede)
  }, [])
  useEffect(() => { if (!pos) return; m.current?.querySelector<HTMLElement>('button')?.focus(); const h = (x: KeyboardEvent) => { if (x.key === 'Escape') { x.preventDefault(); setP(null); b.current?.focus() } }; addEventListener('keydown', h); return () => removeEventListener('keydown', h) }, [pos])
  const cabe = cabem(itens.map(i => i[1]), largo), dupla = celular && itens.length > 2 && itens.length < 5 && cabe < itens.length, n = celular && !dupla ? cabe : itens.length, resto = itens.slice(n), fora = resto.find(i => i[0] === atual)
  const um = ([k, t]: [string, string], depois?: () => void) => <button type="button" key={k} aria-pressed={k === atual} onClick={() => { depois?.(); aoMudar(k) }}>{t}</button>
  const abrir = () => { if (pos) return setP(null); const q = b.current!.getBoundingClientRect(); setP({ top: Math.max(8, Math.min(q.bottom + 8, innerHeight - 24 - resto.length * 48)), right: Math.max(8, innerWidth - q.right) }) }
  // dentro de uma janela aberta, o menu precisa nascer nela para não ficar atrás
  const onde = r.current?.closest('dialog') ?? document.body
  return <div ref={r} className={celular || itens.length < 5 && itens.map(i => i[1]).join('').length < 37 ? `abas seg${dupla ? ' dupla' : ''}` : 'abas'} role="group" aria-label={nome}>{itens.slice(0, n).map(i => um(i))}
    {resto.length > 0 && <button ref={b} type="button" className={`aba-mais${fora ? ' tem' : ''}`} aria-haspopup="dialog" aria-expanded={!!pos} onClick={abrir}><span>{fora ? fora[1] : 'Mais'}</span><ChevronDown size={16} aria-hidden="true" /></button>}
    {pos && createPortal(<div className="flutua-fundo" onClick={x => { x.stopPropagation(); setP(null) }}><div ref={m} className="flutua flutua-abas" role="dialog" aria-label={`Mais: ${nome}`} style={{ top: pos.top, right: pos.right, left: 'auto' }} onClick={x => x.stopPropagation()}>{resto.map(i => um(i, () => setP(null)))}</div></div>, onde)}</div>
}
export const AbasEstudo = ({ atual }: { atual: string }) => <Abas nome="Partes dos estudos" atual={atual} aoMudar={ir} itens={[['estudos', 'Cursos'], ['ita', 'ITA'], ['faculdade', 'Faculdade']]} />
export const Chave = ({ nome, sub, on, aoMudar }: { nome: string; sub?: string; on: boolean; aoMudar: (v: boolean) => void }) => <label className="chave"><span>{nome}{sub && <small>{sub}</small>}</span><input type="checkbox" role="switch" checked={on} onChange={x => aoMudar(x.target.checked)} /></label>
export const Campo = ({ nome, children, sub }: { nome: string; children: ReactNode; sub?: string }) => <label className="campo"><span>{nome}</span>{children}{sub && <small>{sub}</small>}</label>
/** Uma seção que abre com um toque: fechada, mostra só o título e o resumo. */
export const SecaoQueAbre = ({ titulo, resumo, aberta, guarda, classe, children }: { titulo: string; resumo?: ReactNode; aberta?: boolean; /** nome com que este aparelho lembra se ela ficou aberta */ guarda?: string; classe?: string; children: ReactNode }) => <details className={`secao secao-abre${classe ? ` ${classe}` : ''}`} open={(guarda ? daqui().abertas?.[guarda] : undefined) ?? aberta ?? undefined} onToggle={guarda ? x => { const on = x.currentTarget.open; if ((daqui().abertas?.[guarda] ?? !!aberta) !== on) mudarDaqui({ abertas: { ...daqui().abertas, [guarda]: on } }) } : undefined}><summary><span><h2>{titulo}</h2>{resumo && <small>{resumo}</small>}</span><ChevronDown size={20} aria-hidden="true" /></summary><div className="secao-dentro">{children}</div></details>
/** Uma explicação que não precisa ocupar a tela o tempo todo: fica atrás de um toque. */
export const Entenda = ({ titulo = 'Entenda', children }: { titulo?: string; children: ReactNode }) => <details className="entenda"><summary><Info size={17} aria-hidden="true" />{titulo}</summary><div className="nota-p">{children}</div></details>
/** Os primeiros itens de uma lista comprida; o resto vem com um toque. */
export function Poucos({ itens, n, classe, nome, lista = true }: { itens: ReactNode[]; n: number; classe?: string; /** o que são, para o leitor de tela */ nome: string; lista?: boolean }) {
  const [tudo, setT] = useState(false), T = lista ? 'ul' : 'div', resto = itens.length - n
  // esconder um item só não vale um botão
  return <><T className={classe}>{tudo || resto < 2 ? itens : itens.slice(0, n)}</T>{resto > 1 && <button type="button" className="ver-mais" aria-expanded={tudo} aria-label={tudo ? `Mostrar menos: ${nome}` : `Ver mais ${resto}: ${nome}`} onClick={() => setT(v => !v)}>{tudo ? 'Mostrar menos' : `Ver mais ${resto}`}<ChevronDown size={18} aria-hidden="true" /></button>}</>
}
export const Barra = ({ v, total, nome }: { v: number; total: number; nome: string }) => <div className="barra" role="progressbar" aria-label={nome} aria-valuemin={0} aria-valuemax={total} aria-valuenow={v}><span style={{ width: `${total ? v / total * 100 : 0}%` }} /></div>
export const Vazio = ({ children, acao }: { children: ReactNode; acao?: ReactNode }) => <div className="vazio"><i className="vazio-selo" aria-hidden="true" /><p>{children}</p>{acao}</div>
export const Atalho = ({ para, children }: { para: string; children: ReactNode }) => <button type="button" className="texto-botao" onClick={() => ir(para)}>{children}</button>

/** número com vírgula, como se escreve em português */
export const numero = (s: string) => { const n = parseFloat(s.replace(/\s/g, '').replace(',', '.')); return Number.isFinite(n) && n >= 0 ? n : undefined }
export const mostra = (n?: number, casas = 1) => n === undefined ? '' : n.toLocaleString('pt-BR', { maximumFractionDigits: casas })
// sem ponto de milhar no campo: 1.500 voltava como 1,5
export function CampoNumero({ valor, aoMudar, nome, sufixo, passo, compacto }: { valor?: number; aoMudar: (n?: number) => void; nome: string; sufixo?: string; passo?: string; compacto?: boolean }) {
  return <span className={`numero${compacto ? ' numero-p' : ''}`}><input key={valor ?? 'vazio'} type="text" inputMode="decimal" aria-label={nome} placeholder={passo} defaultValue={valor?.toLocaleString('pt-BR', { maximumFractionDigits: 2, useGrouping: false })} onBlur={x => { const n = numero(x.target.value); if (n !== valor) aoMudar(n) }} onKeyDown={x => { if (x.key === 'Enter') x.currentTarget.blur() }} />{sufixo && <i>{sufixo}</i>}</span>
}

// ---------- avisos curtos no pé da tela ----------
let aviso: { texto: string; desfazer?: () => void; n: number } | null = null, conta = 0, timer: ReturnType<typeof setTimeout> | undefined
const fs = new Set<() => void>(), toca = () => fs.forEach(f => f())
export function avisar(texto: string, desfazer?: () => void) { aviso = { texto, desfazer, n: ++conta }; clearTimeout(timer); timer = setTimeout(() => { aviso = null; toca() }, desfazer ? 6000 : 3200); toca() }
/** o aviso some deslizando para o lado */
let aX = 0
const deslizaFora = { onPointerDown: (x: PointerEvent) => { aX = x.clientX }, onPointerMove: (x: PointerEvent) => { if (aX) (x.currentTarget as HTMLElement).style.translate = `${x.clientX - aX}px` }, onPointerUp: (x: PointerEvent) => { const d = x.clientX - aX; aX = 0; (x.currentTarget as HTMLElement).style.translate = ''; if (Math.abs(d) > 70) { aviso = null; toca() } }, onPointerCancel: (x: PointerEvent) => { aX = 0; (x.currentTarget as HTMLElement).style.translate = '' } }
export function Avisos() {
  const a = useSyncExternalStore(f => { fs.add(f); return () => { fs.delete(f) } }, () => aviso)
  // com uma janela aberta, o aviso sobe para a camada dela: antes ficava escondido atrás
  const r = useRef<HTMLDivElement>(null)
  useEffect(() => { const x = r.current; if (!x?.showPopover) return; if (x.hasAttribute('popover')) { if (x.matches(':popover-open')) x.hidePopover(); x.removeAttribute('popover') } if (a && document.querySelector('dialog[open]')) { x.setAttribute('popover', 'manual'); x.showPopover() } }, [a])
  return <div ref={r} className="avisos" role="status" aria-live="polite">{a && <div key={a.n} {...deslizaFora}><span>{a.texto}</span>{a.desfazer && <button type="button" onClick={() => { a.desfazer!(); aviso = null; toca() }}>Desfazer</button>}</div>}</div>
}
