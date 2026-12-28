import { Plus, X } from 'lucide-react'
import { useState } from 'react'
import { extenso, hoje, minutos } from '../lib/datas'
import { mudar, useEstado } from '../lib/estado'
import { feriadosDe } from '../lib/feriados'
import { atualizarAgenda, desligarAgenda, ligarAgenda, temAgenda, useAgenda } from '../lib/fonteAgenda'
import { avisar, Campo, Chave, Secao } from './Ui'

const HORAS = [['ida', 'Saio de casa'], ['entrada', 'Começo o trabalho'], ['almoco', 'Almoço'], ['volta', 'Volto do almoço'], ['saida', 'Saio do trabalho'], ['casa', 'Chego em casa']] as const
/** ida, trabalho e volta de segunda a sexta */
export function Trabalho() {
  const c = useEstado().config, t = c.trabalho
  const muda = (k: (typeof HORAS)[number][0], v: string) => {
    if (!v) return
    const n = { ...t, [k]: v }, fila = [c.horas.acordar, ...HORAS.map(([x]) => n[x])]
    if (fila.some((x, i) => i > 0 && minutos(x) <= minutos(fila[i - 1]))) return avisar('Os horários precisam seguir a ordem do dia.')
    if (minutos(n.casa) > minutos('18:30')) return avisar('A noite começa às 18h30. Chegar depois disso ainda não cabe na semana montada.')
    mudar(x => { x.config.trabalho = n })
  }
  return <details className="dobra"><summary>Fretado e trabalho</summary><div className="tres">{HORAS.map(([k, n]) => <Campo key={k} nome={n}><input type="time" value={t[k]} onChange={x => muda(k, x.target.value)} /></Campo>)}</div></details>
}
export function Folgas() {
  const e = useEstado(), c = e.config, h = hoje(), [data, setD] = useState(''), [nome, setN] = useState(''), ano = +h.slice(0, 4)
  const proximos = [...feriadosDe(e, ano), ...feriadosDe(e, ano + 1)].filter(f => f.data >= h && !c.folgas.some(x => x.data === f.data)).slice(0, 5)
  const por = () => { if (!data) return avisar('Escolha o dia.'); mudar(x => { x.config.folgas = [...x.config.folgas.filter(f => f.data !== data), { data, nome: nome.trim() || 'Folga' }].sort((a, b) => a.data.localeCompare(b.data)) }); setD(''); setN('') }
  return <Secao titulo="Feriados e folgas" id="feriados"><Chave nome="Feriados nacionais" sub="Nesses dias a semana já vem sem trabalho" on={c.feriados} aoMudar={v => mudar(x => { x.config.feriados = v })} />
    {proximos.length > 0 && <p className="nota-p">Próximos: {proximos.map(f => `${f.nome}, ${extenso(f.data)}${f.facultativo ? ' (facultativo)' : ''}`).join('; ')}.</p>}
    <div className="dois"><Campo nome="Dia de folga"><input type="date" min={h} value={data} onChange={x => setD(x.target.value)} /></Campo><Campo nome="Motivo, se quiser"><input value={nome} maxLength={40} placeholder="Férias, feriado da cidade" onChange={x => setN(x.target.value)} /></Campo></div>
    <button type="button" className="botao-2" onClick={por}><Plus size={18} />Guardar folga</button>
    {c.folgas.some(f => f.data >= h) && <ul className="itens">{c.folgas.filter(f => f.data >= h).map(f => <li key={f.data}><span className="item-texto">{f.nome}<small>{extenso(f.data)}</small></span><button type="button" className="icone" aria-label={`Tirar ${f.nome}`} onClick={() => mudar(x => { x.config.folgas = x.config.folgas.filter(y => y.data !== f.data) })}><X size={19} /></button></li>)}</ul>}</Secao>
}
export function Agenda() {
  const g = useAgenda(), [url, setU] = useState(''), [indo, setI] = useState(false)
  if (!temAgenda) return null
  const faz = async (f: () => Promise<void>, ok: string) => { setI(true); try { await f(); avisar(ok) } catch (x) { avisar(x instanceof Error && x.message ? x.message : 'Não consegui abrir a agenda. Confira a internet.') } setI(false) }
  return <Secao titulo="Google Agenda" id="agenda">{g ? <><p>Ligada, com {g.eventos.length} {g.eventos.length === 1 ? 'evento' : 'eventos'} nos próximos meses. Eles aparecem em Início e na Semana.</p><div className="linha-botoes"><button type="button" className="botao-2" disabled={indo} onClick={() => void faz(() => atualizarAgenda(true), 'Agenda atualizada.')}>{indo ? 'Buscando…' : 'Atualizar agora'}</button><button type="button" className="texto-botao" onClick={() => void desligarAgenda().then(() => avisar('Agenda desligada deste aparelho.'))}>Desligar</button></div></>
    : <><p>Mostra os seus compromissos junto do dia. O app só lê, nunca escreve.</p><details className="dobra"><summary>Como pegar o endereço</summary><ol><li>No computador, abra calendar.google.com e entre em Configurações.</li><li>Na coluna da esquerda, toque no nome da sua agenda.</li><li>Em “Integrar agenda”, copie o “Endereço secreto no formato iCal”.</li></ol><p>Quem tem esse endereço vê a sua agenda. O Lunário guarda só neste aparelho, fora do backup.</p></details>
      <form className="coluna" onSubmit={x => { x.preventDefault(); void faz(() => ligarAgenda(url), 'Agenda ligada.') }}><Campo nome="Endereço secreto"><input type="password" autoComplete="off" value={url} onChange={x => setU(x.target.value)} placeholder="https://calendar.google.com/…/basic.ics" /></Campo><button className="botao-2" disabled={indo || !url.trim()}>{indo ? 'Conferindo…' : 'Ligar'}</button></form></>}</Secao>
}
