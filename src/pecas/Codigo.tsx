import hljs from 'highlight.js/lib/core'
import bash from 'highlight.js/lib/languages/bash'
import css from 'highlight.js/lib/languages/css'
import dockerfile from 'highlight.js/lib/languages/dockerfile'
import http from 'highlight.js/lib/languages/http'
import java from 'highlight.js/lib/languages/java'
import javascript from 'highlight.js/lib/languages/javascript'
import json from 'highlight.js/lib/languages/json'
import powershell from 'highlight.js/lib/languages/powershell'
import python from 'highlight.js/lib/languages/python'
import sql from 'highlight.js/lib/languages/sql'
import xml from 'highlight.js/lib/languages/xml'
import yaml from 'highlight.js/lib/languages/yaml'
import { useMemo, useState } from 'react'

for (const [n, l] of Object.entries({ bash, css, dockerfile, http, java, javascript, json, powershell, python, sql, xml, yaml })) hljs.registerLanguage(n, l)

/** Código com cor e botão de copiar. */
export function Codigo({ texto, ling }: { texto: string; ling: string }) {
  const [copiado, setC] = useState(false)
  const html = useMemo(() => ling && hljs.getLanguage(ling) ? hljs.highlight(texto, { language: ling }).value : null, [texto, ling])
  const copiar = async () => { try { await navigator.clipboard.writeText(texto); setC(true); setTimeout(() => setC(false), 1600) } catch { /* sem permissão: dá para selecionar o texto */ } }
  return <div className="codigo"><div className="codigo-topo"><span>{ling || 'texto'}</span><button type="button" onClick={() => void copiar()}>{copiado ? 'Copiado' : 'Copiar'}</button></div>
    <pre tabIndex={0}>{html ? <code dangerouslySetInnerHTML={{ __html: html }} /> : <code>{texto}</code>}</pre></div>
}
