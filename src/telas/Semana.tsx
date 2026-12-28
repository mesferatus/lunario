import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { avisar, Campo, Chave, Folha, Secao, Titulo } from '../pecas/Ui'
import { curta, DIAS, DIAS_CURTOS, diaSemana, duracao, extenso, falaHora, hoje, hora, iso, ler, mais, mesAno, minutos, segunda, SEMANA } from '../lib/datas'
import { proximaVez } from '../lib/cuidados'
import { feriadosDe } from '../lib/feriados'
import { useEventos } from '../lib/fonteAgenda'
import { proximaData } from '../lib/pendencias'
import { mudar, useEstado } from '../lib/estado'
import { colide, dataDoDia, NOME_NOITE, noitesDe, semanaDe, tiposDeNoite } from '../lib/rotina'
import type { Bloco, Estado, Evento, Troca } from '../lib/tipos'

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
  return <Folha titulo={b.nome} aoFechar={aoFechar}><p className="nota-p">{DIAS[b.dia]}, das {falaHora(b.ini)} às {falaHora(b.fim)} ({duracao(dura)})</p>
    <Campo nome="Dia"><select value={dia} onChange={x => setDia(+x.target.value)}>{SEMANA.map(d => <option key={d} value={d}>{DIAS[d]}</option>)}</select></Campo>
    <Campo nome="Começa às"><input type="time" value={ini} onChange={x => { if (x.target.value) setIni(x.target.value) }} /></Campo>
    <Chave nome="Mudar em todas as semanas" sub={sempre ? 'Vale daqui em diante' : 'Só nesta semana'} on={sempre} aoMudar={setS} />
    {outros.length > 0 && <p className="nota-p" role="status">{troca ? `Nesse horário está ${troca.nome}. Os dois trocam de lugar.` : `Não cabe: nesse horário tem ${outros[0].nome}.`}</p>}
    <button type="button" className="botao cheio" disabled={outros.length > 0 && !troca || dia === b.dia && ini === b.ini} onClick={mover}>{troca ? 'Trocar os dois' : 'Mover'}</button>
    <button type="button" className="botao-2 cheio" onClick={() => gravar({ [b.id]: { cancelado: true } })}>{sempre ? 'Tirar de todas as semanas' : 'Cancelar só nesta semana'}</button></Folha>
}

export function datasDoMes(e: Estado, ano: number, mes: number, eventos: Evento[] = []) {
  const pre = `${ano}-${String(mes + 1).padStart(2, '0')}`, xs: { data: string; nome: string }[] = []
  for (const f of feriadosDe(e, ano)) if (f.data.startsWith(pre)) xs.push({ data: f.data, nome: 'facultativo' in f && f.facultativo ? `${f.nome}, ponto facultativo` : f.nome })
  for (const v of eventos) if (v.data.startsWith(pre)) xs.push({ data: v.data, nome: v.ini ? `${v.nome}, ${falaHora(v.ini)}` : v.nome })
  for (const c of e.cuidados) if (c.marcado?.data.startsWith(pre)) xs.push({ data: c.marcado.data, nome: `${c.nome}${c.marcado.hora ? `, ${falaHora(c.marcado.hora)}` : ''}` })
  for (const m of e.metas) if (m.prazo?.startsWith(pre)) xs.push({ data: m.prazo, nome: `Prazo: ${m.nome}` })
  for (const d of e.datas) if (d.data?.startsWith(pre)) xs.push({ data: d.data, nome: d.nome })
  for (const m of e.materias) for (const p of m.prazos) if (p.data.startsWith(pre)) xs.push({ data: p.data, nome: `${p.nome} (${m.nome})` })
  for (const p of e.pendencias) if (!p.feita && !p.largada && p.data) { if (p.data.startsWith(pre)) xs.push({ data: p.data, nome: p.texto }); if (p.repete && p.repete.unidade !== 'dia' && !(p.repete.dias && p.repete.dias.length > 2)) for (let d = proximaData(p.repete, p.data, p.data), i = 0; d.slice(0, 7) <= pre && i < 400; d = proximaData(p.repete, d, d), i++) if (d.startsWith(pre)) xs.push({ data: d, nome: p.texto }) }
  for (const c of e.cuidados) { const p = c.grupo === 'corpo' ? proximaVez(c) : undefined; if (p?.startsWith(pre)) xs.push({ data: p, nome: c.nome }) }
  if (e.config.provaIta?.startsWith(pre)) xs.push({ data: e.config.provaIta, nome: 'Prova do ITA' })
  return xs.sort((a, b) => a.data.localeCompare(b.data))
}
function Mes() {
  const e = useEstado(), h = hoje(), [ref, setRef] = useState(() => ler(`${h.slice(0, 7)}-01`)), a = ref.getFullYear(), m = ref.getMonth(), datas = datasDoMes(e, a, m, useEventos()), dias = new Date(a, m + 1, 0).getDate(), vago = (ref.getDay() + 6) % 7
  return <Secao titulo={mesAno(iso(ref))} acao={<span className="linha-botoes"><button type="button" className="icone" aria-label="Mês anterior" onClick={() => setRef(new Date(a, m - 1, 1))}><ChevronLeft size={22} /></button><button type="button" className="icone" aria-label="Próximo mês" onClick={() => setRef(new Date(a, m + 1, 1))}><ChevronRight size={22} /></button></span>}>
    <div className="mes" aria-hidden="true">{SEMANA.map(d => <b key={d}>{DIAS_CURTOS[d][0]}</b>)}{Array.from({ length: vago }, (_, i) => <span key={`v${i}`} />)}{Array.from({ length: dias }, (_, i) => { const d = iso(new Date(a, m, i + 1)); return <span key={d} className={`${d === h ? 'e-hoje' : ''}${datas.some(x => x.data === d) ? ' tem' : ''}`}>{i + 1}</span> })}</div>
    {datas.length ? <ul className="datas">{datas.map((d, i) => <li key={i}><time>{curta(d.data)}</time><span>{d.nome}</span></li>)}</ul> : <p className="nota-p">Nenhuma data marcada neste mês.</p>}
  </Secao>
}

