import { ALargeSmall, Check, ChevronRight, FileDown, Headphones, Lock } from 'lucide-react'
import { useState } from 'react'
import { LETRAS, Nota } from './Topico'
import { LinhaQuestao } from './Prova'
import { TOPICOS, useNotas } from '../lib/conteudo'
import { hoje } from '../lib/datas'
import { marcar, mudar, useEstado } from '../lib/estado'
import { imprimir } from '../lib/nativo'
import { acharQuestao, APOSTILA, APOSTILAS, capituloLido, trancada, usePassos, useProvas, useTextos, type Apostila as TApostila, type Capitulo } from '../lib/provas'
import { ir, trocar } from '../lib/rota'
import { linha, Texto } from '../lib/texto'
import { ouvir, temVoz, trechosDe } from '../lib/voz'
import { BotaoDuvida, Grifavel } from '../pecas/Caderno'
import { Exercicios } from '../pecas/Exercicios'
import { Barra, Poucos, Secao, Titulo, Vazio } from '../pecas/Ui'

/** a lista de apostilas de uma parte dos estudos */
export function ListaApostilas({ parte }: { parte: string }) {
  const e = useEstado()
  return <Poucos nome="apostilas" n={6} classe="apostilas" itens={APOSTILAS.filter(a => a.parte === parte).map(a => { const lidos = a.capitulos.filter(c => capituloLido(e, a, c)).length; return <li key={a.id}><button type="button" className="apostila-cartao" onClick={() => ir(`apostila/${a.id}`)}><span><b>{a.nome}</b><small>{a.resumo}</small><small className="apostila-info">{lidos ? `${lidos} de ${a.capitulos.length} capítulos` : `${a.capitulos.length} capítulos`} · {a.min} min</small>{lidos > 0 && <Barra v={lidos} total={a.capitulos.length} nome={`Lido de ${a.nome}`} />}</span><ChevronRight size={19} aria-hidden="true" /></button></li> })} />
}
export function Apostila({ id, cap }: { id: string; cap?: string }) {
  const a = APOSTILA.get(id), i = a?.capitulos.findIndex(c => c.id === cap) ?? -1
  if (!a) return <Vazio acao={<button type="button" className="botao" onClick={() => ir('ita/apostilas')}>Ver as apostilas</button>}>Esta apostila não existe mais no conteúdo.</Vazio>
  return i < 0 ? <Capa a={a} /> : <Lendo key={cap} a={a} i={i} />
}
function Capa({ a }: { a: TApostila }) {
  const e = useEstado(), [inteira, setI] = useState(false), falta = a.capitulos.find(c => !capituloLido(e, a, c)), lidos = a.capitulos.filter(c => capituloLido(e, a, c)).length
  if (inteira) return <Inteira a={a} sair={() => setI(false)} />
  return <><Titulo volta={a.parte === 'ita' ? 'ita/apostilas' : 'estudos'} sub={`${a.capitulos.length} capítulos · ${a.min} min de leitura`}>{a.nome}</Titulo><p className="frase">{a.resumo}</p>
    <button type="button" className="botao cheio" onClick={() => ir(`apostila/${a.id}/${(falta ?? a.capitulos[0]).id}`)}>{!lidos ? 'Começar a ler' : falta ? `Continuar: ${falta.nome}` : 'Ler de novo'}</button>
    <Secao titulo="Índice" acao={<button type="button" className="texto-botao" onClick={() => { setI(true); scrollTo(0, 0) }}><FileDown size={18} />Tudo em PDF</button>}><Barra v={lidos} total={a.capitulos.length} nome="Capítulos lidos" /><ul className="questoes">{a.capitulos.map((c, i) => { const ok = capituloLido(e, a, c); return <li key={c.id}><button type="button" className="questao-linha" onClick={() => ir(`apostila/${a.id}/${c.id}`)}><span className={`questao-n${ok ? ' ok' : ''}`}>{ok ? <Check size={17} aria-hidden="true" /> : i + 1}</span><span><b>{c.nome}</b>{c.junta && <small>teoria e exercícios</small>}</span><ChevronRight size={18} aria-hidden="true" /></button></li> })}</ul></Secao>
    <DeProva a={a} /></>
}
/** as questões antigas do assunto; as de simulado ficam fechadas até ele ser feito */
function DeProva({ a }: { a: TApostila }) {
  const ps = useProvas(), e = useEstado(); if (!ps || !a.provas?.length) return null
  const xs = a.provas.flatMap(q => acharQuestao(ps, q) ?? []), livres = xs.filter(x => !trancada(e, x.prova, ps[x.prova])), presas = xs.length - livres.length
  return <Secao titulo="Já caiu na prova">{livres.length > 0 && <Poucos nome="questões" classe="questoes" n={5} itens={livres.map(x => <LinhaQuestao key={x.id} x={x} comProva />)} />}{presas > 0 && <p className="nota-p porta"><Lock size={17} aria-hidden="true" />{presas === 1 ? 'Mais 1 questão está guardada' : `Mais ${presas} questões estão guardadas`} para os simulados.</p>}</Secao>
}
const useLetra = () => () => mudar(x => { x.config.letra = LETRAS[(LETRAS.indexOf(x.config.letra) + 1) % LETRAS.length] ?? 1 })
const Topicos = ({ c, cada }: { c: Capitulo; cada: (t: string) => React.ReactNode }) => <>{c.junta && c.topicos.filter(t => TOPICOS.has(t)).map(cada)}</>
function Lendo({ a, i }: { a: TApostila; i: number }) {
  const e = useEstado(), c = a.capitulos[i], textos = useTextos(a.parte), notas = useNotas(a.parte), letra = useLetra(), md = textos?.[`${a.id}/${c.id}`], prox = a.capitulos[i + 1] as Capitulo | undefined, ok = capituloLido(e, a, c)
  const seguir = () => { if (!ok) marcar(`apostila:${a.id}/${c.id}`, hoje()); if (prox) trocar(`apostila/${a.id}/${prox.id}`); else trocar(`apostila/${a.id}`); scrollTo(0, 0) }
  // vai até o fim da apostila: no ônibus, com a tela apagada, não dá para tocar em "próximo". Os exercícios ficam para ler
  const falar = () => ouvir(a.nome, a.capitulos.map(x => ({ nome: x.nome, ir: `apostila/${a.id}/${x.id}`, trechos: [`${x.nome}.`, ...trechosDe(textos?.[`${a.id}/${x.id}`] ?? ''), ...(x.junta ? x.topicos.flatMap(t => trechosDe(notas?.[t] ?? '')) : [])] })), i, f => { const k = f.ir.replace(/^apostila\//, 'apostila:'); mudar(y => { y.checks[k] ??= hoje() }) })
  return <article className="topico" style={{ ['--letra' as string]: e.config.letra }}><Titulo volta={`apostila/${a.id}`} sub={`${a.nome} · capítulo ${i + 1} de ${a.capitulos.length}`} acao={<button type="button" className="icone" onClick={letra} aria-label="Mudar o tamanho da letra"><ALargeSmall size={24} /></button>}>{c.nome}</Titulo>
    {textos && temVoz() && <button type="button" className="botao-2" onClick={falar}><Headphones size={18} />Ouvir a partir daqui</button>}
    <Grifavel onde={`apostila/${a.id}/${c.id}`} cartao={c.topicos.find(t => TOPICOS.has(t))}><div className="pilha">
    {md === undefined ? <p className="nota-p">Abrindo o capítulo…</p> : <section className="secao"><Nota md={md} corrida /></section>}
    {md !== undefined && <Topicos c={c} cada={t => { const o = TOPICOS.get(t)!; return <div key={t} className="pilha">{notas?.[t] && <Secao titulo="Teoria"><Nota md={notas[t]} corrida /></Secao>}{o.t.exercicios.length > 0 && <Secao titulo="Exercícios"><Exercicios o={o} /></Secao>}</div> }} />}
    </div></Grifavel><BotaoDuvida onde={`apostila/${a.id}/${c.id}`} />
    <button type="button" className="botao cheio" onClick={seguir}>{prox ? `Próximo: ${prox.nome}` : 'Terminar a apostila'}</button>
    <div className="linha-botoes">{i > 0 && <button type="button" className="texto-botao" onClick={() => { trocar(`apostila/${a.id}/${a.capitulos[i - 1].id}`); scrollTo(0, 0) }}>Capítulo anterior</button>}{ok && <button type="button" className="texto-botao" onClick={() => marcar(`apostila:${a.id}/${c.id}`, hoje())}>Marcar como não lido</button>}</div></article>
}
/** Tudo corrido: para ler de uma vez, imprimir ou salvar em PDF. */
function Inteira({ a, sair }: { a: TApostila; sair: () => void }) {
  const e = useEstado(), textos = useTextos(a.parte), notas = useNotas(a.parte), passos = usePassos(a.parte), letra = useLetra(), pronto = textos && notas
  return <div className="leitura" style={{ ['--letra' as string]: e.config.letra }}><div className="leitura-topo"><button type="button" className="botao-2" onClick={sair}>Voltar</button><button type="button" className="icone" onClick={letra} aria-label="Mudar o tamanho da letra"><ALargeSmall size={24} /></button><button type="button" className="botao" disabled={!pronto} onClick={() => imprimir(a.nome)}>Salvar em PDF</button></div><h1>{a.nome}</h1><p className="frase">{a.resumo}</p>
    {!pronto ? <p className="nota-p">Abrindo a apostila…</p> : <><ol className="apostila-indice">{a.capitulos.map(c => <li key={c.id}>{c.nome}</li>)}</ol>{a.capitulos.map((c, i) => <section key={c.id} className="nota capitulo"><h2>{i + 1}. {c.nome}</h2><Nota md={textos[`${a.id}/${c.id}`] ?? ''} corrida />
      <Topicos c={c} cada={t => { const o = TOPICOS.get(t)!; return <div key={t} className="nota">{notas[t] && <Nota md={notas[t]} corrida />}{o.t.exercicios.length > 0 && <><h3>Exercícios</h3><ol className="apostila-ex">{o.t.exercicios.map(x => <li key={x.id}><p>{linha(x.p)}</p>{x.r && <p><b>Resposta:</b> {linha(x.r)}</p>}{passos?.[x.id] && <Texto md={passos[x.id]} />}</li>)}</ol></>}</div> }} /></section>)}</>}</div>
}
