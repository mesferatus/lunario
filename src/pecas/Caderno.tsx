import { CircleHelp, Highlighter, Layers, X } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { hoje } from '../lib/datas'
import { mudar, novoId, useEstado } from '../lib/estado'
import { BotaoFoto, Foto } from './Fotos'
import { apagarFoto } from '../lib/fotos'
import { Microfone, somar } from './Microfone'
import { avisar, Campo, Folha } from './Ui'

/** acha um trecho dentro de um pedaço da página, mesmo quando ele passa por várias partes do texto */
function acharTrecho(el: Node, texto: string): Range | undefined {
  const nos: [Text, number][] = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let tudo = ''
  for (let n = w.nextNode(); n; n = w.nextNode()) { nos.push([n as Text, tudo.length]); tudo += n.textContent }
  const i = tudo.indexOf(texto); if (i < 0) return
  const lugar = (p: number, fim: boolean) => nos.find(([t, c]) => fim ? p > c && p <= c + t.length : p >= c && p < c + t.length), a = lugar(i, false), b = lugar(i + texto.length, true); if (!a || !b) return
  const r = document.createRange(); r.setStart(a[0], i - a[1]); r.setEnd(b[0], i + texto.length - b[1]); return r
}
const ALTO = Object.fromEntries([...'0123456789+−-=()nixyabcdekmt'].map((c, i) => [c, [...'⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁻⁼⁽⁾ⁿⁱˣʸᵃᵇᶜᵈᵉᵏᵐᵗ'][i]]))
/** o trecho por escrito: expoente, fração e raiz continuam com sentido fora da página */
export function escrever(n: Node): string {
  if (n.nodeType === 3) return n.textContent ?? ''
  const el = n as HTMLElement, dentro = () => [...n.childNodes].map(escrever).join(''), par = (s: string) => /^[\p{L}\d.,]+$/u.test(s) ? s : `(${s})`
  if (el.classList?.contains('so-leitor')) return ''
  if (el.classList?.contains('fracao')) { const [a, b] = [...el.children].filter(x => !x.classList.contains('so-leitor')).map(escrever); return b === undefined ? a ?? '' : `${par(a)}/${par(b)}` }
  if (el.classList?.contains('raiz-q')) return `√${par(dentro().replace(/^√/, ''))}`
  if (el.tagName === 'SUP') { const s = dentro(); return [...s].every(c => ALTO[c]) ? [...s].map(c => ALTO[c]).join('') : `^${par(s)}` }
  if (el.tagName === 'SUB') return `_${par(dentro())}`
  return dentro() + (/^(P|LI|TD|TH|H\d|DIV|BR|TR)$/.test(el.tagName ?? '') ? ' ' : '')
}
type Marcas = { set(k: string, h: unknown): void; delete(k: string): void }
const MAIOR = 700
/** Selecionar um texto aqui dentro oferece grifar, virar dúvida ou virar cartão. */
export function Grifavel({ onde, cartao, children }: { onde: string; /** o tópico que recebe o cartão feito do trecho */ cartao?: string; children: ReactNode }) {
  const e = useEstado(), r = useRef<HTMLDivElement>(null), [sel, setS] = useState(''), bruto = useRef(''), [duvida, setD] = useState(''), [novo, setN] = useState(''), meus = e.grifos.filter(g => g.onde === onde), igual = sel ? meus.find(g => g.texto.includes(sel) || sel.includes(g.texto)) : undefined
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>
    const f = () => { clearTimeout(t); t = setTimeout(() => { const s = getSelection(), x = s && s.rangeCount && !s.isCollapsed ? s.getRangeAt(0) : undefined; if (!x || !r.current?.contains(x.commonAncestorContainer)) return setS(''); bruto.current = x.toString().trim().slice(0, MAIOR); setS(escrever(x.cloneContents()).replace(/\s+/g, ' ').trim().slice(0, MAIOR)) }, 280) }
    document.addEventListener('selectionchange', f); return () => { clearTimeout(t); document.removeEventListener('selectionchange', f) }
  }, [])
  useEffect(() => {
    const H = (globalThis as unknown as { Highlight?: new (...r: Range[]) => unknown }).Highlight, m = (CSS as unknown as { highlights?: Marcas }).highlights, el = r.current; if (!H || !m || !el) return
    const pinta = () => { const xs = meus.flatMap(g => acharTrecho(el, g.bruto ?? g.texto) ?? []); if (xs.length) m.set('grifo', new H(...xs)); else m.delete('grifo') }; pinta()
    // o texto chega depois, quando o arquivo da aula termina de abrir
    const o = new MutationObserver(pinta); o.observe(el, { childList: true, subtree: true }); return () => { o.disconnect(); m.delete('grifo') }
  }, [e.grifos, onde]) // eslint-disable-line react-hooks/exhaustive-deps
  const limpa = () => { getSelection()?.removeAllRanges(); setS('') }
  const grifar = () => {
    if (igual) { mudar(x => { x.grifos = x.grifos.filter(g => g.id !== igual.id) }); avisar('Grifo tirado.', () => mudar(x => { x.grifos.push(igual) })) } else { mudar(x => { x.grifos.push({ id: novoId(), onde, texto: sel, data: hoje(), ...(bruto.current === sel ? {} : { bruto: bruto.current }) }) }); avisar('Grifado. Está também no seu caderno.') }
    limpa()
  }
  return <><div ref={r} className="grifavel">{children}</div>
    {sel.length > 2 && <div className="barra-grifo" role="toolbar" aria-label="Com o trecho escolhido" onPointerDown={x => x.preventDefault()}><button type="button" onClick={grifar}><Highlighter size={19} />{igual ? 'Tirar grifo' : 'Grifar'}</button><button type="button" onClick={() => { setD(sel); limpa() }}><CircleHelp size={19} />Dúvida</button>{cartao && <button type="button" onClick={() => { setN(sel); limpa() }}><Layers size={19} />Cartão</button>}<button type="button" aria-label="Fechar" onClick={limpa}><X size={18} /></button></div>}
    {duvida && <EscreverDuvida onde={onde} ini={`“${duvida}”\n`} aoFechar={() => setD('')} />}
    {novo && cartao && <EscreverCartao topico={cartao} verso={novo} aoFechar={() => setN('')} />}</>
}

