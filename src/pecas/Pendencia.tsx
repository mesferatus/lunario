import { ArrowRight, Bell, CalendarDays, Check, ExternalLink, ListChecks, Pencil, Plus, Repeat, Sun, Timer, Trash2, Undo2, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { DIAS_CURTOS, diaSemana, hoje, mais, relativa, SEMANA } from '../lib/datas'
import { mudar, novoId, useEstado } from '../lib/estado'
import { alternar, falaRepete, levar } from '../lib/pendencias'
import type { Pendencia, Repete } from '../lib/tipos'
import { ir } from '../lib/rota'
import { comecarFoco } from './Foco'
import { avisar, Campo, Folha, Marca, PeEditar, type Acao } from './Ui'

/** o que vem embaixo do texto da pendência: repetição e quantas partes já foram */
export const Detalhe = ({ p }: { p: Pendencia }) => p.repete || p.sub?.length || p.de ? <small>{p.repete && <><Repeat size={13} aria-hidden="true" /> {falaRepete(p.repete)}</>}{p.repete && p.sub?.length ? ' · ' : ''}{!!p.sub?.length && `${p.sub.filter(s => s.feito).length} de ${p.sub.length}`}{p.de && ' de outro dia'}</small> : null
export const apagarPendencia = (p: Pendencia) => { mudar(x => { x.pendencias = x.pendencias.filter(y => y.id !== p.id) }); avisar(`“${p.texto}” apagada.`, () => mudar(x => { x.pendencias.push(p) })) }
export const levarPara = (p: Pendencia, data: string) => { mudar(x => { const y = x.pendencias.find(z => z.id === p.id); if (y) levar(y, data) }); avisar(`Ficou para ${relativa(data)}.`, () => mudar(x => { const y = x.pendencias.find(z => z.id === p.id); if (y) { if (p.data) y.data = p.data; else delete y.data } })) }
/** o que aparece ao segurar o dedo ou clicar com o botão direito numa pendência */
export const acoesDe = (p: Pendencia, abrir: () => void): Acao[] => { const h = hoje(); return [
  { nome: p.feita ? 'Reabrir' : 'Concluir', icone: p.feita ? <Undo2 size={17} /> : <Check size={17} />, faz: () => mudar(x => { alternar(x, p.id, h, novoId) }) }, { nome: 'Abrir', icone: <Pencil size={17} />, faz: abrir },
  ...(p.feita ? [] : [...(p.data === h ? [] : [{ nome: 'Para hoje', icone: <Sun size={17} />, faz: () => levarPara(p, h) }]), { nome: 'Adiar 1 dia', icone: <ArrowRight size={17} />, faz: () => levarPara(p, mais(p.data && p.data > h ? p.data : h, 1)) }, { nome: 'Adiar 1 semana', icone: <CalendarDays size={17} />, faz: () => levarPara(p, mais(p.data && p.data > h ? p.data : h, 7)) }, { nome: 'Foco de 25 min', icone: <Timer size={17} />, faz: () => comecarFoco('estudos', p.texto, 25) }]),
  { nome: 'Apagar', icone: <Trash2 size={17} />, perigo: true, faz: () => apagarPendencia(p) }] }
const TIPOS: [string, string, Repete | undefined][] = [['nao', 'Não repete', undefined], ['dia', 'Todo dia', { cada: 1, unidade: 'dia' }], ['uteis', 'De segunda a sexta', { cada: 1, unidade: 'semana', dias: [1, 2, 3, 4, 5] }], ['semana', 'Toda semana', { cada: 1, unidade: 'semana', dias: [] }], ['quinzena', 'A cada 2 semanas', { cada: 2, unidade: 'semana', dias: [] }], ['mes', 'Todo mês', { cada: 1, unidade: 'mes' }], ['outro', 'Outro intervalo', { cada: 3, unidade: 'dia' }]]
const tipoDe = (r?: Repete) => !r ? 'nao' : r.unidade === 'mes' ? r.cada === 1 ? 'mes' : 'outro' : r.unidade === 'dia' ? r.cada === 1 ? 'dia' : 'outro' : r.cada === 1 && r.dias?.join() === '1,2,3,4,5' ? 'uteis' : r.cada === 1 ? 'semana' : r.cada === 2 ? 'quinzena' : 'outro'

export function EditarPendencia({ id, aoFechar }: { id: string; aoFechar: () => void }) {
  const e = useEstado(), h = hoje(), p = e.pendencias.find(x => x.id === id), antes = useRef(p), [novo, setN] = useState(''), [tipo, setT] = useState(() => tipoDe(p?.repete))
  if (!p) return null
  const link = p.texto.match(/https?:\/\/[^\s<>"]+/)?.[0]
  const muda = (f: (x: Pendencia) => void) => mudar(y => { const z = y.pendencias.find(w => w.id === id); if (z) f(z) })
  const escolher = (k: string) => { setT(k); const r = TIPOS.find(t => t[0] === k)![2]; muda(x => { if (!r) { delete x.repete; return } x.data ??= h; x.repete = { ...r, ...(r.dias ? { dias: r.dias.length ? [...r.dias] : [diaSemana(x.data)] } : {}) } }) }
  const somar = () => { const t = novo.trim(); if (!t) return; muda(x => { (x.sub ??= []).push({ id: novoId(), t }) }); setN('') }
  const cancelar = () => { const a = antes.current; if (a) mudar(x => { const i = x.pendencias.findIndex(y => y.id === id); if (i >= 0) x.pendencias[i] = a }); aoFechar() }
  return <Folha titulo="Editar pendência" lado aoFechar={() => { somar(); aoFechar() }} rodape={<PeEditar apagar={() => { aoFechar(); apagarPendencia(p) }} meio={<button type="button" className="botao-3" onClick={() => { somar(); aoFechar(); comecarFoco('estudos', p.texto, 25) }}><Timer size={17} />Foco</button>} cancelar={cancelar} salvar={() => { somar(); aoFechar() }} />}><Campo nome="O que é"><textarea rows={2} defaultValue={p.texto} onBlur={x => { const v = x.target.value.trim(); if (v) muda(y => { y.texto = v }) }} /></Campo>
    {p.lista && e.listas.some(l => l.id === p.lista) && <button type="button" className="botao-2" onClick={() => { aoFechar(); ir(`listas/${p.lista}`) }}><ListChecks size={18} />Abrir a lista</button>}{link && <a className="botao-2" href={link} target="_blank" rel="noreferrer"><ExternalLink size={18} />Abrir o link</a>}
    <div className="dois"><Campo nome="Dia"><input type="date" value={p.data ?? ''} onChange={x => muda(y => { if (x.target.value) { y.data = x.target.value; delete y.repete?.diaMes } else if (!y.repete) { delete y.data; delete y.hora } })} /></Campo><Campo nome="Hora"><input type="time" value={p.hora ?? ''} onChange={x => muda(y => { if (x.target.value) { y.hora = x.target.value; y.data ??= h } else delete y.hora })} /></Campo></div>
    {p.hora && <Campo nome="Lembrete" sub={e.config.lembretes.ligado && e.config.lembretes.pendencias ? undefined : 'Os lembretes estão desligados em Ajustes'}><select value={p.avisar ?? 0} onChange={x => muda(y => { y.avisar = +x.target.value })}><option value={0}>Na hora</option><option value={10}>10 minutos antes</option><option value={30}>30 minutos antes</option><option value={60}>1 hora antes</option><option value={1440}>Um dia antes</option><option value={-1}>Sem lembrete</option></select></Campo>}
    <Campo nome="Repetir"><select value={tipo} onChange={x => escolher(x.target.value)}>{TIPOS.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></Campo>
    {p.repete?.unidade === 'semana' && tipo !== 'uteis' && <div className="noites" role="group" aria-label="Dias em que repete">{SEMANA.map(d => <button type="button" key={d} aria-pressed={!!p.repete!.dias?.includes(d)} onClick={() => muda(y => { const r = y.repete!, ds = r.dias ?? [], v = ds.includes(d) ? ds.filter(z => z !== d) : [...ds, d].sort((a, b) => a - b); if (v.length) r.dias = v })}>{DIAS_CURTOS[d]}</button>)}</div>}
    {tipo === 'outro' && p.repete && <div className="dois"><Campo nome="A cada"><input type="number" min={1} max={99} value={p.repete.cada} onChange={x => { const n = +x.target.value; if (n >= 1 && n <= 99) muda(y => { y.repete!.cada = Math.round(n) }) }} /></Campo><Campo nome="Unidade"><select value={p.repete.unidade} onChange={x => muda(y => { y.repete = { cada: y.repete!.cada, unidade: x.target.value as Repete['unidade'] } })}><option value="dia">dias</option><option value="semana">semanas</option><option value="mes">meses</option></select></Campo></div>}
    {p.repete && <p className="nota-p"><Bell size={15} aria-hidden="true" /> Ao concluir, a próxima já fica marcada.</p>}
    <h3>Partes</h3>
    {!!p.sub?.length && <ul className="itens">{p.sub.map(s => <li key={s.id} className={s.feito ? 'feito' : undefined}><Marca nome={s.t} feito={!!s.feito} aoMudar={() => muda(y => { const z = y.sub!.find(w => w.id === s.id)!; if (z.feito) delete z.feito; else z.feito = h })} /><span className="item-texto">{s.t}</span><button type="button" className="icone" aria-label={`Tirar ${s.t}`} onClick={() => muda(y => { y.sub = y.sub!.filter(w => w.id !== s.id); if (!y.sub.length) delete y.sub })}><X size={18} /></button></li>)}</ul>}
    <form className="rapida" onSubmit={x => { x.preventDefault(); somar() }}><input value={novo} onChange={x => setN(x.target.value)} aria-label="Nova parte" placeholder="Dividir em partes menores" enterKeyHint="done" /><button className="botao" aria-label="Adicionar parte"><Plus size={22} /></button></form>
  </Folha>
}
