import { ChevronDown, ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Abas, avisar, Campo, Chave, Folha, Marca, MenuMais, Secao, segurar, Titulo, Vazio } from '../pecas/Ui'
import { curta, DIAS, DIAS_CURTOS, diaSemana, duracao, extenso, falaHora, hoje, hora, iso, ler, mais, maisMeses, MESES, minutos, segunda, SEMANA } from '../lib/datas'
import { acoesDe, EditarPendencia } from '../pecas/Pendencia'
import type { Criacao } from '../pecas/Criar'
import { mudarDaqui, useDaqui } from '../lib/aparelho'
import { casas, diaAberto, marcados, rotinaDo, type Marcado } from '../lib/calendario'
import { useEventos } from '../lib/fonteAgenda'
import { alternar } from '../lib/pendencias'
import { mudar, novoId, useEstado } from '../lib/estado'
import { colide, dataDoDia, NOME_NOITE, noitesDe, semanaDe, tiposDeNoite, vezesEm } from '../lib/rotina'
import { ir, trocar } from '../lib/rota'
import type { Bloco, Troca } from '../lib/tipos'

export function EscolherNoites({ valor, aoMudar }: { valor: number[]; aoMudar: (v: number[]) => void }) {
  return <div className="noites" role="group" aria-label="Noites de aula">{[1, 2, 3, 4, 5].map(d => <button type="button" key={d} aria-pressed={valor.includes(d)} onClick={() => { if (valor.includes(d)) aoMudar(valor.filter(x => x !== d)); else if (valor.length >= 2) avisar('São no máximo 2 noites de aula. Tire uma antes.'); else aoMudar([...valor, d].sort()) }}>{DIAS_CURTOS[d]}</button>)}</div>
}

function Mover({ b, seg, aoFechar }: { b: Bloco; seg: string; aoFechar: () => void }) {
  const e = useEstado(), [dia, setDia] = useState(b.dia), [ini, setIni] = useState(b.ini), [sempre, setS] = useState(false), dura = minutos(b.fim) - minutos(b.ini)
  const fim = hora(Math.min(minutos(ini) + dura, 23 * 60 + 59)), alvo = { dia, ini, fim }, outros = semanaDe(e, seg).filter(x => x.id !== b.id && !x.id.endsWith(':folga') && colide(x, alvo)), troca = outros.length === 1 && outros[0].solto ? outros[0] : null
  const gravar = (xs: Record<string, Troca>) => { mudar(x => { const o = sempre ? x.trocas.sempre : (x.trocas.semanas[seg] ??= {}); for (const [k, t] of Object.entries(xs)) { o[k] = t; if (sempre) for (const s of Object.values(x.trocas.semanas)) delete s[k] } }); aoFechar() }
  const mover = () => {
    if (!troca) return gravar({ [b.id]: alvo })
    const f2 = hora(minutos(b.ini) + minutos(troca.fim) - minutos(troca.ini)), volta = { dia: b.dia, ini: b.ini, fim: f2 }
    const bate = semanaDe(e, seg).some(x => ![b.id, troca.id].includes(x.id) && !x.id.endsWith(':folga') && (colide(x, volta) || colide(x, { dia: troca.dia, ini: troca.ini, fim: hora(minutos(troca.ini) + dura) })))
    if (bate) return avisar('Os dois não cabem trocados. Escolha outro horário.')
    gravar({ [b.id]: { dia: troca.dia, ini: troca.ini, fim: hora(minutos(troca.ini) + dura) }, [troca.id]: volta })
  }
  return <Folha titulo={b.nome} lado aoFechar={aoFechar} rodape={<><button type="button" className="botao-3 perigo" onClick={() => gravar({ [b.id]: { cancelado: true } })}>{sempre ? 'Tirar sempre' : 'Tirar da semana'}</button><span className="vao" /><button type="button" className="botao" disabled={outros.length > 0 && !troca || dia === b.dia && ini === b.ini} onClick={mover}>{troca ? 'Trocar os dois' : 'Mover'}</button></>}><p className="nota-p">{DIAS[b.dia]}, das {falaHora(b.ini)} às {falaHora(b.fim)} ({duracao(dura)})</p>
    <Campo nome="Dia"><select value={dia} onChange={x => setDia(+x.target.value)}>{SEMANA.map(d => <option key={d} value={d}>{DIAS[d]}</option>)}</select></Campo>
    <Campo nome="Começa às"><input type="time" value={ini} onChange={x => { if (x.target.value) setIni(x.target.value) }} /></Campo>
    <Chave nome="Mudar em todas as semanas" sub={sempre ? 'Vale daqui em diante' : 'Só nesta semana'} on={sempre} aoMudar={setS} />
    {outros.length > 0 && <p className="nota-p" role="status">{troca ? `Nesse horário está ${troca.nome}. Os dois trocam de lugar.` : `Não cabe: nesse horário tem ${outros[0].nome}.`}</p>}</Folha>
}