export function EscreverDuvida({ onde, id, ini = '', aoFechar }: { onde?: string; /** a que já existe, para mudar */ id?: string; ini?: string; aoFechar: () => void }) {
  const d = useEstado().duvidas.find(x => x.id === id), [t, setT] = useState(d?.texto ?? ini), [foto, setF] = useState(d?.foto)
  const guardar = () => { const texto = t.trim(); mudar(x => { const y = x.duvidas.find(z => z.id === id); if (y) { y.texto = texto; if (foto) y.foto = foto; else delete y.foto } else x.duvidas.push({ id: novoId(), texto, data: hoje(), ...(onde ? { onde } : {}), ...(foto ? { foto } : {}) }) }); aoFechar(); avisar(d ? 'Dúvida corrigida.' : 'Guardada na lista para o professor.') }
  return <Folha titulo={d ? 'Mudar a dúvida' : 'Nova dúvida'} aoFechar={aoFechar}><Campo nome="O que você não entendeu?"><textarea rows={5} autoFocus value={t} placeholder="Por que o sinal muda aqui?" onChange={x => setT(x.target.value)} /></Campo>
    <div className="linha-botoes"><Microfone longo nome="Falar a dúvida" aoTexto={x => setT(y => somar(y, x))} />{foto ? <Foto id={foto} nome="Foto da conta" aoTirar={() => { if (foto !== d?.foto) void apagarFoto(foto); setF(undefined) }} /> : <BotaoFoto nome="Foto da conta" aoGuardar={setF} />}</div>
    <button type="button" className="botao cheio" disabled={!t.trim() && !foto} onClick={guardar}>Guardar</button></Folha>
}
export const BotaoDuvida = ({ onde }: { onde: string }) => { const [a, setA] = useState(false); return <><button type="button" className="texto-botao" onClick={() => setA(true)}><CircleHelp size={18} />Tenho uma dúvida</button>{a && <EscreverDuvida onde={onde} aoFechar={() => setA(false)} />}</> }

export function EscreverCartao({ topico, id, verso = '', aoFechar }: { topico: string; id?: string; verso?: string; aoFechar: () => void }) {
  const c = useEstado().meusCartoes[topico]?.find(x => x.id === id), [f, setF] = useState(c?.f ?? ''), [v, setV] = useState(c?.v ?? verso), pronto = f.trim() && v.trim()
  const guardar = (outro?: boolean) => {
    mudar(e => { const xs = (e.meusCartoes[topico] ??= []), y = xs.find(z => z.id === id); if (y) { y.f = f.trim(); y.v = v.trim() } else xs.push({ id: `meu:${novoId()}`, f: f.trim(), v: v.trim() }) })
    avisar(c ? 'Cartão corrigido.' : 'Cartão criado.'); if (outro) { setF(''); setV('') } else aoFechar()
  }
  const apagar = () => { const r = c!; mudar(e => { e.meusCartoes[topico] = e.meusCartoes[topico].filter(x => x.id !== r.id); delete e.revisao[r.id] }); aoFechar(); avisar('Cartão apagado.', () => mudar(e => { (e.meusCartoes[topico] ??= []).push(r) })) }
  return <Folha titulo={c ? 'Mudar o cartão' : 'Novo cartão'} aoFechar={aoFechar}><Campo nome="Pergunta"><textarea rows={2} autoFocus value={f} onChange={x => setF(x.target.value)} /></Campo><Campo nome="Resposta"><textarea rows={3} value={v} onChange={x => setV(x.target.value)} /></Campo>
    <div className={c ? undefined : 'par'}>{!c && <button type="button" className="botao-2" disabled={!pronto} onClick={() => guardar(true)}>Guardar e fazer outro</button>}<button type="button" className={c ? 'botao cheio' : 'botao'} disabled={!pronto} onClick={() => guardar()}>Guardar</button></div>
    {c && <button type="button" className="texto-botao" onClick={apagar}>Apagar</button>}</Folha>
}