export function Semana() {
  const e = useEstado(), h = hoje(), [seg, setSeg] = useState(() => segunda(h < e.config.inicio ? e.config.inicio : h)), [aberto, setA] = useState<Bloco | null>(null)
  const bs = semanaDe(e, seg), noites = noitesDe(e, seg), tipos = tiposDeNoite(noites), soEsta = e.noitesDaSemana[seg] !== undefined, mudou = Object.keys(e.trocas.semanas[seg] ?? {}).length > 0, sempre = Object.keys(e.trocas.sempre).length > 0, eventos = useEventos(), livres = feriadosDe(e, +seg.slice(0, 4)).concat(feriadosDe(e, +mais(seg, 6).slice(0, 4))), tr = e.config.trabalho
  return <><Titulo sub="Toque num bloco para mover, trocar ou cancelar.">Semana</Titulo>
    <div className="navega"><button type="button" className="icone" aria-label="Semana anterior" onClick={() => setSeg(mais(seg, -7))}><ChevronLeft size={24} /></button><h2>{curta(seg)} a {curta(mais(seg, 6))}</h2><button type="button" className="icone" aria-label="Próxima semana" onClick={() => setSeg(mais(seg, 7))}><ChevronRight size={24} /></button></div>
    <Secao titulo="Noites de aula"><EscolherNoites valor={noites} aoMudar={v => mudar(x => { if (soEsta) x.noitesDaSemana[seg] = v; else { x.config.noites = v; x.config.ferias = false } })} />
      <Chave nome="Só nesta semana" sub={soEsta ? 'As outras semanas ficam como estavam' : 'Agora vale para todas as semanas'} on={soEsta} aoMudar={on => mudar(x => { if (on) x.noitesDaSemana[seg] = [...noites]; else delete x.noitesDaSemana[seg] })} /></Secao>
    <div className="sete">{SEMANA.map(d => { const data = dataDoDia(seg, d); return <section key={d} className={data === h ? 'e-hoje' : undefined}><header><h3>{DIAS[d]}</h3><span>{curta(data)}</span>{livres.find(f => f.data === data) ? <em>{livres.find(f => f.data === data)!.nome}</em> : tipos[d] && <em>{NOME_NOITE[tipos[d]]}</em>}</header>
      <ul>{bs.filter(b => b.dia === d && !['fixo', 'pausa'].includes(b.tipo)).map(b => <li key={b.id} className={`tipo-${b.tipo}`}><time>{falaHora(b.ini)}</time>{b.solto ? <button type="button" onClick={() => setA(b)}>{b.nome}{b.mudou && <small>mudou de lugar</small>}</button> : <span>{b.nome}</span>}</li>)}{eventos.filter(v => v.data === data).map(v => <li key={v.id} className="tipo-agenda"><time>{v.ini ? falaHora(v.ini) : 'dia todo'}</time><span>{v.nome}</span></li>)}</ul></section> })}</div>
    {(mudou || sempre) && <div className="linha-botoes">{mudou && <button type="button" className="botao-2" onClick={() => mudar(x => { delete x.trocas.semanas[seg] })}>Desfazer mudanças desta semana</button>}{sempre && <button type="button" className="botao-2" onClick={() => mudar(x => { x.trocas.sempre = {} })}>Voltar todas ao padrão</button>}</div>}
    <Mes />
    {aberto && <Mover b={aberto} seg={seg} aoFechar={() => setA(null)} />}
    <p className="nota-p">{diaSemana(h) === 0 ? 'Hoje é dia de planejar a semana.' : `De segunda a sexta: acordar às ${falaHora(e.config.horas.acordar)}, fretado às ${falaHora(tr.ida)} e trabalho das ${falaHora(tr.entrada)} às ${falaHora(tr.saida)}. Hoje é ${extenso(h)}.`}</p></>
}
