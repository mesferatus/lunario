import { Bold, Highlighter, List } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { mudar, useEstado } from '../lib/estado'
import { apagarFoto } from '../lib/fotos'
import { Microfone, somar } from './Microfone'
import { BotaoFoto, Foto } from './Fotos'

const PODE = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'UL', 'OL', 'LI', 'BR', 'DIV', 'P', 'MARK'])
/** Só deixa passar o que a barra de botões cria: nada colado de fora traz estilo ou código. */
export function limpar(html: string): string {
  const d = new DOMParser().parseFromString(html, 'text/html')
  const anda = (n: Node): string => [...n.childNodes].map(c => {
    if (c.nodeType === 3) return (c.textContent ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    if (c.nodeType !== 1) return ''
    const el = c as HTMLElement
    if (['SCRIPT', 'STYLE', 'TEMPLATE', 'IFRAME'].includes(el.tagName)) return ''
    const t = el.tagName === 'SPAN' && el.style.backgroundColor && el.style.backgroundColor !== 'transparent' ? 'MARK' : el.tagName, dentro = anda(el)
    return t === 'BR' ? '<br>' : PODE.has(t) ? `<${t.toLowerCase()}>${dentro}</${t.toLowerCase()}>` : dentro
  }).join('')
  return anda(d.body)
}

/** Texto livre com negrito, lista e marca-texto. Salva sozinho. */
export function Anotar({ id, dica = 'Escreva do seu jeito…' }: { id: string; dica?: string }) {
  const e = useEstado(), n = e.notas[id], r = useRef<HTMLDivElement>(null), [salvo, setS] = useState(false), espera = useRef<ReturnType<typeof setTimeout>>()
  const guardar = () => { clearTimeout(espera.current); const el = r.current; if (!el) return; const html = el.textContent?.trim() ? limpar(el.innerHTML) : ''; mudar(x => { const a = x.notas[id]; if (a) a.html = html; else if (html) x.notas[id] = { html, fotos: [] } }); setS(true) }
  const g = useRef(guardar); g.current = guardar
  useEffect(() => { const el = r.current!; el.innerHTML = limpar(n?.html ?? ''); return () => { if (espera.current) { clearTimeout(espera.current); const html = el.textContent?.trim() ? limpar(el.innerHTML) : ''; mudar(x => { const a = x.notas[id]; if (a) a.html = html; else if (html) x.notas[id] = { html, fotos: [] } }) } } }, [id]) // eslint-disable-line react-hooks/exhaustive-deps
  const faz = (c: string, v?: string) => { r.current?.focus(); document.execCommand('styleWithCSS', false, 'true'); document.execCommand(c, false, v); g.current() }
  const marcarTexto = () => { const s = getSelection(), dentro = s?.anchorNode?.parentElement?.closest('mark, span[style*="background"]'); faz('hiliteColor', dentro ? 'transparent' : '#ffe27a') }
  return <div className="anotar">
    <div className="anotar-barra" role="toolbar" aria-label="Formatação" onPointerDown={x => x.preventDefault()}>
      <button type="button" className="icone" aria-label="Negrito" onClick={() => { r.current?.focus(); document.execCommand('styleWithCSS', false, 'false'); document.execCommand('bold'); g.current() }}><Bold size={19} /></button>
      <button type="button" className="icone" aria-label="Lista" onClick={() => faz('insertUnorderedList')}><List size={19} /></button>
      <button type="button" className="icone" aria-label="Marca-texto" onClick={marcarTexto}><Highlighter size={19} /></button>
      <Microfone longo aoTexto={t => { const el = r.current!, antes = el.innerText.trim(); el.focus(); getSelection()?.selectAllChildren(el); getSelection()?.collapseToEnd(); document.execCommand('insertText', false, `${antes ? ' ' : ''}${somar('', t)}`) }} />
      <span aria-live="polite">{salvo ? 'salvo' : ''}</span>
    </div>
    <div ref={r} className="anotar-texto" contentEditable role="textbox" aria-multiline="true" aria-label="Minhas anotações" data-dica={dica} suppressContentEditableWarning
      onInput={() => { setS(false); clearTimeout(espera.current); espera.current = setTimeout(() => g.current(), 600) }} onBlur={() => g.current()}
      onPaste={x => { x.preventDefault(); document.execCommand('insertText', false, x.clipboardData.getData('text/plain')) }} />
    <div className="linha-botoes">{n?.fotos.map(f => <Foto key={f} id={f} nome="Foto da anotação" aoTirar={() => { void apagarFoto(f); mudar(x => { const a = x.notas[id]; a.fotos = a.fotos.filter(y => y !== f) }) }} />)}<BotaoFoto aoGuardar={f => mudar(x => { (x.notas[id] ??= { html: '', fotos: [] }).fotos.push(f) })} /></div>
  </div>
}
