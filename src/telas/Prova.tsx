import { Check, ChevronRight, ExternalLink, EyeOff, Lock } from 'lucide-react'
import { useEffect, useState } from 'react'
import { hoje } from '../lib/datas'
import { mudar, useEstado } from '../lib/estado'
import { acharQuestao, dominada, nomeDaQuestao, ordemDasProvas, passoDe, proximaQuestao, questoesDe, semOlhar, trancada, useProvas, type Achada, type Passo, type Prova as TProva, type Provas } from '../lib/provas'
import { TOPICOS } from '../lib/conteudo'
import { ESCADA } from '../lib/revisao'
import { ir, trocar } from '../lib/rota'
import { tocar } from '../lib/som'
import { linha, Texto } from '../lib/texto'
import { Abas, avisar, Barra, Campo, Entenda, Folha, Poucos, Secao, SecaoQueAbre, Titulo, Vazio } from '../pecas/Ui'
import { apagarFoto } from '../lib/fotos'
import { BotaoDuvida, Grifavel } from '../pecas/Caderno'
import { BotaoFoto, Foto } from '../pecas/Fotos'
import { Corrigir, Fazendo, Preparar } from './Simulado'
import { acertos } from '../lib/simulado'

const Pdf = ({ p, ingles, nome }: { p: TProva; ingles?: boolean; nome?: string }) => ingles && !p.urlIngles ? null : <a className="botao-2" href={ingles ? p.urlIngles : p.url} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} />{nome ?? (ingles ? 'Inglês' : 'Matemática')}</a>
export const deOnde = (p: TProva, ingles = false) => (ingles ? p.inglesOficial : p.oficial) ? 'Letras conferidas com o gabarito oficial.' : `O ITA não publicou o gabarito ${ingles ? 'de inglês ' : ''}desta prova. As respostas foram resolvidas pelo Claude e conferidas ${ingles ? 'com o texto' : 'por conta'}.`

/** Uma questão numa lista: mostra em que passo ela está. */
export function LinhaQuestao({ x, comProva }: { x: Achada; comProva?: boolean }) {
  const e = useEstado(), ok = dominada(e, x.id), m = e.metodo[x.id], onde = ok ? 'respondida sem olhar' : m?.copias ? 'falta responder sem olhar' : m?.leu ? 'falta copiar' : ''
  return <li><button type="button" className="questao-linha" onClick={() => ir(`prova/${x.id}`)}><span className={`questao-n${ok ? ' ok' : m?.leu ? ' meio' : ''}`}>{ok ? <Check size={17} aria-hidden="true" /> : x.q.n}</span><span><b>{comProva ? nomeDaQuestao(x) : x.q.tema}</b><small>{[comProva ? x.q.tema : ok ? `questão ${x.q.n}` : '', onde, x.q.figura && 'usa a figura do PDF'].filter(Boolean).join(' · ')}</small></span><ChevronRight size={18} aria-hidden="true" /></button></li>
}
/** A porta das provas que são simulado: abre depois de feito, ou com um aviso. */
function Porta({ id, p }: { id: string; p: TProva }) {
  const [certeza, setC] = useState(false), [prep, setP] = useState(false)
  return <Secao titulo="Guardada para o simulado"><p className="porta"><Lock size={22} aria-hidden="true" />As resoluções desta prova abrem sozinhas quando você terminar o simulado dela. Assim ele mede de verdade o quanto você sabe.</p><button type="button" className="botao cheio" onClick={() => setP(true)}>Fazer o simulado</button><button type="button" className="texto-botao" onClick={() => setC(true)}>Abrir mesmo assim</button>
    {prep && <Preparar prova={id} aoFechar={() => setP(false)} questoes={Math.max(16, ...p.matematica.map(q => q.n))} />}
    {certeza && <Folha titulo="Abrir antes do simulado?" aoFechar={() => setC(false)}><p>Depois de ler as respostas, a nota do simulado {id} deixa de mostrar como você iria numa prova nova.</p><div className="par"><button type="button" className="botao-2" onClick={() => { mudar(e => { (e.provas[id] ??= {}).aberta = hoje() }); setC(false) }}>Abrir</button><button type="button" className="botao" onClick={() => setC(false)}>Deixar fechada</button></div></Folha>}</Secao>
}

