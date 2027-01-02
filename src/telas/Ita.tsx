import { Check, ChevronDown, ChevronRight, Lock, NotebookPen, Pencil, Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Constelacao } from '../pecas/Constelacao'
import { apagarFoto } from '../lib/fotos'
import { BotaoFoto, Foto } from '../pecas/Fotos'
import { Barras } from '../pecas/Grafico'
import { Abas, AbasEstudo, avisar, Barra, Campo, Folha, Marca, Entenda, Poucos, Secao, SecaoQueAbre, Titulo, Vazio } from '../pecas/Ui'
import { contaLinks, TextoELinks } from '../pecas/Links'
import { AVULSO, feito, ITA, moduloDaSemana, progresso, replanejar, semanaDoModulo, useNotas, type Modulo } from '../lib/conteudo'
import { curta, entre, extenso, hoje, mais } from '../lib/datas'
import { marcar, mudar, novoId, useEstado } from '../lib/estado'
import { ir, trocar } from '../lib/rota'
import { blocos, linha, Pedacos, Texto } from '../lib/texto'
import type { Erro, Motivo } from '../lib/tipos'
import { SecaoTese } from './Tese'
import { ListaApostilas } from './Apostila'
import { ContinuarProvas } from './Prova'
import { Leituras, ListaResumos } from './Resumo'
import { Ingles, Mapa } from './Pratica'
import { temArquivo } from '../lib/temas'
import { Corrigir, Fazendo } from './Simulado'
import { dominada, ordemDasProvas, questoesDe, trancada, useProvas } from '../lib/provas'
import { acertos } from '../lib/simulado'
import { imprimir } from '../lib/nativo'

export function CartaoModulo({ m, destaque }: { m: Modulo; destaque?: boolean }) {
  const e = useEstado(), { feitos, total } = progresso(e, m), semana = semanaDoModulo(m, e.planoIta)
  return <details className={`modulo${destaque ? ' modulo-destaque' : ''}`} open={destaque || undefined}><summary><Constelacao m={m} tamanho={destaque ? 76 : 54} /><span><b>{m.nome}</b><small>{[`${m.cod}`, semana && `semana de ${curta(semana)}`, m.horas && `${m.horas}h`, `${feitos} de ${total}`].filter(Boolean).join(' · ')}</small><Barra v={feitos} total={total} nome={`Progresso de ${m.nome}`} /></span></summary>
    {m.intro && (contaLinks(m.intro) ? <TextoELinks md={m.intro} /> : <div className="guias"><Texto md={m.intro} /></div>)}
    <ul className="itens">{m.topicos.map(t => { const vistos = t.videos.filter(v => e.checks[`video:${t.id}:${v.id}`]).length; return <li key={t.id} className={feito(e, t) ? 'feito' : undefined}><Marca nome={`Concluir ${t.nome}`} feito={feito(e, t)} aoMudar={() => marcar(`topico:${t.id}`, hoje())} /><button type="button" className="item-texto" onClick={() => ir(`topico/${t.id}`)}>{t.nome}<small>{[m.horas && `${(m.horas / m.topicos.length).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}h`, `${vistos} de ${t.videos.length} vídeos`].filter(Boolean).join(' · ')}</small></button></li> })}
      {m.checks.map(c => { const k = `item:${m.id}:${c.id}`; return <li key={c.id} className={e.checks[k] ? 'feito' : undefined}><Marca nome={c.t} feito={!!e.checks[k]} aoMudar={() => marcar(k, hoje())} /><span className="item-texto">{linha(c.t)}</span></li> })}</ul>
    {m.id === 'ita-0' && <button type="button" className="botao-2" onClick={() => ir('prova/2025-1')}>Abrir a prova de 2025-1</button>}
  </details>
}