const VISTAS: [string, string][] = [['mes', 'Mês'], ['semana', 'Semana'], ['lista', 'Lista'], ['ano', 'Ano']]
/** um item do dia: marca, hora, nome e o que ele abre */
function Item({ m, abrir, mover }: { m: Marcado; abrir: (id: string) => void; mover: (b: Bloco) => void }) {
  const h = hoje(), toque = m.pend ? () => abrir(m.pend!.id) : m.bloco?.solto ? () => mover(m.bloco!) : m.para ? () => ir(m.para!) : undefined
  const marcar = m.pend ? () => mudar(x => { alternar(x, m.pend!.id, h, novoId) }) : m.bloco?.marca && m.data <= h ? () => mudar(x => { const d = (x.dias[m.data] ??= { feitos: [] }), i = d.feitos.indexOf(m.id); if (i < 0) d.feitos.push(m.id); else d.feitos.splice(i, 1) }) : undefined
  return <li className={`k-${m.tipo}${m.feito ? ' feito' : ''}`} {...(m.pend ? segurar(m.nome, () => acoesDe(m.pend!, () => abrir(m.pend!.id))) : {})}>{marcar ? <Marca nome={m.nome} feito={!!m.feito} aoMudar={marcar} /> : <i className="ponto-k" aria-hidden="true" />}
    {toque ? <button type="button" className="item-texto" onClick={toque}>{m.nome}{m.sub && <small>{m.sub}</small>}</button> : <span className="item-texto">{m.nome}{m.sub && <small>{m.sub}</small>}</span>}{m.hora && <time>{falaHora(m.hora)}</time>}</li>
}

