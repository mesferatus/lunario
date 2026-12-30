import { Check, ChevronDown, ChevronRight, ExternalLink, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { APOSTILAS, acharQuestao, nomeDaQuestao, useProvas, type Achada, type Provas } from '../lib/provas'
import { TOPICOS } from '../lib/conteudo'
import { metaSugerida, questoesPorSemana } from '../lib/caderno'
import { curta, hoje } from '../lib/datas'
import { mudar, novoId, useEstado } from '../lib/estado'
import { telaAcesa } from '../lib/nativo'
import { ir, trocar } from '../lib/rota'
import { tocar } from '../lib/som'
import { linha } from '../lib/texto'
import { livresDe, mapa, minutosPara, respostasDadas, sortearQuestoes, terminarPratica, usePalavras, useTemas, type Palavra, type Situacao, type Tema } from '../lib/temas'
import type { Pratica as TPratica, PraticaAberta } from '../lib/tipos'
import { Barras } from '../pecas/Grafico'
import { Revisao } from '../pecas/Cartoes'
import { Abas, avisar, Barra, Campo, CampoNumero, Chave, Folha, Poucos, Secao, Titulo, Vazio } from '../pecas/Ui'

/** escolhe quantas e sorteia: antes as que nunca fez, depois as que errou */
export function PrepararPratica({ tema, aoFechar }: { tema: Tema; aoFechar: () => void }) {
  const e = useEstado(), ps = useProvas(), [n, setN] = useState('5'), [relogio, setR] = useState(false), livres = ps ? livresDe(e, tema, ps).length : 0, quantas = Math.min(+n, livres)
  const comecar = () => { if (!ps || !quantas) return; mudar(x => { x.praticaAberta = { id: novoId(), nome: tema.nome, tema: tema.id, qs: sortearQuestoes(x, tema, ps, quantas), marcou: {}, comecou: new Date().toISOString(), ...(relogio ? { min: minutosPara(quantas) } : {}) } }); aoFechar(); ir('pratica'); scrollTo(0, 0) }
  return <Folha titulo={tema.nome} aoFechar={aoFechar}><p>Questões de provas antigas, só deste tema. As que você ainda não fez vêm primeiro, depois as que errou.</p>
    <Abas nome="Quantas questões" atual={n} aoMudar={setN} itens={[['5', '5 questões'], ['10', '10 questões']]} />
    <Chave nome="Com relógio" sub={`${minutosPara(quantas || +n)} minutos, no ritmo da prova`} on={relogio} aoMudar={setR} />
    {ps && quantas < +n && <p className="nota-p">{livres ? `Este tema tem ${livres} ${livres === 1 ? 'questão livre' : 'questões livres'}. As outras estão guardadas para os simulados.` : 'As questões deste tema estão guardadas para os simulados.'}</p>}
    {e.praticaAberta && <p className="nota-p">O treino de {e.praticaAberta.nome} que está aberto será trocado por este.</p>}
    <button type="button" className="botao cheio" disabled={!quantas} onClick={comecar}>Começar</button></Folha>
}

/** O que mais cai, onde falta e por onde começar. */
export function Mapa() {
  const e = useEstado(), ts = useTemas(), [ordem, setO] = useState('antes'), [treina, setT] = useState<Tema | null>(null)
  if (!ts) return <p className="nota-p">Abrindo o mapa…</p>
  const xs = mapa(e, ts), respondidas = respostasDadas(e), mat = xs.filter(x => !x.tema.ingles).sort((a, b) => ordem === 'antes' ? b.urgencia - a.urgencia : b.tema.peso - a.tema.peso), ing = xs.filter(x => x.tema.ingles), prim = mat.reduce((a, b) => b.urgencia > a.urgencia ? b : a, mat[0]), feitas = xs.reduce((n, x) => n + x.feitas, 0)
  return <>{e.praticaAberta ? <section className="continuar"><div><p>Treino por tema aberto</p><h2>{e.praticaAberta.nome}</h2><p>{Object.keys(e.praticaAberta.marcou).length} de {e.praticaAberta.qs.length} respondidas</p></div><button type="button" className="botao" onClick={() => ir('pratica')}>Continuar</button></section>
    : prim && <section className="continuar"><div><p>Estude primeiro</p><h2>{prim.tema.nome}</h2><p>{prim.feitas ? `Você acertou ${prim.certas} de ${prim.feitas}` : `Caiu em ${prim.tema.provas} provas e você ainda não treinou`}</p></div><button type="button" className="botao" onClick={() => setT(prim.tema)}>Treinar</button></section>}
    <MetaQuestoes faltam={ts.flatMap(t => t.questoes).filter(q => !respondidas.has(q)).length} />
    <Secao titulo="Mapa da prova"><p className="nota-p">{feitas ? 'A barra mostra o quanto você já domina cada tema, pelas respostas em treinos, simulados e questões sem olhar.' : 'Conforme você responde, a barra de cada tema enche e a ordem muda para mostrar o que rende mais.'}</p>
      <Abas nome="Ordem dos temas" atual={ordem} aoMudar={setO} itens={[['antes', 'O que estudar antes'], ['cai', 'O que mais cai']]} />
      <Poucos key={ordem} nome="temas" lista={false} classe="pilha" n={6} itens={mat.map(x => <LinhaTema key={x.tema.id} x={x} aoTreinar={() => setT(x.tema)} />)} /></Secao>
    {ing.length > 0 && <Secao titulo="Inglês"><div className="pilha">{ing.map(x => <LinhaTema key={x.tema.id} x={x} aoTreinar={() => setT(x.tema)} />)}</div></Secao>}
    {e.praticas.length > 0 && <Secao titulo="Treinos feitos"><Poucos nome="treinos" classe="questoes" n={4} itens={[...e.praticas].reverse().map(p => <LinhaFeita key={p.id} p={p} />)} /></Secao>}
    {treina && <PrepararPratica tema={treina} aoFechar={() => setT(null)} />}</>
}
/** Quantas por semana para chegar na prova com tudo visto. */
function MetaQuestoes({ faltam }: { faltam: number }) {
  const e = useEstado(), h = hoje(), [ed, setEd] = useState(false), sem = questoesPorSemana(e, h), agora = sem.at(-1)!.v, sug = metaSugerida(faltam, e.config.provaIta, h), meta = e.config.metaQuestoes ?? Math.min(20, sug.porSemana), por = (n: number) => mudar(x => { x.config.metaQuestoes = Math.min(200, Math.max(1, Math.round(n))) })
  return <Secao titulo="Meta da semana" acao={<button type="button" className="texto-botao" onClick={() => setEd(true)}>Mudar</button>}><p><b>{agora}</b> de {meta} questões{agora >= meta ? '. Meta feita!' : ''}</p><Barra v={Math.min(agora, meta)} total={meta} nome="Questões da semana" />
    {ed && <Folha titulo="Questões por semana" aoFechar={() => setEd(false)}><p>Faltam {faltam} questões antigas que você ainda não respondeu e {sug.semanas === 1 ? 'uma semana' : `${sug.semanas} semanas`} {e.config.provaIta && e.config.provaIta > h ? 'até uma semana antes da prova' : 'num plano de cinco meses, já que a prova ainda não tem data'}. Para ver todas, seriam {sug.porSemana} por semana. Pelos temas que mais caem, menos já ajuda muito.</p>
      <div className="chips" role="group" aria-label="Questões por semana">{[...new Set([10, 15, 20, 30, sug.porSemana])].sort((a, b) => a - b).map(n => <button type="button" key={n} aria-pressed={n === meta} onClick={() => por(n)}>{n}</button>)}</div><Campo nome="Outro número"><CampoNumero nome="Questões por semana" valor={meta} aoMudar={n => { if (n) por(n) }} /></Campo>
      {sem.some(x => x.v) && <Barras nome="Questões por semana" itens={sem.map(x => [curta(x.data), x.v])} />}<button type="button" className="botao cheio" onClick={() => setEd(false)}>Pronto</button></Folha>}</Secao>
}
const LinhaFeita = ({ p }: { p: TPratica }) => <li><button type="button" className="questao-linha" onClick={() => ir(`pratica/${p.id}`)}><span className={`questao-n${p.certas.length === p.qs.length ? ' ok' : ' meio'}`}>{p.certas.length}</span><span><b>{p.nome}</b><small>{p.certas.length} de {p.qs.length} certas · {p.min} min · {curta(p.data)}</small></span><ChevronRight size={18} aria-hidden="true" /></button></li>
const cai = (t: Tema) => t.media >= 1 ? `cerca de ${t.media.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} por prova` : `caiu em ${t.provas} provas`
function LinhaTema({ x, aoTreinar }: { x: Situacao; aoTreinar: () => void }) {
  const t = x.tema, ap = APOSTILAS.filter(a => a.parte === 'ita' && a.capitulos.some(c => c.topicos.some(k => t.topicos.includes(k)))).slice(0, 2)
  return <details className="modulo linha-tema"><summary><span><b>{t.nome}</b><small>{cai(t)}{x.feitas > 0 && ` · ${x.certas} de ${x.feitas} certas`}</small><Barra v={Math.round(x.dominio * 100)} total={100} nome={`Domínio de ${t.nome}`} /></span><ChevronDown size={20} aria-hidden="true" /></summary>
    <button type="button" className="botao cheio" onClick={aoTreinar}>Treinar este tema</button>
    <div className="linha-botoes">{t.topicos.filter(k => TOPICOS.has(k)).slice(0, 4).map(k => <button type="button" className="texto-botao" key={k} onClick={() => ir(`topico/${k}`)}>Aula: {TOPICOS.get(k)!.t.nome}</button>)}{ap.map(a => <button type="button" className="texto-botao" key={a.id} onClick={() => ir(`apostila/${a.id}`)}>Apostila: {a.nome}</button>)}</div></details>
}

export function Pratica({ id }: { id?: string }) {
  const e = useEstado(), ps = useProvas(), feita = id ? e.praticas.find(p => p.id === id) : undefined
  if (!ps) return <><Titulo volta="ita/mapa">Treino por tema</Titulo><p className="nota-p">Abrindo as questões…</p></>
  if (feita) return <Resultado p={feita} ps={ps} />
  if (e.praticaAberta && !id) return <Fazendo a={e.praticaAberta} ps={ps} />
  return <Vazio acao={<button type="button" className="botao" onClick={() => ir('ita/mapa')}>Ver o mapa da prova</button>}>Escolha um tema no mapa para começar um treino.</Vazio>
}
const mostraTempo = (s: number) => `${s < 0 ? '+' : ''}${Math.floor(Math.abs(s) / 60)}:${String(Math.abs(s) % 60).padStart(2, '0')}`
function Relogio({ a }: { a: PraticaAberta }) {
  const [, bate] = useState(0), s = Math.round((a.min ?? 0) * 60 - (Date.now() - Date.parse(a.comecou)) / 1000)
  useEffect(() => { telaAcesa(true, 'pratica'); const t = setInterval(() => bate(n => n + 1), 1000); return () => { clearInterval(t); telaAcesa(false, 'pratica') } }, [])
  return <b role="timer" className={s < 0 ? 'passou' : undefined}>{mostraTempo(s)}</b>
}
function Fazendo({ a, ps }: { a: PraticaAberta; ps: Provas }) {
  const [i, setI] = useState(() => Math.max(0, a.qs.findIndex(q => !a.marcou[q]))), [fim, setF] = useState(false), topo = useRef<HTMLDivElement>(null), x = acharQuestao(ps, a.qs[i]), faltam = a.qs.filter(q => !a.marcou[q]).length
  const vai = (n: number) => { setI(n); topo.current?.scrollIntoView({ block: 'start' }) }
  const corrigir = () => { let r: string | undefined; mudar(y => { r = terminarPratica(y, ps) }); setF(false); tocar('luma'); if (r) trocar(`pratica/${r}`); scrollTo(0, 0) }
  return <><Titulo volta="ita/mapa" sub={`Questão ${i + 1} de ${a.qs.length}`} acao={a.min ? <Relogio a={a} /> : undefined}>{a.nome}</Titulo>
    <div ref={topo} className="bolinhas" role="group" aria-label="Questões">{a.qs.map((q, n) => <button type="button" key={q} aria-label={`Questão ${n + 1}${a.marcou[q] ? ', respondida' : ''}`} aria-current={n === i ? 'step' : undefined} className={a.marcou[q] ? 'feita' : undefined} onClick={() => vai(n)}>{n + 1}</button>)}</div>
    {x ? <UmaQuestao key={x.id} x={x} ps={ps} marcada={a.marcou[x.id]} aoMarcar={l => mudar(y => { const m = y.praticaAberta?.marcou; if (m) { if (m[x.id] === l) delete m[x.id]; else m[x.id] = l } })} /> : <p className="nota-p">Esta questão saiu do conteúdo.</p>}
    <div className="par"><button type="button" className="botao-2" disabled={!i} onClick={() => vai(i - 1)}>Anterior</button>{i < a.qs.length - 1 ? <button type="button" className="botao" onClick={() => vai(i + 1)}>Próxima</button> : <button type="button" className="botao" onClick={() => faltam ? setF(true) : corrigir()}>Corrigir</button>}</div>
    <button type="button" className="texto-botao" onClick={() => { const antes = a; mudar(y => { delete y.praticaAberta }); trocar('ita/mapa'); avisar('Treino descartado.', () => mudar(y => { y.praticaAberta = antes })) }}>Sair sem guardar</button>
    {fim && <Folha titulo="Corrigir agora?" aoFechar={() => setF(false)}><p>{faltam === 1 ? 'Falta 1 questão' : `Faltam ${faltam} questões`}. O que ficar em branco conta como erro e volta no caderno.</p><div className="par"><button type="button" className="botao-2" onClick={() => { setF(false); vai(a.qs.findIndex(q => !a.marcou[q])) }}>Responder</button><button type="button" className="botao" onClick={corrigir}>Corrigir</button></div></Folha>}</>
}
function UmaQuestao({ x, ps, marcada, aoMarcar }: { x: Achada; ps: Provas; marcada?: string; aoMarcar: (l: string) => void }) {
  const p = ps[x.prova], url = x.ingles ? p.urlIngles : p.url
  return <section className="questao-pede"><p>{linha(x.q.pede)}</p><p className="nota-p">Este é só um lembrete. O enunciado com as opções está no PDF oficial{x.q.figura && ', com a figura'}.</p>{url && <a className="botao-2" href={url} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} />Prova {x.prova}, {x.ingles ? 'inglês, ' : ''}questão {x.q.n}</a>}
    <div className="letras" role="group" aria-label="Minha resposta">{(x.ingles ? ['A', 'B', 'C', 'D'] : ['A', 'B', 'C', 'D', 'E']).map(l => <button type="button" key={l} aria-pressed={marcada === l} onClick={() => aoMarcar(l)}>{l}</button>)}</div></section>
}
function Resultado({ p, ps }: { p: TPratica; ps: Provas }) {
  const ts = useTemas(), t = ts?.find(x => x.id === p.tema), [de, setD] = useState(false), n = p.certas.length, erradas = p.qs.length - n
  return <><Titulo volta="ita/mapa" sub={`${curta(p.data)} · ${p.min} min`}>{p.nome}</Titulo>
    <section className="destaque"><div><p>Resultado</p><h2>{n} de {p.qs.length} certas</h2><p>{erradas ? `${erradas === 1 ? 'A que faltou foi' : `As ${erradas} que faltaram foram`} para o caderno de erros e ${erradas === 1 ? 'volta' : 'voltam'} em 7 dias.` : 'Acertou todas!'}</p></div></section>
    <Secao titulo="Questão por questão"><ul className="questoes">{p.qs.map(q => { const x = acharQuestao(ps, q), ok = p.certas.includes(q); return x && <li key={q}><button type="button" className="questao-linha" onClick={() => ir(`prova/${q}`)}><span className={`questao-n${ok ? ' ok' : ''}`}>{ok ? <Check size={17} aria-label="Certa" /> : <X size={17} aria-label="Errada" />}</span><span><b>{nomeDaQuestao(x)}</b><small>{ok ? `letra ${x.q.letra.toUpperCase()}` : `${p.marcou[q] ? `marcou ${p.marcou[q]}` : 'em branco'}, era ${x.q.letra.toUpperCase()}`} · ver a resolução</small></span><ChevronRight size={18} aria-hidden="true" /></button></li> })}</ul></Secao>
    {t && <button type="button" className="botao cheio" onClick={() => setD(true)}>Treinar mais deste tema</button>}<button type="button" className="botao-2" onClick={() => ir('ita/mapa')}>Voltar ao mapa</button>
    {de && t && <PrepararPratica tema={t} aoFechar={() => setD(false)} />}</>
}