const USO: Record<string, string> = { '2025-1': 'Diagnóstico de 04/01', '2025-2': 'Simulado de 29/03', '2026-1': 'Simulado de 26/04', '2026-2': 'Simulado de 03/05', '2027-1': 'Simulado de 10/05' }
const MAIS = AVULSO.provas.slice(AVULSO.provas.indexOf('**Mais exercícios'))
function Provas() {
  const e = useEstado(), ps = useProvas(), [corr, setCorr] = useState(''), semNota = e.simulados.filter(s => !acertos(s).corrigidas)
  if (!ps) return <p className="nota-p">Abrindo as provas…</p>
  if (e.simuladoAberto) return <Fazendo s={e.simuladoAberto} url={ps[e.simuladoAberto.prova]?.url ?? ''} />
  return <>{semNota.map(s => <button type="button" className="botao cheio" key={s.id} onClick={() => setCorr(s.id)}>Corrigir o simulado {s.prova}</button>)}{corr && <Corrigir id={corr} aoFechar={() => setCorr('')} />}<ContinuarProvas ps={ps} />{temArquivo('temas') && <button type="button" className="botao-2 cheio" onClick={() => trocar('ita/mapa')}>Treinar por tema</button>}
    <Secao titulo="Todas as provas"><Poucos nome="provas" classe="questoes" n={7} itens={ordemDasProvas(ps).map(id => { const qs = questoesDe(id, ps[id]), feitas = qs.filter(q => dominada(e, q.id)).length, presa = trancada(e, id, ps[id]), nota = e.provas[id]?.nota; return <li key={id}><button type="button" className="questao-linha" onClick={() => ir(`prova/${id}`)}><span className={`questao-n${feitas === qs.length ? ' ok' : feitas ? ' meio' : ''}`}>{presa ? <Lock size={16} aria-hidden="true" /> : feitas === qs.length ? <Check size={17} aria-hidden="true" /> : feitas}</span><span><b>{id}</b><small>{[USO[id], presa ? 'resolução guardada' : `${feitas} de ${qs.length} gravadas`, nota && `nota ${nota}`].filter(Boolean).join(' · ')}</small></span><ChevronRight size={18} aria-hidden="true" /></button></li> })} /></Secao>
    <SecaoQueAbre titulo="Mais exercícios e referências" resumo={`${contaLinks(MAIS)} links`}><TextoELinks md={MAIS} /></SecaoQueAbre>
    <Entenda titulo="Estas provas são do meu curso?">Estas provas são da PG-EIA (Engenharia de Infraestrutura). Confirme no edital se a sua segue o mesmo modelo.</Entenda></>
}

const MOTIVOS: [Motivo, string][] = [['teoria', 'Teoria'], ['conta', 'Conta'], ['leitura', 'Leitura'], ['tempo', 'Tempo']]
const TEMAS = ITA.modulos.filter(m => m.topicos.length).map(m => m.nome)
function Erros() {
  const e = useEstado(), [ed, setEd] = useState<string | null>(null), x = e.erros.find(y => y.id === ed), h = hoje()
  const muda = (f: (z: Erro) => void) => mudar(y => { const z = y.erros.find(w => w.id === ed); if (z) f(z) })
  const conta = (f: (y: Erro) => string) => Object.entries(e.erros.reduce<Record<string, number>>((s, y) => { s[f(y)] = (s[f(y)] ?? 0) + 1; return s }, {})).sort((a, b) => b[1] - a[1])
  const nova = () => { const id = novoId(); mudar(y => { y.erros.push({ id, questao: '', tema: moduloDaSemana(h, y.planoIta).topicos.length ? moduloDaSemana(h, y.planoIta).nome : TEMAS[0], motivo: 'teoria', resolucao: '', criado: h, volta: mais(h, 7) }) }); setEd(id) }
  const fechar = () => { if (x && !x.questao.trim() && !x.foto && !x.resolucao.trim()) mudar(y => { y.erros = y.erros.filter(z => z.id !== x.id) }); setEd(null) }
  return <><button type="button" className="botao cheio" onClick={nova}><Plus size={20} />Anotar um erro</button>
    {e.erros.length ? <><Secao titulo="Erros por tema"><Barras nome="Erros por tema" itens={conta(y => y.tema)} /></Secao>
      <Secao titulo="Caderno"><ul className="itens">{[...e.erros].sort((a, b) => Number(!!a.refeito) - Number(!!b.refeito) || (a.volta ?? '').localeCompare(b.volta ?? '')).map(y => <li key={y.id} className={y.refeito ? 'feito' : undefined}><Marca nome={`Refeito: ${y.questao}`} feito={!!y.refeito} aoMudar={() => mudar(z => { const w = z.erros.find(v => v.id === y.id)!; if (w.refeito) delete w.refeito; else w.refeito = h })} /><button type="button" className="item-texto" onClick={() => setEd(y.id)}>{y.questao ? linha(y.questao) : 'Questão com foto'}<small>{y.tema} · {MOTIVOS.find(m => m[0] === y.motivo)![1].toLowerCase()}{!y.refeito && y.volta ? ` · volta em ${curta(y.volta)}` : ''}</small></button></li>)}</ul></Secao></> : <Vazio>Quando errar uma questão, ela fica aqui e volta em 7 dias para você refazer com calma.</Vazio>}
    {x && <Folha titulo="Erro" aoFechar={fechar}><Campo nome="Questão"><textarea rows={3} defaultValue={x.questao} onBlur={y => muda(z => { z.questao = y.target.value })} /></Campo>
      <Campo nome="Tema"><select value={x.tema} onChange={y => muda(z => { z.tema = y.target.value })}>{[...new Set([...TEMAS, x.tema])].map(t => <option key={t}>{t}</option>)}</select></Campo>
      <Abas nome="Motivo" itens={MOTIVOS} atual={x.motivo} aoMudar={k => muda(z => { z.motivo = k as Motivo })} />
      <Campo nome="Resolução"><textarea rows={4} defaultValue={x.resolucao} onBlur={y => muda(z => { z.resolucao = y.target.value })} /></Campo>
      <div className="linha-botoes">{x.foto ? <Foto id={x.foto} nome="Foto da questão" aoTirar={() => { void apagarFoto(x.foto!); muda(z => { delete z.foto }) }} /> : <BotaoFoto aoGuardar={f => muda(z => { z.foto = f })} />}</div>
      <div className="par"><button type="button" className="botao-2" onClick={() => { muda(z => { z.volta = mais(h, 7); delete z.refeito }); avisar('Volta em 7 dias.'); setEd(null) }}>Errei de novo</button><button type="button" className="botao" onClick={() => { muda(z => { z.refeito = h }); setEd(null) }}>Refiz e acertei</button></div>
      <button type="button" className="texto-botao" onClick={() => { const antes = x; mudar(y => { y.erros = y.erros.filter(z => z.id !== antes.id) }); setEd(null); avisar('Erro apagado.', () => mudar(y => { y.erros.push(antes) })) }}>Apagar</button></Folha>}</>
}