export function Prova({ id, n }: { id: string; n?: string }) {
  const ps = useProvas(), e = useEstado()
  if (!ps) return <><Titulo volta="ita/provas">Prova {id}</Titulo><p className="nota-p">Abrindo a prova…</p></>
  const p = ps[id], x = n ? acharQuestao(ps, `${id}/${n}`) : undefined
  if (!p || (n && !x)) return <Vazio acao={<button type="button" className="botao" onClick={() => ir('ita/provas')}>Ver as provas</button>}>Esta {n ? 'questão' : 'prova'} ainda não está no app.</Vazio>
  if (e.simuladoAberto?.prova === id) return <><Titulo volta="ita/provas">Prova {id}</Titulo><Fazendo s={e.simuladoAberto} url={p.url} /></>
  return x && !trancada(e, id, p) ? <Uma key={x.id} x={x} p={p} ps={ps} /> : <Inteira id={id} p={p} />
}
function Inteira({ id, p }: { id: string; p: TProva }) {
  const e = useEstado(), fechada = trancada(e, id, p), qs = questoesDe(id, p), r = e.provas[id] ?? {}, [prep, setP] = useState(false), [corr, setC] = useState(''), feitas = qs.filter(q => dominada(e, q.id)).length, sims = e.simulados.filter(s => s.prova === id), partes = ([['Matemática', qs.filter(q => !q.ingles)], ['Inglês', qs.filter(q => q.ingles)]] as const).filter(x => x[1].length), [qual, setQ] = useState('Matemática'), [nome, xs] = partes.find(x => x[0] === qual) ?? partes[0] ?? ['Matemática', []]
  const grava = (k: 'nota' | 'tempo' | 'data', v: string) => mudar(x => { (x.provas[id] ??= {})[k] = v })
  return <><Titulo volta="ita/provas" sub={fechada ? 'Simulado do plano' : `${feitas} de ${qs.length} respondidas sem olhar`}>Prova {id}</Titulo>
    {fechada ? <><Porta id={id} p={p} /><div className="linha-botoes"><Pdf p={p} /><Pdf p={p} ingles /></div></> : <>{partes.length > 1 && <Abas nome="Parte da prova" atual={nome} aoMudar={setQ} itens={partes.map(x => [x[0], `${x[0]}, ${x[1].length}`])} />}
      <div className="par"><Pdf p={p} ingles={nome === 'Inglês'} nome="Prova em PDF" /><button type="button" className="botao-2" onClick={() => setP(true)}>Fazer simulado</button></div>
      <Secao key={nome} titulo={nome} acao={<small>{xs.filter(q => dominada(e, q.id)).length} de {xs.length}</small>}><Barra v={xs.filter(q => dominada(e, q.id)).length} total={xs.length} nome={`${nome}: respondidas sem olhar`} /><Poucos key={nome} nome="questões" classe="questoes" n={8} itens={xs.map(x => <LinhaQuestao key={x.id} x={x} />)} /><Entenda titulo="De onde vêm as respostas"><p>{deOnde(p, nome === 'Inglês')}</p><p>O enunciado fica no PDF oficial. Se faltar um número na lista, é uma questão que ainda não tem resolução aqui.</p></Entenda></Secao></>}
    {sims.length > 0 && <Secao titulo="Simulados feitos"><ul className="itens">{sims.map(s => { const a = acertos(s); return <li key={s.id}><button type="button" className="item-texto" onClick={() => setC(s.id)}>{a.corrigidas ? `${a.certas} de ${a.corrigidas} certas` : 'Falta corrigir'}<small>{s.data.split('-').reverse().join('/')}</small></button></li> })}</ul></Secao>}
    <SecaoQueAbre titulo="Minha nota" resumo={[r.nota && `nota ${r.nota}`, r.tempo, r.data && r.data.split('-').reverse().join('/')].filter(Boolean).join(' · ') || 'Nota, tempo e dia em que fiz'}><div className="tres"><Campo nome="Nota"><input key={r.nota} defaultValue={r.nota} onBlur={x => grava('nota', x.target.value)} /></Campo><Campo nome="Tempo"><input key={r.tempo} defaultValue={r.tempo} placeholder="1h30" onBlur={x => grava('tempo', x.target.value)} /></Campo><Campo nome="Dia"><input key={r.data} type="date" defaultValue={r.data} onBlur={x => grava('data', x.target.value)} /></Campo></div></SecaoQueAbre>
    {prep && <Preparar prova={id} aoFechar={() => setP(false)} questoes={Math.max(16, ...p.matematica.map(q => q.n))} />}{corr && <Corrigir id={corr} aoFechar={() => setC('')} />}</>
}

