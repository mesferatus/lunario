import { BookOpenCheck, CalendarDays, Check, CircleCheck, Clock, Droplet, GraduationCap, ListChecks, MoonStar, NotebookPen, PenLine, Repeat, Sparkles, Timer, Wallet } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Revisao } from './Cartoes'
import { comecarFoco } from './Foco'
import { EditarPendencia } from './Pendencia'
import type { Repete } from '../lib/tipos'
import { Microfone, somar } from './Microfone'
import { daqui, mudarDaqui } from '../lib/aparelho'
import { Abas, avisar, Chave, Folha, Vazio } from './Ui'
import { maisAgua } from './Agua'
import { Historia, Um } from './Diario'
import { curta, DIAS_CURTOS, diaSemana, falaHora, hoje, mais, relativa } from '../lib/datas'
import { estado, mudar, novoId, useEstado } from '../lib/estado'
import { entender } from '../lib/frase'
import { falaRepete } from '../lib/pendencias'
import { paraHoje } from '../lib/revisao'
import { ir } from '../lib/rota'

export type Tipo = 'pendencia' | 'prazo' | 'data'
export interface Criacao { o: Tipo | 'foco' | 'revisar' | 'dia'; data?: string }
export function guardarPendencia(texto: string, data?: string) {
  const x = entender(texto, undefined, data), d = x.data ?? data
  mudar(y => { y.pendencias.push({ id: novoId(), ...x, ...(d ? { data: d } : {}) }) })
  avisar(d ? `Guardei para ${relativa(d)}${x.hora ? `, ${falaHora(x.hora)}` : ''}.` : 'Guardei nas pendências.')
}
export function Lido({ texto }: { texto: string }) {
  const l = texto.trim() ? entender(texto) : null
  return l?.data ? <p className="nota-p" aria-live="polite">{l.texto}, {relativa(l.data)}{l.hora ? ` às ${falaHora(l.hora)}` : ''}{l.repete ? `, ${falaRepete(l.repete)}` : ''}</p> : null
}
const REPETE: [string, Repete | undefined][] = [['Não', undefined], ['Todo dia', { cada: 1, unidade: 'dia' }], ['Toda semana', { cada: 1, unidade: 'semana' }], ['Todo mês', { cada: 1, unidade: 'mes' }]]
const EXEMPLO: Record<Tipo, string> = { pendencia: 'Ligar para a clínica sexta 14h', prazo: 'Prova de estatística 12/03', data: 'Aniversário da Ana 05/12' }
/** Criação rápida: um campo só, que entende data, hora e repetição enquanto a pessoa escreve. */
function Rapida({ tipo, dia, fechar }: { tipo: Tipo; dia?: string; fechar: () => void }) {
  const e = useEstado(), h = hoje(), [k, setK] = useState(tipo), [t, setT] = useState(''), [d, setD] = useState<string | undefined>(dia ?? (tipo === 'pendencia' ? h : undefined)), [hora, setHora] = useState(''), [rep, setRep] = useState(0), [mat, setMat] = useState(e.materias[0]?.id), [trab, setTrab] = useState(false), [det, setDet] = useState<string | null>(null), campo = useRef<HTMLInputElement>(null)
  const l = entender(t, undefined, d), dita = !!l.data && l.data !== (d ?? h), data = l.data ?? d, hr = l.hora ?? (hora || undefined), prox = (alvo: number) => mais(h, (alvo - diaSemana(h) + 7) % 7 || 7), trava = !t.trim() || k !== 'pendencia' && !data || k === 'prazo' && !mat
  const criar = (abrir?: boolean) => {
    if (trava) return campo.current?.focus()
    const id = novoId()
    if (k === 'pendencia') { const r = l.repete ?? REPETE[rep][1], dd = data ?? (r || hr ? h : undefined); mudar(x => { x.pendencias.push({ id, texto: l.texto, ...(dd ? { data: dd } : {}), ...(hr ? { hora: hr } : {}), ...(r ? { repete: r.unidade === 'semana' && !r.dias ? { ...r, dias: [diaSemana(dd!)] } : { ...r } } : {}) }) }); if (abrir) return setDet(id); avisar(dd ? `Guardei para ${relativa(dd)}${hr ? `, ${falaHora(hr)}` : ''}.` : 'Guardei nas pendências.') }
    else if (k === 'prazo') { const nome = hr ? `${l.texto}, ${falaHora(hr)}` : l.texto; mudar(x => { x.materias.find(m => m.id === mat)!.prazos.push({ id, nome, data: data!, tipo: trab ? 'trabalho' : 'prova' }) }); avisar('Prazo guardado.'); if (abrir) ir('faculdade') }
    else { mudar(x => { x.datas.push({ id, nome: l.texto, data }) }); avisar('Data guardada.'); if (abrir) ir('metas/datas') }
    fechar()
  }
  if (det) return <EditarPendencia id={det} aoFechar={fechar} />
  return <Folha titulo="Criar" classe="folha-rapida" aoFechar={fechar} topo={<Abas nome="O que criar" atual={k} aoMudar={x => { setK(x as Tipo); campo.current?.focus() }} itens={[['pendencia', 'Pendência'], ['prazo', 'Prazo'], ['data', 'Data']]} />}
    rodape={<><button type="button" className="botao-3" disabled={trava} onClick={() => criar(true)}>Mais detalhes</button><span className="vao" /><button type="button" className="botao" disabled={trava} onClick={() => criar()}><Check size={18} />Criar</button></>}>
    <form className="rapida grande-voz" onSubmit={x => { x.preventDefault(); criar() }}><input ref={campo} autoFocus className="grande" value={t} onChange={x => setT(x.target.value)} aria-label="O que precisa fazer" placeholder={EXEMPLO[k]} enterKeyHint="done" /><Microfone dica={EXEMPLO[k]} aoTexto={x => setT(y => somar(y, x))} /></form>
    <div className="fichinhas" aria-live="polite"><span><CalendarDays size={14} aria-hidden="true" />{data ? `${DIAS_CURTOS[diaSemana(data)]} ${curta(data)}` : 'Sem data'}</span>{hr && <span><Clock size={14} aria-hidden="true" />{falaHora(hr)}</span>}{k === 'pendencia' && (l.repete || rep > 0) && <span><Repeat size={14} aria-hidden="true" />{l.repete ? falaRepete(l.repete) : REPETE[rep][0].toLowerCase()}</span>}</div>
    <div className="grupo"><span>Quando</span><div className="chips" role="group" aria-label="Quando">{([[h, 'Hoje'], [mais(h, 1), 'Amanhã'], [prox(6), 'Sábado'], [prox(1), 'Próx. segunda'], ...(k === 'pendencia' ? [[undefined, 'Sem data']] : [])] as [string | undefined, string][]).map(([v, n]) => <button type="button" key={n} aria-pressed={data === v} disabled={dita} onClick={() => setD(v)}>{n}</button>)}</div>
      <div className="dois"><input type="date" aria-label="Escolher o dia" disabled={dita} value={data ?? ''} onChange={x => setD(x.target.value || undefined)} />{k === 'pendencia' && <input type="time" aria-label="Hora" disabled={!!l.hora} value={hr ?? ''} onChange={x => setHora(x.target.value)} />}</div></div>
    {k === 'pendencia' && !l.repete && <div className="grupo"><span>Repetir</span><div className="chips" role="group" aria-label="Repetir">{REPETE.map(([n], i) => <button type="button" key={n} aria-pressed={rep === i} onClick={() => setRep(i)}>{n}</button>)}</div></div>}
    {k === 'prazo' && (e.materias.length ? <><div className="grupo"><span>Matéria</span><div className="chips" role="group" aria-label="Matéria">{e.materias.map(m => <button type="button" key={m.id} aria-pressed={mat === m.id} onClick={() => setMat(m.id)}>{m.nome}</button>)}</div></div><div className="grupo"><span>Tipo</span><div className="chips" role="group" aria-label="Tipo"><button type="button" aria-pressed={!trab} onClick={() => setTrab(false)}>Prova</button><button type="button" aria-pressed={trab} onClick={() => setTrab(true)}>Trabalho</button></div></div></> : <button type="button" className="botao-2" onClick={() => { fechar(); ir('faculdade') }}>Cadastrar a primeira matéria</button>)}
    <p className="dica-p">Escreva do seu jeito: <b>amanhã</b>, <b>sexta</b>, <b>05/12</b>, <b>14h</b>, <b>todo dia</b>. Enter salva.</p></Folha>
}
function Foco({ fechar }: { fechar: () => void }) {
  const comecar = (min: number, a: 'ita' | 'estudos' | 'facul', n: string) => { mudarDaqui({ focoCheio: cheio }); comecarFoco(a, n, min); fechar() }, [min, setM] = useState(25), [cheio, setC] = useState(() => !!daqui().focoCheio)
  return <Folha titulo="Começar um foco" aoFechar={fechar}><div className="chips" role="group" aria-label="Duração">{[15, 25, 45, 60].map(m => <button type="button" key={m} aria-pressed={m === min} onClick={() => setM(m)}>{m} min</button>)}</div>
    <div className="tres"><button type="button" className="botao-2" onClick={() => comecar(min, 'ita', 'ITA')}>ITA</button><button type="button" className="botao-2" onClick={() => comecar(min, 'estudos', 'Estudos')}>Cursos</button><button type="button" className="botao-2" onClick={() => comecar(min, 'facul', 'Faculdade')}>Faculdade</button></div><Chave nome="Sem distração" sub="Só o tempo na tela, com a lua enchendo" on={cheio} aoMudar={setC} /></Folha>
}
export function Criando({ c, fechar }: { c: Criacao; fechar: () => void }) {
  const e = useEstado(), fila = useRef<string[]>()
  fila.current ??= paraHoje(e, hoje())
  if (c.o === 'foco') return <Foco fechar={fechar} />
  if (c.o === 'dia') return <Folha titulo="Meu dia" aoFechar={fechar}><Um qual="sono" titulo="Como dormi" /><Um qual="humor" titulo="Como estou" /><Historia /></Folha>
  if (c.o === 'revisar') return <Folha titulo={`5 minutos com a ${e.config.nomeLuma}`} aoFechar={fechar}>{fila.current.length ? <Revisao ids={fila.current} aoFim={fechar} /> : <Vazio>Nenhum cartão para hoje. Eles aparecem conforme você estuda.</Vazio>}</Folha>
  return <Rapida tipo={c.o} dia={c.data} fechar={fechar} />
}
/** O + da barra abre um leque com o que dá para criar. */
export function Leque({ fechar, criar }: { fechar: () => void; criar: (c: Criacao) => void }) {
  const r = useRef<HTMLDialogElement>(null)
  useEffect(() => { const d = r.current!; if (!d.open) d.showModal(); return () => d.close() }, [])
  const ops: [ReactNode, string, () => void][] = [
    [<CircleCheck key="" />, 'Pendência', () => criar({ o: 'pendencia' })], [<ListChecks key="" />, 'Lista', () => ir('listas')], [<GraduationCap key="" />, 'Prazo', () => criar({ o: 'prazo' })], [<CalendarDays key="" />, 'Data', () => criar({ o: 'data' })], [<PenLine key="" />, 'Erro', () => ir('ita/erros')],
    [<Timer key="" />, 'Foco', () => criar({ o: 'foco' })], [<Sparkles key="" />, 'Revisar', () => criar({ o: 'revisar' })], [<MoonStar key="" />, 'Meu dia', () => criar({ o: 'dia' })], [<BookOpenCheck key="" />, 'Aula', () => { const id = estado().ultimoTopico; ir(id ? `topico/${id}` : 'estudos') }],
    [<Wallet key="" />, 'Gasto', () => ir('gastos')], [<NotebookPen key="" />, 'Diário', () => ir('diario')], [<Droplet key="" />, 'Água', () => maisAgua(estado().bem.copo)]]
  return <dialog ref={r} className="leque-fundo" aria-label="Criar" onCancel={x => { x.preventDefault(); fechar() }} onClick={fechar}><div className="leque" role="menu">{ops.map(([ic, n, f], i) => <button type="button" role="menuitem" key={n} style={{ animationDelay: `${i * 30}ms` }} onClick={x => { x.stopPropagation(); fechar(); f() }}>{ic}{n}</button>)}</div></dialog>
}