const semAcento = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
function Formulas() {
  const notas = useNotas('ita'), e = useEstado(), [q, setQ] = useState(''), [folha, setFolha] = useState(false)
  const xs = useMemo(() => ITA.modulos.flatMap(m => m.topicos.map(t => ({ t, m, bs: notas ? blocos(notas[t.id]) : [] }))), [notas]), b = semAcento(q.trim())
  const acha = (o: (typeof xs)[number]) => { if (!b) return o.bs.filter(x => x.tipo === 'formula' || x.ps.some(p => p.t === 'tabela')); if (semAcento(o.t.nome).includes(b)) return o.bs; return o.bs.filter(x => semAcento(x.titulo + JSON.stringify(x.ps)).includes(b)) }
  if (folha) return <div className="leitura"><div className="leitura-topo"><button type="button" className="botao-2" onClick={() => setFolha(false)}>Voltar</button><button type="button" className="botao" onClick={() => imprimir('Fórmulas do ITA')}>Salvar em PDF</button></div><h1>Fórmulas do ITA</h1>{xs.filter(o => acha(o).length).map(o => <section key={o.t.id} className="nota"><h2>{o.t.nome}</h2>{acha(o).map((x, i) => <div key={i} className={`bloco bloco-${x.tipo}`}>{x.titulo && <h3>{linha(x.titulo)}</h3>}<Pedacos ps={x.ps} /></div>)}</section>)}</div>
  return <><button type="button" className="botao-2" onClick={() => { setQ(''); setFolha(true); scrollTo(0, 0) }}>Folha de fórmulas em PDF</button><input type="search" className="busca" placeholder="Buscar: baskara, vértice, ln x…" aria-label="Buscar nas fórmulas" value={q} onChange={x => setQ(x.target.value)} />
    <Poucos key={b ? 'busca' : 'todas'} nome="fórmulas" lista={false} classe="pilha" n={b ? 99 : 8} itens={xs.map(o => ({ ...o, a: acha(o) })).filter(o => o.a.length).map(o => <details key={o.t.id} className="modulo" open={!!b || undefined}><summary><span><b>{o.t.nome}</b><small>{o.m.nome}</small></span><ChevronDown size={20} aria-hidden="true" /></summary><div className="nota">{o.a.map((x, i) => <div key={i} className={`bloco bloco-${x.tipo}`}>{x.titulo && <h3>{linha(x.titulo)}</h3>}<Pedacos ps={x.ps} /></div>)}</div>{e.notas[o.t.id]?.html && <p className="nota-p">Você tem anotações neste tópico.</p>}<button type="button" className="texto-botao" onClick={() => ir(`topico/${o.t.id}`)}>Abrir a anotação inteira</button></details>)} />
    {b && !xs.some(o => acha(o).length) && <Vazio>Nada com “{q}” nas anotações do ITA.</Vazio>}</>
}

