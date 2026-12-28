import { BookOpenCheck, CalendarPlus, Dumbbell, ListPlus, MoonStar, PenLine, Sparkles, Timer } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Revisao } from './Cartoes'
import { comecarFoco } from './Foco'
import { avisar, Folha, Vazio } from './Ui'
import { Historia, Um } from './Diario'
import { falaHora, hoje, mais, relativa } from '../lib/datas'
import { estado, mudar, novoId, useEstado } from '../lib/estado'
import { entender } from '../lib/frase'
import { falaRepete } from '../lib/pendencias'
import { paraHoje } from '../lib/revisao'
import { ir } from '../lib/rota'

export type Criacao = 'pendencia' | 'foco' | 'revisar' | 'dia'
export function guardarPendencia(texto: string, data?: string) {
  const x = entender(texto), d = x.data ?? data
  mudar(y => { y.pendencias.push({ id: novoId(), ...x, ...(d ? { data: d } : {}) }) })
  avisar(d ? `Guardei para ${relativa(d)}${x.hora ? `, ${falaHora(x.hora)}` : ''}.` : 'Guardei nas pendências.')
}
export function Lido({ texto }: { texto: string }) {
  const l = texto.trim() ? entender(texto) : null
  return l?.data ? <p className="nota-p" aria-live="polite">{l.texto}, {relativa(l.data)}{l.hora ? ` às ${falaHora(l.hora)}` : ''}{l.repete ? `, ${falaRepete(l.repete)}` : ''}</p> : null
}
function NovaPendencia({ fechar }: { fechar: () => void }) {
  const [t, setT] = useState(''), [d, setD] = useState<string | undefined>(hoje()), h = hoje()
  const ok = () => { if (!t.trim()) return; guardarPendencia(t, d); fechar() }
  return <Folha titulo="Nova pendência" aoFechar={fechar}><form className="coluna" onSubmit={x => { x.preventDefault(); ok() }}><input autoFocus value={t} onChange={x => setT(x.target.value)} aria-label="O que precisa fazer" placeholder="Ligar para a clínica sexta 14h" enterKeyHint="done" />
    <Lido texto={t} />{!entender(t).data && <div className="chips" role="group" aria-label="Quando">{([[h, 'Hoje'], [mais(h, 1), 'Amanhã'], [undefined, 'Sem data']] as const).map(([k, n]) => <button type="button" key={n} aria-pressed={d === k} onClick={() => setD(k)}>{n}</button>)}</div>}
    <button className="botao cheio" disabled={!t.trim()}>Guardar</button></form></Folha>
}
function Foco({ fechar }: { fechar: () => void }) {
  const comecar = (min: number, a: 'ita' | 'estudos' | 'facul', n: string) => { comecarFoco(a, n, min); fechar() }, [min, setM] = useState(25)
  return <Folha titulo="Começar um foco" aoFechar={fechar}><div className="chips" role="group" aria-label="Duração">{[15, 25, 45, 60].map(m => <button type="button" key={m} aria-pressed={m === min} onClick={() => setM(m)}>{m} min</button>)}</div>
    <div className="tres"><button type="button" className="botao-2" onClick={() => comecar(min, 'ita', 'ITA')}>ITA</button><button type="button" className="botao-2" onClick={() => comecar(min, 'estudos', 'Estudos')}>Cursos</button><button type="button" className="botao-2" onClick={() => comecar(min, 'facul', 'Faculdade')}>Faculdade</button></div></Folha>
}
export function Criando({ o, fechar }: { o: Criacao; fechar: () => void }) {
  const e = useEstado(), fila = useRef<string[]>()
  fila.current ??= paraHoje(e, hoje())
  if (o === 'pendencia') return <NovaPendencia fechar={fechar} />
  if (o === 'foco') return <Foco fechar={fechar} />
  if (o === 'dia') return <Folha titulo="Como foi" aoFechar={fechar}><Um qual="sono" titulo="Como dormi" /><Um qual="humor" titulo="Como estou" /><Historia /></Folha>
  return <Folha titulo={`5 minutos com a ${e.config.nomeLuma}`} aoFechar={fechar}>{fila.current.length ? <Revisao ids={fila.current} aoFim={fechar} /> : <Vazio>Nenhum cartão para hoje. Eles aparecem conforme você estuda.</Vazio>}</Folha>
}
/** O + da barra abre um leque com o que dá para criar daqui. */
export function Leque({ fechar, criar }: { fechar: () => void; criar: (c: Criacao) => void }) {
  const r = useRef<HTMLDialogElement>(null)
  useEffect(() => { const d = r.current!; if (!d.open) d.showModal(); return () => d.close() }, [])
  const prazo = () => { if (!estado().materias.length) avisar('Primeiro cadastre uma matéria.'); ir('faculdade') }
  const ops: [ReactNode, string, () => void][] = [
    [<ListPlus key="" />, 'Pendência', () => criar('pendencia')], [<Timer key="" />, 'Foco', () => criar('foco')], [<Sparkles key="" />, 'Revisar', () => criar('revisar')], [<Dumbbell key="" />, 'Treino', () => ir('treino')],
    [<PenLine key="" />, 'Erro', () => ir('ita/erros')], [<CalendarPlus key="" />, 'Prazo', prazo], [<MoonStar key="" />, 'Meu dia', () => criar('dia')], [<BookOpenCheck key="" />, 'Aula', () => { const id = estado().ultimoTopico; ir(id ? `topico/${id}` : 'estudos') }]]
  return <dialog ref={r} className="leque-fundo" aria-label="Criar" onCancel={x => { x.preventDefault(); fechar() }} onClick={fechar}><div className="leque">{ops.map(([ic, n, f], i) => <button type="button" key={n} style={{ animationDelay: `${i * 30}ms` }} onClick={x => { x.stopPropagation(); fechar(); f() }}>{ic}{n}</button>)}</div></dialog>
}