/** Calendário: mês, semana, lista e ano, com o dia escolhido logo abaixo. */
export function Semana({ vista, criar }: { vista?: string; criar: (c: Criacao) => void }) {
  const e = useEstado(), h = hoje(), daqui = useDaqui(), v = VISTAS.some(x => x[0] === vista) ? vista! : daqui.vista, eventos = useEventos()
  const [dia, setDia] = useState(h), [aberto, setA] = useState<Bloco | null>(null), [ed, setEd] = useState<string | null>(null), [noitesAbre, setNA] = useState(false)
  const ontem = useRef(h); useEffect(() => { if (ontem.current !== h) { setDia(d => d === ontem.current ? h : d); ontem.current = h } }, [h])
  useEffect(() => { diaAberto.v = v === 'mes' ? dia : undefined; return () => { diaAberto.v = undefined } }, [dia, v])
  const d0 = ler(dia), ano = d0.getFullYear(), mes = d0.getMonth(), seg = segunda(dia)
  const anda = (n: number) => setDia(v === 'mes' ? maisMeses(`${dia.slice(0, 7)}-01`, n) : v === 'ano' ? `${ano + n}-01-01` : mais(dia, n * (v === 'lista' ? 30 : 7)))
  const mudar1 = (k: string) => { mudarDaqui({ vista: k }); trocar(`semana/${k}`) }
  const mudou = Object.keys(e.trocas.semanas[seg] ?? {}).length > 0, sempre = Object.keys(e.trocas.sempre).length > 0
  const props = { abrir: setEd, mover: setA }, nomeDoMes = MESES[mes][0].toUpperCase() + MESES[mes].slice(1)
  return <><Titulo sub={v === 'mes' ? 'Dois cliques num dia criam uma pendência' : v === 'semana' ? 'Toque num bloco para mover, trocar ou tirar' : undefined} abas={<Abas nome="Como ver o calendário" atual={v} aoMudar={mudar1} itens={VISTAS} />}
      acao={<><button type="button" className="icone" aria-label={v === 'mes' ? 'Mês anterior' : v === 'ano' ? 'Ano anterior' : v === 'semana' ? 'Semana anterior' : '30 dias antes'} onClick={() => anda(-1)}><ChevronLeft size={20} /></button><button type="button" className="botao-2 b-hoje" onClick={() => setDia(h)}>Hoje</button><button type="button" className="icone" aria-label={v === 'mes' ? 'Próximo mês' : v === 'ano' ? 'Próximo ano' : v === 'semana' ? 'Próxima semana' : 'Próximos 30 dias'} onClick={() => anda(1)}><ChevronRight size={20} /></button>
        <MenuMais><button type="button" onClick={() => setNA(true)}>Noites de aula</button><button type="button" onClick={() => ir('ajustes/horarios')}>Horários e feriados</button><button type="button" onClick={() => ir('ajustes/agenda')}>Google Agenda</button><button type="button" onClick={() => ir('relatorio')}>Relatório do mês</button>{mudou && <button type="button" onClick={() => mudar(x => { delete x.trocas.semanas[seg] })}>Desfazer mudanças desta semana</button>}{sempre && <button type="button" onClick={() => mudar(x => { x.trocas.sempre = {} })}>Voltar todas as semanas ao padrão</button>}</MenuMais></>}>
      {v === 'ano' ? ano : v === 'semana' ? <>{curta(seg)} <i>a {curta(mais(seg, 6))}</i></> : <>{nomeDoMes} <i>{ano}</i></>}</Titulo>
    {v === 'mes' ? <Mes {...{ ano, mes, dia, setDia, criar }} itens={props} /> : v === 'semana' ? <Sete seg={seg} {...props} /> : v === 'lista' ? <Lista de={dia} {...props} />
      : <div className="ano">{MESES.map((n, m) => <button type="button" key={n} className="cartaz" onClick={() => { setDia(iso(new Date(ano, m, 1))); mudar1('mes') }}><b>{n}</b><Mini ano={ano} mes={m} com={new Set(marcados(e, iso(new Date(ano, m, 1)), iso(new Date(ano, m + 1, 0)), eventos).map(x => x.data))} /></button>)}</div>}
    {aberto && <Mover b={aberto} seg={seg} aoFechar={() => setA(null)} />}
    {ed && <EditarPendencia key={ed} id={ed} aoFechar={() => setEd(null)} />}
    {noitesAbre && <Noites seg={seg} fechar={() => setNA(false)} />}</>
}
function Noites({ seg, fechar }: { seg: string; fechar: () => void }) {
  const e = useEstado(), noites = noitesDe(e, seg), so = e.noitesDaSemana[seg] !== undefined
  return <Folha titulo="Noites de aula" aoFechar={fechar}><EscolherNoites valor={noites} aoMudar={v => mudar(x => { if (so) x.noitesDaSemana[seg] = v; else { x.config.noites = v; x.config.ferias = false } })} />
    <Chave nome="Só nesta semana" sub={so ? 'As outras semanas ficam como estavam' : 'Agora vale para todas as semanas'} on={so} aoMudar={on => mudar(x => { if (on) x.noitesDaSemana[seg] = [...noites]; else delete x.noitesDaSemana[seg] })} /></Folha>
}
const Mini = ({ ano, mes, com }: { ano: number; mes: number; com: Set<string> }) => <span className="mini" aria-hidden="true">{casas(ano, mes).map(d => { const k = iso(d); return d.getMonth() === mes ? <i key={k} className={`${com.has(k) ? 'tem' : ''}${k === hoje() ? ' e-hoje' : ''}`}>{d.getDate()}</i> : <i key={k} /> })}</span>
type Abre = { abrir: (id: string) => void; mover: (b: Bloco) => void }
function Mes({ ano, mes, dia, setDia, criar, itens }: { ano: number; mes: number; dia: string; setDia: (d: string) => void; criar: (c: Criacao) => void; itens: Abre }) {
  const e = useEstado(), h = hoje(), cs = casas(ano, mes).map(iso), eventos = useEventos(), xs = marcados(e, cs[0], cs.at(-1)!, eventos), doDia = [...xs.filter(x => x.data === dia), ...rotinaDo(e, dia)].sort((a, b) => (a.hora ?? '').localeCompare(b.hora ?? ''))
  return <div className="mes-e-dia"><section className="cartaz mes-g" aria-label={`${MESES[mes]} de ${ano}`}>{SEMANA.map(d => <b key={d} aria-hidden="true">{DIAS_CURTOS[d][0]}<i>{DIAS_CURTOS[d].slice(1)}</i></b>)}
      {cs.map(d => { const do_ = xs.filter(x => x.data === d), fer = do_.find(x => x.tipo === 'feriado'); return <button type="button" key={d} aria-pressed={d === dia} aria-current={d === h ? 'date' : undefined} aria-label={`${extenso(d)}${do_.length ? `, ${do_.length} ${do_.length === 1 ? 'marcado' : 'marcados'}` : ''}`} className={`${+d.slice(5, 7) - 1 === mes ? '' : 'fora'}${fer ? ' feriado' : ''}`} onClick={() => setDia(d)} onDoubleClick={() => criar({ o: 'pendencia', data: d })}>
        <span className="n-dia">{+d.slice(8)}</span><span className="pontos">{do_.slice(0, 3).map(x => <i key={x.id} className={`k-${x.tipo}`} />)}</span><span className="tiras">{do_.slice(0, 3).map(x => <em key={x.id} className={`k-${x.tipo}${x.feito ? ' feito' : ''}`}>{x.hora && `${falaHora(x.hora)} `}{x.nome}</em>)}{do_.length > 3 && <small>+{do_.length - 3} mais</small>}</span></button> })}</section>
    <section className="cartaz do-dia"><header><h2>{DIAS[diaSemana(dia)]}, {extenso(dia)}</h2></header>{doDia.length ? <ul className="itens">{doDia.map(m => <Item key={m.id} m={m} {...itens} />)}</ul> : <p className="nota-p">Nada marcado neste dia.</p>}<button type="button" className="botao-2 b-novo" onClick={() => criar({ o: 'pendencia', data: dia })}><Plus size={17} />Pendência</button></section></div>
}
function Sete({ seg, abrir, mover }: { seg: string } & Abre) {
  const e = useEstado(), h = hoje(), bs = semanaDe(e, seg), tipos = Object.fromEntries([1, 2, 3, 4, 5].map(d => [d, tiposDeNoite(noitesDe(e, seg), vezesEm(e, dataDoDia(seg, d)))[d]])), xs = marcados(e, seg, mais(seg, 6), useEventos()), celularNao = innerWidth > 899 || mais(seg, 6) < h
  return <div className="sete">{SEMANA.map(d => { const data = dataDoDia(seg, d), fer = xs.find(x => x.data === data && x.tipo === 'feriado'); return <details key={`${d}${data}`} open={data >= h || celularNao || undefined} className={`cartaz${data === h ? ' e-hoje' : ''}`}><summary><h3>{DIAS[d]}</h3><span>{curta(data)}</span><em>{fer ? fer.nome : tipos[d] && NOME_NOITE[tipos[d]]}</em><ChevronDown size={17} aria-hidden="true" /></summary>
    <ul>{[...bs.filter(b => b.dia === d && !['fixo', 'pausa'].includes(b.tipo)).map(b => ({ h: b.ini, k: b.id, t: b.tipo, n: b.nome, s: b.mudou ? 'mudou de lugar' : '', f: b.solto ? () => mover(b) : undefined })), ...xs.filter(x => x.data === data && x.tipo !== 'feriado').map(x => ({ h: x.hora ?? '', k: x.id, t: `marcado k-${x.tipo}`, n: x.nome, s: x.sub ?? '', f: x.pend ? () => abrir(x.pend!.id) : x.para ? () => ir(x.para!) : undefined }))].sort((a, b) => a.h.localeCompare(b.h)).map(x => <li key={x.k} className={`tipo-${x.t}`}><time>{x.h && falaHora(x.h)}</time>{x.f ? <button type="button" onClick={x.f}>{x.n}{x.s && <small>{x.s}</small>}</button> : <span>{x.n}</span>}</li>)}</ul></details> })}</div>
}
function Lista({ de, abrir, mover }: { de: string } & Abre) {
  const e = useEstado(), h = hoje(), xs = marcados(e, de, mais(de, 60), useEventos()), dias = [...new Set(xs.map(x => x.data))]
  if (!dias.length) return <Secao titulo="Próximos dias"><Vazio>Nada com data nos próximos 60 dias.</Vazio></Secao>
  return <section className="cartaz lista-dias">{dias.map(d => <div key={d}><h3>{d === h ? 'Hoje' : `${DIAS_CURTOS[diaSemana(d)]}, ${extenso(d)}`}</h3><ul className="itens">{xs.filter(x => x.data === d).map(m => <Item key={m.id} m={m} abrir={abrir} mover={mover} />)}</ul></div>)}</section>
}