// ---------- inglês ----------
const GRUPOS: [string, string][] = [['prova', 'Da prova'], ['tecnico', 'Técnico'], ['aeroespacial', 'Aeroespacial']], POR_VEZ = 10
/** Palavras em cartões: entram na revisão espaçada com os outros. */
export function Ingles() {
  const e = useEstado(), ps = usePalavras(), [g, setG] = useState('prova'), [ids, setI] = useState<string[]>()
  if (!ps) return <p className="nota-p">Abrindo as palavras…</p>
  if (!ps.length) return <Vazio>As palavras chegam na próxima atualização.</Vazio>
  const doGrupo = ps.filter(p => p.grupo === g), baralhos = [...new Set(doGrupo.map(p => p.baralho ?? 'Palavras'))].map(b => ({ b, ps: doGrupo.filter(p => (p.baralho ?? 'Palavras') === b) }))
  // as novas primeiro; sem novas, as que vencem antes
  const vez = (xs: Palavra[]) => [...xs].sort((a, b) => (e.revisao[a.id]?.vence ?? '').localeCompare(e.revisao[b.id]?.vence ?? '')).slice(0, POR_VEZ).map(p => p.id), vistas = ps.filter(p => e.revisao[p.id]).length
  return <><section className="continuar"><div><p>Inglês em cartões</p><h2>{POR_VEZ} palavras agora</h2><p>{vistas} de {ps.length} já vistas. Elas voltam sozinhas na revisão.</p></div><button type="button" className="botao" onClick={() => setI(vez(doGrupo))}>Começar</button></section>
    <Abas nome="Tipo de palavra" atual={g} aoMudar={setG} itens={GRUPOS.filter(([k]) => ps.some(p => p.grupo === k))} />
    <div className="pilha">{baralhos.map(({ b, ps: xs }) => { const n = xs.filter(p => e.revisao[p.id]).length; return <details key={b} className="modulo"><summary><span><b>{b}</b><small>{n} de {xs.length} vistas</small><Barra v={n} total={xs.length} nome={`Vistas de ${b}`} /></span><ChevronDown size={20} aria-hidden="true" /></summary><button type="button" className="botao cheio" onClick={() => setI(vez(xs))}>Treinar {Math.min(POR_VEZ, xs.length)} palavras</button>
      <dl className="palavras">{xs.map(p => <div key={p.id}><dt lang="en">{p.termo}</dt><dd>{p.pt}</dd></div>)}</dl></details> })}</div>
    {ids && <Folha titulo="Palavras" aoFechar={() => setI(undefined)}><Revisao ids={ids} aoFim={() => setI(undefined)} fim="Pronto, foram as desta vez. Elas voltam na revisão." solta /></Folha>}</>
}
