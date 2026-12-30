import { useEffect, useState } from 'react'

/** Código com cor e botão de copiar. */
export function Codigo({ texto, ling }: { texto: string; ling: string }) {
  const [copiado, setC] = useState(false)
  const [html, setH] = useState<string | null>(null)
  // as cores vêm num pedaço à parte: quem não abre aula de código não carrega nada disso
  useEffect(() => { let vivo = true; setH(null); if (ling) void import('./cores').then(c => { if (vivo) setH(c.colorir(texto, ling)) }, () => { /* fica sem cor */ }); return () => { vivo = false } }, [texto, ling])
  const copiar = async () => { try { await navigator.clipboard.writeText(texto); setC(true); setTimeout(() => setC(false), 1600) } catch { /* sem permissão: dá para selecionar o texto */ } }
  return <div className="codigo"><div className="codigo-topo"><span>{ling || 'texto'}</span><button type="button" onClick={() => void copiar()}>{copiado ? 'Copiado' : 'Copiar'}</button></div>
    <pre tabIndex={0}>{html ? <code dangerouslySetInnerHTML={{ __html: html }} /> : <code>{texto}</code>}</pre></div>
}
