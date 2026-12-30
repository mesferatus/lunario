import { CalendarPlus, Plus, Send, X } from 'lucide-react'
import { useState } from 'react'
import { MODELOS } from '../dados/listas'
import { hoje } from '../lib/datas'
import { mudar, novoId, useEstado } from '../lib/estado'
import { mandarTexto } from '../lib/nativo'
import { ir } from '../lib/rota'
import type { Lista } from '../lib/tipos'
import { Microfone } from '../pecas/Microfone'
import { avisar, Barra, Folha, Marca, MenuMais, Secao, segurar, Titulo, Vazio } from '../pecas/Ui'

/** "arroz, feijão e leite" vira três itens */
export const partir = (t: string) => t.split(/[,;\n]| e (?=[^,]*$)/).map(x => x.trim()).filter(Boolean).map(x => x[0].toUpperCase() + x.slice(1))
export const partirDigitado = (t: string) => /[,;\n]/.test(t) ? partir(t) : [t.trim()].filter(Boolean)
const nova = (nome: string, itens: string[] = []) => { const id = novoId(); mudar(e => { e.listas.push({ id, nome, itens: itens.map(t => ({ id: novoId(), t })) }) }); ir(`listas/${id}`) }

function Uma({ l }: { l: Lista }) {
  const h = hoje(), [t, setT] = useState(''), [ren, setR] = useState(false), n = l.itens.filter(x => x.feito).length, muda = (f: (x: Lista) => void) => mudar(e => { const x = e.listas.find(y => y.id === l.id); if (x) f(x) })
  const somar = (xs: string[]) => { const ha = new Set(l.itens.map(x => x.t.toLowerCase())), bons = xs.filter(x => !ha.has(x.toLowerCase())); if (!bons.length) { if (xs.length) avisar(xs.length > 1 ? 'Já estão na lista.' : 'Já está na lista.'); return } muda(x => { x.itens.push(...bons.map(y => ({ id: novoId(), t: y }))) }) }
  const troca = (f: (x: Lista) => void, texto: string) => { const antes = l.itens; muda(f); avisar(texto, () => muda(x => { x.itens = antes })) }
  const linha = (x: Lista['itens'][number]) => <li key={x.id} className={x.feito ? 'feito' : undefined}><Marca nome={x.t} feito={!!x.feito} aoMudar={() => muda(y => { const z = y.itens.find(w => w.id === x.id)!; if (z.feito) delete z.feito; else z.feito = h })} /><span className="item-texto">{x.t}</span><button type="button" className="icone" aria-label={`Tirar ${x.t}`} onClick={() => troca(y => { y.itens = y.itens.filter(w => w.id !== x.id) }, `${x.t} saiu da lista.`)}><X size={18} /></button></li>
  const apagar = () => { mudar(e => { e.listas = e.listas.filter(x => x.id !== l.id) }); ir('listas'); avisar(`${l.nome} apagada.`, () => mudar(e => { e.listas.push(l) })) }
  return <><Titulo volta="listas" sub={l.itens.length ? `${n} de ${l.itens.length}` : 'Lista vazia'} acao={<MenuMais><button type="button" onClick={() => setR(true)}>Mudar o nome</button><button type="button" disabled={!n} onClick={() => troca(x => { for (const y of x.itens) delete y.feito }, 'Tudo desmarcado, pronta para usar de novo.')}>Desmarcar tudo</button><button type="button" disabled={!n} onClick={() => troca(x => { x.itens = x.itens.filter(y => !y.feito) }, 'Os marcados saíram.')}>Tirar os marcados</button><button type="button" onClick={apagar}>Apagar a lista</button></MenuMais>}>{l.nome}</Titulo>
    {l.itens.length > 0 && <Barra v={n} total={l.itens.length} nome="Quanto da lista" />}
    <Secao titulo="Itens"><form className="rapida" onSubmit={x => { x.preventDefault(); somar(partirDigitado(t)); setT('') }}><input value={t} onChange={x => setT(x.target.value)} aria-label="Novo item" placeholder="Arroz, feijão, leite" enterKeyHint="done" /><Microfone dica="Diga os itens da lista" aoTexto={x => somar(partir(x))} /><button className="botao" aria-label="Adicionar"><Plus size={22} /></button></form>
      {l.itens.length ? <ul className="itens">{[...l.itens.filter(x => !x.feito), ...l.itens.filter(x => x.feito)].map(linha)}</ul> : <Vazio>Escreva o primeiro item. Vírgula separa vários de uma vez.</Vazio>}</Secao>
    {n > 0 && n === l.itens.length && <p className="nota-p" role="status">Tudo marcado. Em “Mais opções” dá para desmarcar e usar de novo.</p>}
    <div className="par"><button type="button" className="botao-2" onClick={() => { mudar(e => { e.pendencias.push({ id: novoId(), texto: `Lista: ${l.nome}`, data: h, lista: l.id }) }); avisar('Está nas pendências de hoje.') }}><CalendarPlus size={18} />Pôr em hoje</button><button type="button" className="botao-2" disabled={!l.itens.length} onClick={() => void mandarTexto(l.nome, [`${l.nome}`, ...l.itens.map(x => `${x.feito ? '✓' : '•'} ${x.t}`)].join('\n')).then(r => { if (r === 'copiado') avisar('Lista copiada.') })}><Send size={18} />Mandar</button></div>
    {ren && <Folha titulo="Nome da lista" aoFechar={() => setR(false)}><form onSubmit={x => { x.preventDefault(); const v = String(new FormData(x.currentTarget).get('nome')).trim(); if (v) muda(y => { y.nome = v }); setR(false) }}><input name="nome" autoFocus aria-label="Nome da lista" defaultValue={l.nome} maxLength={40} /><button className="botao cheio">Guardar</button></form></Folha>}</>
}
export function Listas({ id }: { id?: string }) {
  const e = useEstado(), l = e.listas.find(x => x.id === id), [nome, setN] = useState('')
  if (l) return <Uma key={l.id} l={l} />
  return <><Titulo sub="Marque, desmarque e use de novo.">Listas</Titulo>
    <form className="rapida" onSubmit={x => { x.preventDefault(); if (nome.trim()) nova(nome.trim()) }}><input value={nome} onChange={x => setN(x.target.value)} aria-label="Nome da nova lista" placeholder="Presentes, farmácia, festa" maxLength={40} enterKeyHint="done" /><button className="botao" aria-label="Criar lista"><Plus size={22} /></button></form>
    {e.listas.length > 0 && <ul className="listas">{e.listas.map(x => { const n = x.itens.filter(y => y.feito).length; return <li key={x.id} {...segurar(x.nome, () => [{ nome: 'Apagar', perigo: true, faz: () => { mudar(y => { y.listas = y.listas.filter(z => z.id !== x.id) }); avisar(`${x.nome} apagada.`, () => mudar(y => { y.listas.push(x) })) } }])}><button type="button" className="cartaz" onClick={() => ir(`listas/${x.id}`)}><b>{x.nome}</b><small>{x.itens.length ? n === x.itens.length ? 'Tudo marcado' : `${n} de ${x.itens.length}` : 'Vazia'}</small><Barra v={n} total={x.itens.length || 1} nome={`Quanto de ${x.nome}`} /></button></li> })}</ul>}
    <Secao titulo="Começar de uma pronta"><ul className="itens modelos">{MODELOS.map(m => <li key={m.id}><span className="item-texto">{m.nome}<small>{m.quando}, {m.itens.length} itens</small></span><button type="button" className="botao-2" aria-label={`Usar ${m.nome}`} onClick={() => nova(m.nome, m.itens)}><Plus size={17} />Usar</button></li>)}</ul></Secao></>
}