const PASSOS: [Passo, string][] = [['ler', '1. Ler'], ['copiar', '2. Copiar'], ['sozinho', '3. Sem olhar']]
/** O método: ler a resolução, copiar até gravar e responder sem olhar. */
function Uma({ x, p, ps }: { x: Achada; p: TProva; ps: Provas }) {
  const e = useEstado(), m = e.metodo[x.id] ?? {}, [passo, setP] = useState<Passo>(() => passoDe(e, x.id)), prox = proximaQuestao(e, ps, x.id), muda = (f: (y: NonNullable<(typeof e.metodo)[string]>) => void) => mudar(y => f(y.metodo[x.id] ??= {})), vai = (k: Passo) => { setP(k); scrollTo(0, 0) }
  useEffect(() => { mudar(y => { y.ultimaQuestao = x.id }) }, [x.id])
  return <article className="questao"><Titulo volta={`prova/${x.prova}`} sub={x.q.tema}>{x.prova}, {x.ingles ? 'inglês ' : 'questão '}{x.q.n}</Titulo>
    <section className="questao-pede"><p>{linha(x.q.pede)}</p>{x.q.figura && <p className="nota-p">Esta depende da figura: deixe o PDF aberto na questão {x.q.n}.</p>}<Pdf p={p} ingles={x.ingles} nome={`Enunciado no PDF, questão ${x.q.n}`} /></section>
    <Abas nome="Passos" atual={passo} aoMudar={k => setP(k as Passo)} itens={PASSOS} />
    {passo === 'ler' ? <Secao titulo="Entender"><div className="resposta"><small>Resposta</small><b>{x.q.letra.toUpperCase()}</b></div><Grifavel onde={`prova/${x.id}`}><div className="nota"><div className="bloco"><Texto md={x.q.md} /></div></div></Grifavel>{x.q.topicos.length > 0 && <details className="dobra"><summary>Teoria desta questão</summary><ul className="itens">{x.q.topicos.filter(t => TOPICOS.has(t)).map(t => <li key={t}><button type="button" className="item-texto" onClick={() => ir(`topico/${t}/anotacoes`)}>{TOPICOS.get(t)!.t.nome}</button></li>)}</ul></details>}<Entenda titulo="De onde vem a resposta">{deOnde(p, x.ingles)}</Entenda>
        <button type="button" className="botao cheio" onClick={() => { muda(y => { y.leu = hoje() }); vai('copiar') }}>Entendi, agora copiar</button></Secao>
      : passo === 'copiar' ? <Copiar x={x} vezes={m.copias ?? 0} aoCopiar={() => { muda(y => { y.leu ??= hoje(); y.copias = (y.copias ?? 0) + 1 }); tocar('feito') }} seguir={() => vai('sozinho')} />
      : <Sozinho x={x} volta={e.revisao[`prova:${x.id}`]?.passo} aoDizer={ok => { mudar(y => semOlhar(y, x.id, ok)); tocar(ok ? 'luma' : 'desfeito') }} copiar={() => vai('copiar')} prox={prox && prox.id !== x.id ? () => { trocar(`prova/${prox.id}`); scrollTo(0, 0) } : undefined} proxNome={prox && nomeDaQuestao(prox)} />}
    <div className="linha-botoes conta-foto">{m.foto ? <Foto id={m.foto} nome="Minha conta" aoTirar={() => { void apagarFoto(m.foto!); muda(y => { delete y.foto }) }} /> : <BotaoFoto nome="Foto da minha conta" aoGuardar={f => muda(y => { y.foto = f })} />}<BotaoDuvida onde={`prova/${x.id}`} /></div>
  </article>
}
function Copiar({ x, vezes, aoCopiar, seguir }: { x: Achada; vezes: number; aoCopiar: () => void; seguir: () => void }) {
  const ls = x.q.copiar.split('\n'), [some, setS] = useState(0), [txt, setT] = useState(''), some2 = Math.min(some, ls.length)
  return <Secao titulo="Copiar até gravar"><p>Copie no caderno ou aqui embaixo. A cada cópia, esconda mais uma linha e tente completar de cabeça.</p>
    <ol className="copia">{ls.map((l, i) => { const oculta = i >= ls.length - some2; return <li key={i} className={oculta ? 'oculta' : undefined}>{oculta ? <span>linha escondida</span> : linha(l)}</li> })}</ol>
    <div className="linha-botoes"><button type="button" className="texto-botao" disabled={some2 >= ls.length} onClick={() => setS(some2 + 1)}><EyeOff size={17} />Esconder uma linha</button>{some2 > 0 && <button type="button" className="texto-botao" onClick={() => setS(0)}>Mostrar tudo</button>}</div>
    <textarea rows={Math.max(4, ls.length + 1)} aria-label="Minha cópia" placeholder="Se copiar no caderno, deixe em branco" value={txt} onChange={y => setT(y.target.value)} />
    <button type="button" className={vezes ? 'botao-2 cheio' : 'botao cheio'} onClick={() => { aoCopiar(); setT(''); setS(Math.min(ls.length, some2 + 1)); avisar(vezes ? `${vezes + 1} cópias desta questão.` : 'Primeira cópia feita.') }}>{vezes ? 'Copiei mais uma vez' : 'Copiei uma vez'}</button>
    {vezes > 0 && <><p className="nota-p">{vezes === 1 ? '1 cópia feita' : `${vezes} cópias feitas`}. Três costumam bastar.</p><button type="button" className="botao cheio" onClick={seguir}>Já gravei, responder sem olhar</button></>}</Secao>
}
function Sozinho({ x, volta, aoDizer, copiar, prox, proxNome }: { x: Achada; volta?: number; aoDizer: (ok: boolean) => void; copiar: () => void; prox?: () => void; proxNome?: string }) {
  const [letra, setL] = useState(''), [ver, setV] = useState(false), [disse, setD] = useState<boolean>(), certa = letra === x.q.letra.toUpperCase()
  return <Secao titulo="Responder sem olhar"><p>Refaça no papel, com o PDF só para o enunciado, e marque a letra.</p>
    <div className="letras" role="group" aria-label="Minha resposta">{(x.ingles ? ['A', 'B', 'C', 'D'] : ['A', 'B', 'C', 'D', 'E']).map(l => <button type="button" key={l} aria-pressed={letra === l} disabled={ver} onClick={() => setL(l)}>{l}</button>)}</div>
    <textarea rows={4} aria-label="Minha resolução" placeholder="Minha conta, se quiser escrever aqui" />
    {!ver ? <button type="button" className="botao cheio" disabled={!letra} onClick={() => setV(true)}>Conferir</button> : <>
      <div className="resposta" role="status"><small>{certa ? 'Letra certa' : `Você marcou ${letra}`}</small><b>{x.q.letra.toUpperCase()}</b><ol className="copia">{x.q.copiar.split('\n').map((l, i) => <li key={i}>{linha(l)}</li>)}</ol></div>
      {disse === undefined ? <><p>{certa ? 'A conta também saiu inteira, sem espiar?' : 'Veja onde a sua conta se separou desta.'}</p><div className="par"><button type="button" className={certa ? 'botao-2' : 'botao'} onClick={() => { aoDizer(false); setD(false) }}>Ainda não</button>{certa && <button type="button" className="botao" onClick={() => { aoDizer(true); setD(true) }}>Saiu inteira</button>}</div></>
        : <><p>{disse ? `Gravada! Ela volta na revisão ${ESCADA[volta ?? 0] === 1 ? 'amanhã' : `em ${ESCADA[volta ?? 0]} dias`}.` : 'Tudo bem. Ela volta amanhã na revisão. Copiar mais uma vez agora ajuda.'}</p>{!disse && <button type="button" className="botao-2 cheio" onClick={copiar}>Copiar de novo</button>}{prox && <button type="button" className="botao cheio" onClick={prox}>Próxima: {proxNome}</button>}</>}</>}</Secao>
}

/** Cartão de continuar, no alto das provas. */
export function ContinuarProvas({ ps }: { ps: Provas }) {
  const e = useEstado(), xs = ordemDasProvas(ps).flatMap(id => questoesDe(id, ps[id])), feitas = xs.filter(x => dominada(e, x.id)).length, prox = proximaQuestao(e, ps)
  return <section className="continuar"><div><p>Ler, copiar e responder sem olhar</p><h2>{prox ? nomeDaQuestao(prox) : 'Todas respondidas'}</h2><p>{prox ? prox.q.tema : 'As questões voltam na revisão.'} · {feitas} de {xs.length} gravadas</p></div>{prox && <button type="button" className="botao" onClick={() => ir(`prova/${prox.id}`)}>{Object.keys(e.metodo).length ? 'Continuar' : 'Começar'}</button>}</section>
}
