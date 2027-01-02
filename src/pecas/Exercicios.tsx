import { Check, ChevronDown, Plus, Trash2, X } from 'lucide-react'
import { useState } from 'react'
import type { Exerc, Onde } from '../lib/conteudo'
import { usePassos } from '../lib/provas'
import { linha, Texto } from '../lib/texto'
import { mudar, novoId, useEstado } from '../lib/estado'
import { responder } from '../lib/revisao'
import { hoje, mais } from '../lib/datas'
import { apagarFoto } from '../lib/fotos'
import { linkVideo } from './Video'
import { BotaoFoto, Foto } from './Fotos'
import { avisar } from './Ui'

function Um({ x, n, o, passos, aberto, aoAbrir }: { x: Exerc; n: number; o: Onde; passos?: string; aberto: boolean; aoAbrir: () => void }) {
  const e = useEstado(), r = e.respostas[x.id], [ver, setV] = useState(r?.ok !== undefined)
  const dizer = (ok: boolean) => {
    mudar(y => {
      y.respostas[x.id] = { ...y.respostas[x.id], ok }
      if (ok) { if (y.revisao[x.id]) responder(y, x.id, true, hoje(), false) } else responder(y, x.id, false, hoje(), false)
      if (!ok && o.p.id === 'ita' && !y.erros.some(z => z.origem === x.id && !z.refeito)) y.erros.push({ id: novoId(), questao: x.p, tema: o.m.nome, motivo: 'teoria', resolucao: x.r ? `Resposta: ${x.r}` : '', criado: hoje(), volta: mais(hoje(), 7), origem: x.id })
    })
    if (!ok) avisar(o.p.id === 'ita' ? 'Foi para o caderno de erros. Volta em 7 dias.' : 'Tudo bem. Ele volta amanhã na revisão.')
  }
  const estado = r?.ok === true ? 'acertou' : r?.ok === false ? 'errou, volta na revisão' : r?.texto || r?.foto ? 'começado' : ''
  // o exercício fechado mostra o enunciado inteiro: dá para escolher qual fazer sem abrir nada
  return <li className={`exercicio${aberto ? ' aberto' : ''}`}>
    <button type="button" className="ex-topo" aria-expanded={aberto} onClick={aoAbrir}><span className={`num${r?.ok !== undefined ? ' ok' : ''}`}>{r?.ok === true ? <Check size={15} aria-hidden="true" /> : r?.ok === false ? <X size={15} aria-hidden="true" /> : n}</span><span>{linha(x.p)}{estado && <small>{estado[0].toUpperCase() + estado.slice(1)}</small>}</span><ChevronDown size={18} aria-hidden="true" /></button>
    {aberto && <>
    <textarea rows={2} aria-label={`Sua resposta ao exercício ${n}`} placeholder="Sua resposta" defaultValue={r?.texto} onBlur={y => { const t = y.target.value; if (t !== (r?.texto ?? '')) mudar(z => { z.respostas[x.id] = { ...z.respostas[x.id], texto: t } }) }} />
    {ver && <>
      <div className="resposta">{x.r ? <><small>Resposta</small><b>{linha(x.r)}</b></> : <span>Este exercício é de fazer. Confira você, com calma, se chegou lá.</span>}</div>
      {passos && <details className="dobra passos"><summary>Ver passo a passo</summary><Texto md={passos} /></details>}
      <div className="par"><button type="button" className="botao-2" aria-pressed={r?.ok === false} onClick={() => dizer(false)}>Errei</button><button type="button" className="botao-2" aria-pressed={r?.ok === true} onClick={() => dizer(true)}>Acertei</button></div></>}
    <div className="linha-botoes">{!ver && <button type="button" className="botao-2" onClick={() => setV(true)}>{x.r ? 'Ver a resposta' : 'Terminei'}</button>}{r?.foto ? <Foto id={r.foto} nome="Minha conta" aoTirar={() => { void apagarFoto(r.foto!); mudar(y => { delete y.respostas[x.id].foto }) }} /> : <BotaoFoto nome="Foto da conta" aoGuardar={f => mudar(y => { y.respostas[x.id] = { ...y.respostas[x.id], foto: f } })} />}</div>
    {x.corr && <p className="nota-p">Correções: {x.corr.map((v, i) => <a key={v.id} href={linkVideo(v.id)} target="_blank" rel="noopener noreferrer">{i ? ' · ' : ''}vídeo {i + 1}</a>)}</p>}</>}
  </li>
}
export function Exercicios({ o }: { o: Onde }) {
  const e = useEstado(), meus = e.meusEx[o.t.id] ?? [], passos = usePassos(o.p.id), [novo, setN] = useState(false), [aberto, setA] = useState<string | undefined>(() => (o.t.exercicios.find(x => e.respostas[x.id]?.ok === undefined) ?? o.t.exercicios[0])?.id)
  const muda = (id: string, f: (m: (typeof meus)[number]) => void) => mudar(x => { const m = x.meusEx[o.t.id]?.find(y => y.id === id); if (m) f(m) })
  return <><ol className="exercicios">{o.t.exercicios.map((x, i) => <Um key={x.id} x={x} n={i + 1} o={o} passos={passos?.[x.id]} aberto={aberto === x.id} aoAbrir={() => setA(a => a === x.id ? undefined : x.id)} />)}</ol>
    {meus.map(m => <div key={m.id} className="exercicio meu"><p>{m.p}</p><textarea rows={2} aria-label="Resolução" placeholder="Resolução" defaultValue={m.r} onBlur={y => muda(m.id, z => { z.r = y.target.value })} />
      <div className="linha-botoes">{m.foto ? <Foto id={m.foto} nome="Foto do caderno" aoTirar={() => { void apagarFoto(m.foto!); muda(m.id, z => { delete z.foto }) }} /> : <BotaoFoto nome="Foto do caderno" aoGuardar={f => muda(m.id, z => { z.foto = f })} />}
        <button type="button" className="icone" aria-label="Apagar exercício" onClick={() => { const antes = m; mudar(x => { x.meusEx[o.t.id] = x.meusEx[o.t.id].filter(y => y.id !== m.id) }); avisar('Exercício apagado', () => mudar(x => { x.meusEx[o.t.id].push(antes) })) }}><Trash2 size={18} /></button></div></div>)}
    {novo ? <form className="exercicio meu" onSubmit={x => { x.preventDefault(); const p = String(new FormData(x.currentTarget).get('p')).trim(); if (p) mudar(y => { (y.meusEx[o.t.id] ??= []).push({ id: novoId(), p, r: '' }) }); setN(false) }}><textarea name="p" rows={2} autoFocus required aria-label="Enunciado" placeholder="Enunciado" /><button className="botao">Guardar exercício</button></form>
      : <button type="button" className="texto-botao" onClick={() => setN(true)}><Plus size={18} />Criar um exercício meu</button>}</>
}