export function Ita({ aba = 'modulos' }: { aba?: string }) {
  const e = useEstado(), h = hoje(), [ed, setEd] = useState(false), prova = e.config.provaIta, m = moduloDaSemana(h, e.planoIta), mudou = Object.keys(e.planoIta).length > 0, semanaM = semanaDoModulo(m, e.planoIta), falta = prova ? entre(h, prova) : null
  const [todos, setTodos] = useState(false), seguintes = ITA.modulos.slice(ITA.modulos.indexOf(m) + 1).slice(0, 3)
  return <><Titulo abas={<AbasEstudo atual="ita" />} sub="Mestrado em Informática, 2º semestre de 2027">Estudos</Titulo>
    {aba === 'modulos' && <section className="contagem"><div>{falta === null ? <><b className="palavra">a confirmar</b><p>A data da prova ainda não saiu. Esperada para abril ou maio.</p></> : falta >= 0 ? <><b>{falta}</b><p>{falta === 1 ? 'dia' : 'dias'} até a prova, em {extenso(prova!)}</p></> : <><b className="palavra">feita</b><p>A prova foi em {extenso(prova!)}.</p></>}</div><button type="button" className="icone" aria-label="Mudar a data da prova" onClick={() => setEd(true)}><Pencil size={20} /></button></section>}
    <Abas nome="Partes do ITA" atual={aba} aoMudar={k => trocar(`ita/${k}`)} itens={[['modulos', 'Módulos'], ['provas', 'Provas'], ['apostilas', 'Apostilas'], ...(temArquivo('temas') ? [['mapa', 'Mapa'] as [string, string]] : []), ...(temArquivo('vocabulario') ? [['ingles', 'Inglês'] as [string, string]] : []), ['erros', 'Erros'], ['formulas', 'Fórmulas'], ...(temArquivo('leituras') ? [['leituras', 'Leituras'] as [string, string]] : []), ['tese', 'Tese']]} />
    {aba === 'apostilas' ? <><button type="button" className="botao-2 cheio" onClick={() => ir('caderno')}><NotebookPen size={18} />Meu caderno: grifos, dúvidas e cartões</button><Secao titulo="Apostilas"><ListaApostilas parte="ita" /></Secao><ListaResumos parte="ita" /></> : aba === 'provas' ? <Provas /> : aba === 'leituras' ? <Leituras /> : aba === 'mapa' ? <Mapa /> : aba === 'ingles' ? <Ingles /> : aba === 'erros' ? <Erros /> : aba === 'formulas' ? <Formulas /> : aba === 'tese' ? <SecaoTese /> : <>
      <Secao titulo={semanaM && semanaM <= h ? 'Módulo da semana' : 'Para começar'}><CartaoModulo key={m.id} m={m} destaque /></Secao>
      <Secao titulo={todos ? 'Todos os módulos' : 'Depois deste'}><Entenda titulo="Como estudar cada módulo">Responda os exercícios antes. Acertou tudo? Marque e siga. Errou? Veja só o vídeo daquele tópico e refaça.</Entenda>{(todos || !seguintes.length ? ITA.modulos.filter(x => x !== m) : seguintes).map(x => <CartaoModulo key={x.id} m={x} />)}{seguintes.length > 0 && <button type="button" className="ver-mais" aria-expanded={todos} onClick={() => setTodos(v => !v)}>{todos ? 'Mostrar só os próximos' : `Ver os ${ITA.modulos.length} módulos`}<ChevronDown size={18} aria-hidden="true" /></button>}</Secao></>}
    {ed && <Folha titulo="Data da prova" aoFechar={() => setEd(false)}><Campo nome="Dia da prova"><input type="date" value={prova ?? ''} onChange={x => mudar(y => { if (x.target.value) y.config.provaIta = x.target.value; else delete y.config.provaIta })} /></Campo><p className="nota-p">Se o edital marcar a prova para antes de 10/05, adiante os simulados.</p>{prova && prova > h && <><button type="button" className="botao-2" onClick={() => { const antes = e.planoIta; mudar(y => { y.planoIta = replanejar(y, prova, h) }); avisar('Módulos espalhados até duas semanas antes da prova.', () => mudar(y => { y.planoIta = antes })) }}>Replanejar o que falta até a prova</button>{mudou && <button type="button" className="texto-botao" onClick={() => mudar(y => { y.planoIta = {} })}>Voltar ao plano original</button>}</>}<button type="button" className="botao cheio" onClick={() => setEd(false)}>Pronto</button></Folha>}</>
}
