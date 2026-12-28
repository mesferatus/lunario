import { Check as Visto, ChevronLeft, X } from 'lucide-react'
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react'
import { ir, voltar } from '../lib/rota'
import { vibrar } from '../lib/nativo'
import { tocar } from '../lib/som'

/** Check em forma de lua: vazio é lua nova, feito é lua cheia. */
export function Marca({ feito, aoMudar, nome, pequeno }: { feito: boolean; aoMudar: () => void; nome: string; pequeno?: boolean }) {
  return <button type="button" role="checkbox" aria-checked={feito} aria-label={nome} className={`marca${pequeno ? ' marca-p' : ''}`} onClick={x => { x.stopPropagation(); vibrar(); tocar(feito ? 'desfeito' : 'feito'); aoMudar() }}><span><Visto size={pequeno ? 13 : 17} strokeWidth={3} /></span></button>
}
export function Folha({ titulo, aoFechar, children, larga }: { titulo: string; aoFechar: () => void; children: ReactNode; larga?: boolean }) {
  const r = useRef<HTMLDialogElement>(null), f = useRef(aoFechar); f.current = aoFechar
  useEffect(() => { const d = r.current!; if (!d.open) d.showModal(); return () => d.close() }, [])
  return <dialog ref={r} className={`folha${larga ? ' folha-larga' : ''}`} aria-label={titulo} onCancel={x => { x.preventDefault(); f.current() }} onClick={x => { if (x.target === r.current) f.current() }}>
    <div className="folha-dentro"><header><h2>{titulo}</h2><button type="button" className="icone" onClick={() => f.current()} aria-label="Fechar"><X size={22} /></button></header>{children}</div>
  </dialog>
}
export const Titulo = ({ children, sub, acao, volta }: { children: ReactNode; sub?: ReactNode; acao?: ReactNode; volta?: string }) => <header className="titulo">
  {volta && <button type="button" className="icone" aria-label="Voltar" onClick={() => voltar(volta)}><ChevronLeft size={24} /></button>}
  <div><h1>{children}</h1>{sub && <p>{sub}</p>}</div>{acao}
</header>
export const Secao = ({ titulo, acao, children, id }: { titulo: string; acao?: ReactNode; children: ReactNode; id?: string }) => <section className="secao" id={id}><header><h2>{titulo}</h2>{acao}</header>{children}</section>
export function Abas({ itens, atual, aoMudar, nome }: { itens: [string, string][]; atual: string; aoMudar: (k: string) => void; nome: string }) {
  return <div className={itens.length < 5 && itens.map(i => i[1]).join('').length < 37 ? 'abas seg' : 'abas'} role="group" aria-label={nome}>{itens.map(([k, n]) => <button type="button" key={k} aria-pressed={k === atual} onClick={() => aoMudar(k)}>{n}</button>)}</div>
}
export const AbasEstudo = ({ atual }: { atual: string }) => <Abas nome="Partes dos estudos" atual={atual} aoMudar={ir} itens={[['estudos', 'Cursos'], ['ita', 'ITA'], ['faculdade', 'Faculdade']]} />
export const Chave = ({ nome, sub, on, aoMudar }: { nome: string; sub?: string; on: boolean; aoMudar: (v: boolean) => void }) => <label className="chave"><span>{nome}{sub && <small>{sub}</small>}</span><input type="checkbox" role="switch" checked={on} onChange={x => aoMudar(x.target.checked)} /></label>
export const Campo = ({ nome, children, sub }: { nome: string; children: ReactNode; sub?: string }) => <label className="campo"><span>{nome}</span>{children}{sub && <small>{sub}</small>}</label>
export const Barra = ({ v, total, nome }: { v: number; total: number; nome: string }) => <div className="barra" role="progressbar" aria-label={nome} aria-valuemin={0} aria-valuemax={total} aria-valuenow={v}><span style={{ width: `${total ? v / total * 100 : 0}%` }} /></div>
export const Vazio = ({ children, acao }: { children: ReactNode; acao?: ReactNode }) => <div className="vazio"><p>{children}</p>{acao}</div>
export const Atalho = ({ para, children }: { para: string; children: ReactNode }) => <button type="button" className="texto-botao" onClick={() => ir(para)}>{children}</button>

/** número com vírgula, como se escreve em português */
export const numero = (s: string) => { const n = parseFloat(s.replace(/\s/g, '').replace(',', '.')); return Number.isFinite(n) && n >= 0 ? n : undefined }
export const mostra = (n?: number, casas = 1) => n === undefined ? '' : n.toLocaleString('pt-BR', { maximumFractionDigits: casas })
export function CampoNumero({ valor, aoMudar, nome, sufixo, passo, compacto }: { valor?: number; aoMudar: (n?: number) => void; nome: string; sufixo?: string; passo?: string; compacto?: boolean }) {
  return <span className={`numero${compacto ? ' numero-p' : ''}`}><input key={valor ?? 'vazio'} type="text" inputMode="decimal" aria-label={nome} placeholder={passo} defaultValue={mostra(valor, 2)} onBlur={x => { const n = numero(x.target.value); if (n !== valor) aoMudar(n) }} onKeyDown={x => { if (x.key === 'Enter') x.currentTarget.blur() }} />{sufixo && <i>{sufixo}</i>}</span>
}

// ---------- avisos curtos no pé da tela ----------
let aviso: { texto: string; desfazer?: () => void; n: number } | null = null, conta = 0, timer: ReturnType<typeof setTimeout> | undefined
const fs = new Set<() => void>(), toca = () => fs.forEach(f => f())
export function avisar(texto: string, desfazer?: () => void) { aviso = { texto, desfazer, n: ++conta }; clearTimeout(timer); timer = setTimeout(() => { aviso = null; toca() }, desfazer ? 6000 : 3200); toca() }
export function Avisos() {
  const a = useSyncExternalStore(f => { fs.add(f); return () => { fs.delete(f) } }, () => aviso)
  return <div className="avisos" role="status" aria-live="polite">{a && <div key={a.n}><span>{a.texto}</span>{a.desfazer && <button type="button" onClick={() => { a.desfazer!(); aviso = null; toca() }}>Desfazer</button>}</div>}</div>
}
