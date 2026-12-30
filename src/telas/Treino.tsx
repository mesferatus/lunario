import { lumaVem } from '../pecas/Visita'
import { Protegido } from '../pecas/Tranca'
import { ChevronDown, Pencil, Repeat2, Square, Timer, TrendingUp } from 'lucide-react'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Abas, avisar, Barra, Campo, CampoNumero, Folha, Marca, mostra, Poucos, Secao, Titulo, Vazio } from '../pecas/Ui'
import { Anotar } from '../pecas/Anotar'
import { BotaoFoto, Foto } from '../pecas/Fotos'
import { Barras, Linha } from '../pecas/Grafico'
import { Contagem } from '../pecas/Contagem'
import { EditarFicha } from '../pecas/EditarFicha'
import { Boneco } from '../pecas/Boneco'
import { Miniatura, TrocarExercicio } from '../pecas/TrocarExercicio'
import { Cardio } from './Cardio'
import { comoFazer } from '../dados/opcoes'
import { FICHAS4, LEVE, ORIENTACOES, PREPARO, type Exercicio } from '../dados/treino'
import { curta, extenso, hoje, mais, segunda } from '../lib/datas'
import { estado, mudar, novoId, useEstado } from '../lib/estado'
import { tocar } from '../lib/som'
import { apagarFoto, useFoto } from '../lib/fotos'
import { avisarFim } from '../lib/avisos'
import type { Serie } from '../lib/tipos'
import { vibrar } from '../lib/nativo'
import { trocar } from '../lib/rota'
import { aquecer, bateu, proximaCarga, recordes, umaVez, type Sugestao } from '../lib/forca'
import { MeuPlano } from '../pecas/MeuPlano'
import { Alongar } from './Alongar'
import { diaDe, treinoLiberado, vezesEm } from '../lib/rotina'
import { ajustar, minutosDe, montarAjustado, type Ajuste, deveSubir, ehLeve, faixaMeta, fichasDe, gluteoPorSemana, historico, marcos, montar, proximaLetra, todasFichas, progressoEscondido, rapidoDemais, semanaDeTreino, tendencia, ultimaVez } from '../lib/treino'

// ---------- descanso ----------
let fim = 0; const fs = new Set<() => void>()
export const descansar = (s: number) => { fim = s ? Date.now() + s * 1000 : 0; void avisarFim('descanso', fim).catch(() => { /* sem permissão: fica só a faixa */ }); fs.forEach(f => f()) }
export function FaixaDescanso() {
  const ate = useSyncExternalStore(f => { fs.add(f); return () => { fs.delete(f) } }, () => fim), [, bate] = useState(0)
  useEffect(() => { if (!ate) return; const t = setInterval(() => { bate(n => n + 1); if (Date.now() >= ate) { vibrar([250, 120, 250]); descansar(0); avisar('Descanso terminado. Próxima série!') } }, 250); return () => clearInterval(t) }, [ate])
  if (!ate) return null
  const s = Math.max(0, Math.ceil((ate - Date.now()) / 1000))
  return <div className="faixa-foco faixa-tempo"><span><b>{Math.floor(s / 60)}:{String(s % 60).padStart(2, '0')}</b> de descanso</span><button type="button" className="texto-botao" onClick={() => descansar(s + 30)}>+30 s</button><button type="button" className="icone" aria-label="Parar o descanso" onClick={() => descansar(0)}><Square size={18} /></button></div>
}
const faixa = (x: Exercicio) => `${x.min === x.max ? x.min : `${x.min} a ${x.max}`}${x.unidade === 's' ? ' s' : ''}${x.lado ? ` ${x.lado}` : ''}`
const tempo = (s: number) => s >= 120 ? `${s / 60} min` : `${s} s`

/** a prévia abre um exercício por vez, com o boneco */
function Previa({ exs, letra }: { exs: Exercicio[]; letra: string }) {
  const [troca, setT] = useState<Exercicio | null>(null)
  return <><div className="previa">{exs.map(x => <details key={x.id} name="previa"><summary><Miniatura qual={x.desenho} /><span><b>{x.nome}</b><small>{x.series} × {faixa(x)}</small></span><ChevronDown size={19} aria-hidden="true" /></summary><Boneco nome={x.nome} qual={x.desenho} />{x.dica && <p className="dica">{x.dica}.</p>}<button type="button" className="botao-2" onClick={() => setT(x)}><Repeat2 size={18} />Escolher outro</button></details>)}</div>{troca && <TrocarExercicio x={troca} letra={letra} aoFechar={() => setT(null)} />}</>
}
/** os checks do preparo valem para o treino do dia, então moram na lista de feitos do dia */
function Preparo() {
  const e = useEstado(), h = hoje(), f = e.dias[h]?.feitos ?? [], n = PREPARO.filter(p => f.includes(p.id)).length
  return <details className="modulo preparo"><summary><span><b>Pré-ativação e pés</b><small>{n} de {PREPARO.length}, cerca de 8 min</small></span><ChevronDown size={20} aria-hidden="true" /></summary><ul className="itens">{PREPARO.map(p => <li key={p.id} className={f.includes(p.id) ? 'feito' : undefined}><Marca nome={p.nome} feito={f.includes(p.id)} aoMudar={() => mudar(x => { const d = (x.dias[h] ??= { feitos: [] }), i = d.feitos.indexOf(p.id); if (i < 0) d.feitos.push(p.id); else d.feitos.splice(i, 1) })} /><details><summary><span>{p.nome}<small>{p.quanto}</small></span><ChevronDown size={18} aria-hidden="true" /></summary><Boneco nome={p.nome} qual={p.desenho} />{p.seg && <Contagem seg={p.seg} vezes={p.vezes} nome={p.nome} aoFim={() => mudar(x => { const d = (x.dias[h] ??= { feitos: [] }); if (!d.feitos.includes(p.id)) d.feitos.push(p.id) })} />}</details></li>)}</ul></details>
}

function Aberto() {
  const e = useEstado(), t = e.treinoAberto!, f = todasFichas(e).find(x => x.letra === t.letra), exs = (f?.ex ?? []).filter(x => t.ex[x.id]).map(x => comoFazer(x, t.ex[x.id].nome)), [troca, setTroca] = useState<string | null>(null), daFicha = f?.ex.find(x => x.id === troca), todas = exs.flatMap(x => t.ex[x.id].series), feitas = todas.filter(s => s.ok).length
  const falta = (id: string) => t.ex[id].series.some(s => !s.ok), [aberto, setAb] = useState(() => exs.find(x => falta(x.id))?.id ?? exs[0]?.id), cartao = useRef<Record<string, HTMLElement | null>>({})
  /** fechou a última série: abre o próximo que ainda falta, na ordem da ficha */
  const segue = (id: string) => { const i = exs.findIndex(x => x.id === id), prox = [...exs.slice(i + 1), ...exs.slice(0, i)].find(x => falta(x.id)); if (!prox) return; setAb(prox.id); setTimeout(() => cartao.current[prox.id]?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }), 60) }
  const muda = (id: string, g: (x: { nome: string; series: Serie[] }) => void) => mudar(y => { const z = y.treinoAberto?.ex[id]; if (z) g(z) })
  const recorde = (id: string, i: number) => { const x = estado().treinoAberto?.ex[id], s = x?.series[i]; if (!x || !s) return; const b = bateu(e.treinos, x.nome, s, x.series.filter((_, k) => k !== i)); if (b) { vibrar([120, 60, 120]); tocar('festa'); avisar(b === 'carga' ? `Recorde! ${mostra(s.carga, 2)} kg é a sua maior carga em ${x.nome}.` : `Recorde de força em ${x.nome}: ${mostra(s.carga, 2)} kg × ${s.reps}.`) } }
  /** a Luma aparece para torcer na hora da última série */
  const torcer = (id: string) => { const x = estado().treinoAberto?.ex; if (!x?.[id]) return; const falta = (s: Serie[]) => s.filter(y => !y.ok).length, resta = falta(x[id].series), geral = Object.values(x).reduce((n, y) => n + falta(y.series), 0); if (geral === 1) lumaVem('A última do treino inteiro! Vai com calma e capricha.', 'treino'); else if (!geral) lumaVem('Fechou tudo! Agora é só terminar e descansar.', 'festa', 'viva'); else if (resta === 1 && x[id].series.length > 1) lumaVem('Última série! Tô torcendo daqui.', 'treino') }
  const terminar = () => { descansar(0); mudar(x => { const y = x.treinoAberto!, d = (x.dias[y.data] ??= { feitos: [] }); y.fim = new Date().toISOString(); x.treinos.push(y); delete x.treinoAberto; const id = d.corrido ? 'curto:treino' : diaDe(x, y.data).find(b => b.tipo === 'treino')?.id; if (id && !d.feitos.includes(id)) d.feitos.push(id) }); avisar('Treino guardado. Que bom que você foi!'); scrollTo(0, 0) }
  return <><div className="treino-topo"><p>{feitas} de {todas.length} séries</p><Barra v={feitas} total={todas.length} nome="Séries feitas" /></div>
    <Preparo />
    {exs.map((x, pos) => { const r = t.ex[x.id], u = ultimaVez(e.treinos, x.id, r.nome), antes = u?.series, subir = deveSubir(x, antes), on = x.id === aberto, ok = r.series.filter(s => s.ok).length, sug = (i: number): Sugestao | null => i > 0 && r.series[i - 1].ok ? proximaCarga(x, r.series[i - 1], ehLeve(semanaDeTreino(e.treinos, t.data)) || t.ajuste?.como === 'cansada') : null, vem = r.series.findIndex(s => !s.ok), dica = vem > 0 && x.unidade !== 's' ? sug(vem) : null
      return <section key={x.id} ref={el => { cartao.current[x.id] = el }} className={`exe${ok === r.series.length ? ' pronto' : ''}`}><header><h2><button type="button" className="exe-topo" aria-expanded={on} onClick={() => setAb(on ? '' : x.id)}>{!on && <Miniatura qual={x.desenho} />}<span>{r.nome}<small>{on ? `${r.series.length} × ${faixa(x)} · descanso de ${tempo(x.descanso)}` : `${ok} de ${r.series.length} séries`}</small></span><ChevronDown size={20} aria-hidden="true" /></button></h2>{on && <button type="button" className="icone" aria-label={`Trocar ${r.nome}`} title="Trocar por outro" onClick={() => setTroca(x.id)}><Repeat2 size={22} /></button>}</header>{on && <>
        <Boneco key={r.nome} nome={r.nome} qual={x.desenho} />
        {x.dica && <p className="dica">{x.dica}</p>}
        {antes && <p className="nota-p">Última vez, {curta(u!.data)}: {antes.map(s => `${s.carga ? `${mostra(s.carga, 2)} kg` : ''}${s.carga && s.reps ? ' × ' : ''}${s.reps ?? ''}`).filter(Boolean).join(', ')}</p>}
        {subir && <p className="subir"><TrendingUp size={18} />Você chegou no topo em todas. Hoje dá para subir a menor carga disponível.</p>}
        {x.unidade !== 's' && pos < 2 && x.max <= 12 && !ok && <Aquecer carga={r.series[0].carga ?? antes?.[0]?.carga} />}
        <ol className="series">{r.series.map((s, i) => <li key={i} className={s.ok ? 'feito' : undefined}><b>{i + 1}</b>
          {x.unidade !== 's' && <CampoNumero nome={`Carga da série ${i + 1} de ${r.nome}`} sufixo="kg" valor={s.carga} passo={mostra(sug(i)?.kg ?? r.series[i - 1]?.carga ?? antes?.[i]?.carga, 2)} aoMudar={n => muda(x.id, z => { z.series[i].carga = n })} />}
          <CampoNumero nome={`${x.unidade === 's' ? 'Segundos' : 'Repetições'} da série ${i + 1} de ${r.nome}`} sufixo={x.unidade === 's' ? 's' : 'reps'} valor={s.reps} passo={String(x.max)} aoMudar={n => muda(x.id, z => { z.series[i].reps = n })} />
          <Marca nome={`Série ${i + 1} de ${r.nome}`} feito={!!s.ok} aoMudar={() => { const on = !s.ok; muda(x.id, z => { const y = z.series[i]; y.ok = on; if (on) { y.reps ??= x.max; if (x.unidade !== 's') { const c = sug(i)?.kg ?? z.series[i - 1]?.carga ?? antes?.[i]?.carga; if (y.carga === undefined && c !== undefined) y.carga = c } } }); if (on) { recorde(x.id, i); torcer(x.id) } descansar(on ? x.descanso : 0) }} />
          {s.ok && x.unidade !== 's' && <div className="sobra" role="group" aria-label={`Quanto ainda dava na série ${i + 1} de ${r.nome}`}><small>Ainda dava</small>{[0, 1, 2, 3, 4].map(k => <button type="button" key={k} aria-pressed={s.sobra === k} onClick={() => muda(x.id, z => { const y = z.series[i]; if (y.sobra === k) delete y.sobra; else y.sobra = k })}>{k === 4 ? '4+' : k}</button>)}</div>}</li>)}</ol>
        {dica && dica.porque && <p className={`proxima ${dica.jeito}`} role="status"><TrendingUp size={18} aria-hidden="true" /><span>Próxima série: <b>{mostra(dica.kg, 2)} kg</b>. {dica.porque}</span></p>}
        {x.unidade === 's' && r.series.some(s => !s.ok) && <Contagem seg={x.max} nome={r.nome} aoFim={n => { const i = r.series.findIndex(s => !s.ok); muda(x.id, z => { z.series[i].reps = n; z.series[i].ok = true }); torcer(x.id); descansar(x.descanso); if (r.series.filter(s => !s.ok).length === 1) segue(x.id) }} />}
        <button type="button" className="texto-botao" onClick={() => descansar(x.descanso)}><Timer size={18} />Descansar {tempo(x.descanso)}</button>{ok === r.series.length && exs.some(y => falta(y.id)) && <button type="button" className="botao" onClick={() => segue(x.id)}>Próximo exercício</button>}</>}</section> })}
    <button type="button" className="botao cheio" disabled={!feitas} onClick={terminar}>Terminar treino</button>
    <button type="button" className="texto-botao" onClick={() => { const antes = t; descansar(0); mudar(x => { delete x.treinoAberto }); avisar('Treino descartado.', () => mudar(x => { x.treinoAberto = antes })) }}>Sair sem guardar</button>
    {daFicha && <TrocarExercicio x={daFicha} letra={t.letra} agora={t.ex[daFicha.id].nome} aoFechar={() => setTroca(null)} soHoje={nome => muda(daFicha.id, z => { if (z.nome === nome) return; z.nome = nome; for (const s of z.series) if (!s.ok) { delete s.carga; delete s.reps } })} />}</>
}

/** séries leves calculadas pela carga de hoje */
function Aquecer({ carga }: { carga?: number }) {
  const xs = aquecer(carga), [feito, setF] = useState<number[]>([])
  // ocupa sempre a mesma altura: aparecer no meio do toque tiraria a série de baixo do dedo
  if (!xs.length) return <p className="aquecer aquecer-vazio">Aquecimento<small>{carga ? 'Com essa carga, não precisa.' : 'Escreva a carga da série 1 para calcular.'}</small></p>
  return <details className="aquecer"><summary><span>Aquecer para {mostra(carga, 2)} kg<small>{xs.map(x => `${mostra(x.kg, 2)} kg × ${x.reps}`).join(', ')}</small></span><ChevronDown size={18} aria-hidden="true" /></summary><ul className="itens">{xs.map((x, i) => <li key={i} className={feito.includes(i) ? 'feito' : undefined}><Marca nome={`Aquecimento com ${mostra(x.kg, 2)} kg`} feito={feito.includes(i)} aoMudar={() => setF(f => f.includes(i) ? f.filter(y => y !== i) : [...f, i])} /><span className="item-texto">{mostra(x.kg, 2)} kg × {x.reps}</span></li>)}</ul><p className="nota-p">Meio minuto entre elas. Não contam como séries do treino.</p></details>
}
/** a maior carga e a força estimada de cada exercício */
function Recordes() {
  const xs = recordes(useEstado().treinos); if (!xs.length) return null
  return <Secao titulo="Recordes"><Poucos nome="recordes" classe="itens recordes" n={5} itens={xs.map(x => <li key={x.nome}><span className="item-texto">{x.nome}<small>{x.carga.reps ? `${x.carga.reps} ${x.carga.reps === 1 ? 'vez' : 'vezes'}, ` : ''}{curta(x.carga.data)}{x.forca && `. Força estimada: ${mostra(x.forca.kg, 1)} kg`}</small></span><b>{mostra(x.carga.kg, 2)} kg</b></li>)} /><p className="nota-p">A força estimada é quanto daria para levantar uma vez só. É uma conta pelas repetições: serve para comparar com você, não para testar na academia.</p></Secao>
}

const TEMPOS: [string, string][] = [['20', '20 min'], ['40', '40 min'], ['60', '60 min'], ['0', 'Sem pressa']], COMO: [string, string][] = [['', 'Normal'], ['cansada', 'Pouca energia'], ['apoiada', 'Só com apoio']]
/** O treino do dia no tamanho do dia: a prévia muda junto com as escolhas. */
function Ajustar({ exs, sem, letra, aoFechar, comecar }: { exs: Exercicio[]; sem: number; letra: string; aoFechar: () => void; comecar: (a: Ajuste) => void }) {
  const [min, setM] = useState('20'), [como, setC] = useState(''), a: Ajuste = { ...(+min ? { min: +min } : {}), ...(como ? { como: como as 'cansada' } : {}) }, xs = ajustar(exs, sem, a)
  return <Folha titulo={`Treino ${letra} de hoje`} aoFechar={aoFechar}><div className="grupo"><h3>Quanto tempo você tem?</h3><Abas nome="Tempo" atual={min} aoMudar={setM} itens={TEMPOS} /></div>
    <div className="grupo"><h3>Como você está?</h3><Abas nome="Como estou" atual={como} aoMudar={setC} itens={COMO} /><p className="nota-p">{como === 'cansada' ? 'Uma série a menos em cada exercício. Vá sem chegar no limite.' : como === 'apoiada' ? 'Só exercícios sentada, deitada ou no chão. Os de pé são trocados por outros do mesmo músculo.' : 'As séries da ficha, na ordem do que mais importa.'}</p></div>
    <ul className="itens ajuste" aria-live="polite">{xs.map(y => <li key={y.x.id}><span className="item-texto">{y.nome}<small>{y.series} {y.series === 1 ? 'série' : 'séries'}{y.nome !== y.x.nome && `, no lugar de ${y.x.nome}`}</small></span></li>)}</ul>
    <button type="button" className="botao cheio" disabled={!xs.length} onClick={() => comecar(a)}>Começar, cerca de {minutosDe(xs)} min</button></Folha>
}
function DoDia({ curto }: { curto: boolean }) {
  const e = useEstado(), h = hoje(), libera = treinoLiberado(e, h), fichas = fichasDe(e), letras = fichas.map(x => x.letra), prox = proximaLetra(e.treinos, letras.join('')), [quer, setL] = useState(prox), letra = letras.includes(quer) ? quer : prox, sem = semanaDeTreino(e.treinos, h), f = fichas.find(x => x.letra === letra)!, [ed, setEd] = useState(false), [aj, setAj] = useState(curto), gl = gluteoPorSemana(e, h), feito = e.treinos.some(t => t.data === h && t.fim)
  if (e.treinoAberto) return <Aberto />
  const falta = !(e.prontoTreino.roupa && e.prontoTreino.academia)
  if (!libera) return <><section className="destaque"><div><p>Por enquanto</p><h2>Movimento leve ou descanso</h2><p>{falta ? 'O treino abre quando os dois itens abaixo estiverem marcados.' : `A academia começa na segunda semana, em ${extenso(mais(segunda(e.config.inicio), 7))}.`}</p></div></section>
    <Secao titulo="Antes de começar"><ul className="itens">{([['roupa', 'Comprei top e short', 'p-roupa'], ['academia', 'Escolhi a academia', 'p-academia']] as const).map(([k, n, p]) => <li key={k} className={e.prontoTreino[k] ? 'feito' : undefined}><Marca nome={n} feito={!!e.prontoTreino[k]} aoMudar={() => mudar(x => { const y = x.pendencias.find(z => z.id === p); if (x.prontoTreino[k]) { delete x.prontoTreino[k]; if (y) delete y.feita } else { x.prontoTreino[k] = h; if (y) y.feita = h } })} /><span className="item-texto">{n}</span></li>)}</ul></Secao><Fichas /></>
  const comecar = (a?: Ajuste) => { setAj(false); mudar(x => { x.treinoAberto = a ? montarAjustado(letra, sem, h, novoId(), a, fichasDe(x)) : montar(letra, sem, h, novoId(), false, fichasDe(x)) }); scrollTo(0, 0) }
  const hojeFeito = e.treinos.filter(t => t.data === h && t.fim && t.letra !== 'D').at(-1)
  return <>{hojeFeito && !hojeFeito.sentiu && <Sentiu id={hojeFeito.id} />}{feito && <p className="nota-p">Você já treinou hoje. O próximo da fila é o {prox}.</p>}
    <Abas nome="Treino" atual={letra} aoMudar={setL} itens={letras.map(x => [x, x === prox ? `${x}, o próximo` : x])} />
    <><section className="destaque"><div><p>Treino {letra}</p><h2>{f.nome}</h2><p>{sem <= 2 ? `Semana ${sem} de adaptação: 2 séries por exercício, com folga.` : ehLeve(sem) ? 'Semana leve: metade das séries.' : `Cerca de ${letras.length > 3 ? 60 : 70} min.`}</p></div></section>
        <div className="par"><button type="button" className="botao-2" onClick={() => setAj(true)}>Ajustar ao meu dia</button><button type="button" className="botao" disabled={!f.ex.length} onClick={() => comecar()}>{curto ? 'Treino completo' : 'Começar'}</button></div>
        <Preparo /><Previa key={letra} exs={f.ex} letra={letra} /><button type="button" className="botao-2" onClick={() => setEd(true)}><Pencil size={17} />Mudar a ficha {letra}</button></>
    {gl.some(x => x.v) && <Secao titulo="Séries de glúteo"><p><b>{gl.at(-1)!.v}</b> nesta semana{gl.at(-2)!.v > 0 && `, ${gl.at(-2)!.v} na passada`}.</p><Barras nome="Séries de glúteo por semana" itens={gl.map(x => [curta(x.data), x.v])} /></Secao>}{ed && <EditarFicha letra={letra} aoFechar={() => setEd(false)} />}{aj && <Ajustar exs={f.ex} sem={sem} letra={letra} aoFechar={() => setAj(false)} comecar={comecar} />}
    <details className="dobra"><summary>Como fazer</summary><ul>{ORIENTACOES.map(o => <li key={o}>{o}</li>)}</ul></details></>
}
const LUGARES = ['Pé', 'Joelho', 'Quadril', 'Lombar', 'Ombro'], QUANTO = ['Nada', 'Um pouco', 'Médio', 'Bastante']
/** aparece uma vez, depois de terminar; dá para pular */
function Sentiu({ id }: { id: string }) {
  const [onde, setO] = useState(LUGARES[0]), por = (quanto: number) => { mudar(x => { const t = x.treinos.find(y => y.id === id); if (t) t.sentiu = { onde: quanto ? onde : '', quanto } }); avisar(quanto >= 2 ? 'Anotado. No próximo, reduza a carga ou use a alternativa. Se continuar, procure um profissional.' : 'Anotado.') }
  return <Secao titulo="Algum incômodo depois do treino?"><div className="chips" role="group" aria-label="Onde">{LUGARES.map(l => <button type="button" key={l} aria-pressed={l === onde} onClick={() => setO(l)}>{l}</button>)}</div><div className="quatro" role="group" aria-label="Quanto">{QUANTO.map((n, i) => <button type="button" className="botao-2" key={n} onClick={() => por(i)}>{n}</button>)}</div></Secao>
}
const Fichas = () => <Secao titulo="As fichas"><Preparo />{fichasDe(useEstado()).map(f => <details key={f.letra} className="modulo"><summary><span><b>Treino {f.letra}</b><small>{f.nome}</small></span><ChevronDown size={20} aria-hidden="true" /></summary><Previa exs={f.ex} letra={f.letra} /></details>)}<details className="dobra"><summary>Como fazer</summary><ul>{ORIENTACOES.map(o => <li key={o}>{o}</li>)}</ul></details></Secao>

function Cargas() {
  const e = useEstado(), fichas = todasFichas(e), xs = fichas.flatMap(f => f.ex.flatMap(x => [...new Set([x.nome, ...e.treinos.flatMap(t => t.ex[x.id] ? [t.ex[x.id].nome] : [])])].map(nome => ({ id: x.id, nome, letra: f.letra })))).map(x => ({ ...x, h: historico(e.treinos, x.id, x.nome), forca: e.treinos.filter(t => t.fim && t.ex[x.id]?.nome === x.nome).map(t => ({ data: t.data, v: Math.round(Math.max(0, ...t.ex[x.id].series.filter(s => s.ok).map(umaVez)) * 2) / 2 })).filter(p => p.v > 0) })).filter(x => x.h.length), [a, setA] = useState('')
  if (!xs.length) return <Vazio>Depois do primeiro treino com carga, a evolução de cada exercício aparece aqui.</Vazio>
  const at = xs.find(x => x.id + x.nome === a) ?? [...xs].sort((x, y) => y.h.length - x.h.length)[0]
  return <><Secao titulo={at.nome}><Linha nome={`Carga de ${at.nome}`} unidade="kg" pontos={at.h} />{at.h.length > 1 && at.h.at(-1)!.v > at.h[0].v && <p>De {mostra(at.h[0].v, 2)} para {mostra(at.h.at(-1)!.v, 2)} kg desde {extenso(at.h[0].data)}.</p>}</Secao>
    {at.forca.length > 1 && <Secao titulo="Força estimada"><Linha nome={`Força estimada de ${at.nome}`} unidade="kg" pontos={at.forca} /></Secao>}
    <Campo nome="Ver outro exercício"><select value={at.id + at.nome} onChange={x => setA(x.target.value)}>{xs.map(x => <option key={x.id + x.nome} value={x.id + x.nome}>{x.letra}: {x.nome}</option>)}</select></Campo><Recordes />
    <Secao titulo="Treinos feitos"><ul className="datas">{e.treinos.filter(t => t.fim).slice(-12).reverse().map(t => <li key={t.id}><time>{curta(t.data)}</time><span>{t.letra === 'D' ? LEVE.nome : `Treino ${t.letra}, ${fichas.find(f => f.letra === t.letra)?.nome.toLowerCase()}`}{t.curto ? ', versão de 30 min' : ''}{t.sentiu && t.sentiu.quanto > 0 && <small>{t.sentiu.onde}: {QUANTO[t.sentiu.quanto].toLowerCase()}</small>}</span></li>)}</ul></Secao></>
}

const Quadro = ({ id, data }: { id: string; data: string }) => { const u = useFoto(id); return u ? <img src={u} alt={`Foto de ${extenso(data)}`} /> : <p className="nota-p">Esta foto não está neste aparelho.</p> }
function Comparar({ fotos, aoFechar }: { fotos: { data: string; foto: string }[]; aoFechar: () => void }) {
  const [par, setP] = useState([0, fotos.length - 1])
  return <Folha titulo="Lado a lado" aoFechar={aoFechar} larga><div className="lado-a-lado">{par.map((k, i) => <div key={i}><select aria-label={i ? 'Foto da direita' : 'Foto da esquerda'} value={k} onChange={x => setP(p => p.map((v, j) => j === i ? +x.target.value : v))}>{fotos.map((f, j) => <option key={f.data} value={j}>{extenso(f.data)}</option>)}</select><Quadro key={fotos[k].foto} id={fotos[k].foto} data={fotos[k].data} /></div>)}</div></Folha>
}
function Corpo() {
  const e = useEstado(), h = hoje(), c = e.corpo, [ed, setEd] = useState<'peso' | 'medidas' | 'dados' | null>(null), t = tendencia(c.pesos), agora = t.at(-1)?.v, ini = c.pesos[0]?.kg, fx = agora && c.meta ? faixaMeta(agora, c.meta) : null, bom = progressoEscondido(e)
  const [kg, setKg] = useState<number>(), [m, setM] = useState<{ cintura?: number; quadril?: number; coxa?: number; foto?: string }>({})
  const comFoto = c.medidas.filter(x => x.foto).map(x => ({ data: x.data, foto: x.foto! })), [lado, setLado] = useState(false)
  const pesoVelho = !c.pesos.length || c.pesos.at(-1)!.data <= mais(h, -7), medVelha = !c.medidas.length || c.medidas.at(-1)!.data <= mais(h, -28)
  return <><p className="nota-p">Tudo desta tela fica só neste aparelho.</p>
    {bom && <p className="subir"><TrendingUp size={18} />{bom}</p>}
    {rapidoDemais(c.pesos) && <p className="cuidado-aviso">A média caiu mais de 1 kg por semana nas últimas três. Vale comer melhor e conversar com um profissional.</p>}
    <Secao titulo="Peso" acao={<button type="button" className="texto-botao" onClick={() => setEd('peso')}>Registrar</button>}>
      {c.pesos.length ? <Linha nome="Tendência do peso" unidade="kg" pontos={t} fundo={c.pesos.map(p => ({ data: p.data, v: p.kg }))} /> : <Vazio>Uma vez por semana já basta. A linha mostra o rumo, não o sobe e desce de cada dia.</Vazio>}
      {pesoVelho && c.pesos.length > 0 && <p className="nota-p">Já faz uma semana do último registro.</p>}
      {fx && <p>No ritmo de referência, a meta chega entre {fx.min} e {fx.max} semanas.</p>}
      {ini && c.meta && marcos(ini, c.meta).length > 0 && <ul className="marcos">{marcos(ini, c.meta).map(k => <li key={k} className={agora! <= k ? 'feito' : undefined}>{mostra(k)} kg</li>)}</ul>}</Secao>
    <Secao titulo="Medidas" acao={<button type="button" className="texto-botao" onClick={() => setEd('medidas')}>Registrar</button>}>
      {c.medidas.length ? <div className="tabela" tabIndex={0} role="region" aria-label="Medidas"><table><thead><tr><th>Dia</th><th>Cintura</th><th>Quadril</th><th>Coxa</th><th>Foto</th></tr></thead><tbody>{[...c.medidas].reverse().map(x => <tr key={x.data}><td>{curta(x.data)}</td><td>{mostra(x.cintura)}</td><td>{mostra(x.quadril)}</td><td>{mostra(x.coxa)}</td><td>{x.foto && <Foto id={x.foto} nome={`Foto de ${extenso(x.data)}`} aoTirar={() => { void apagarFoto(x.foto!); mudar(y => { delete y.corpo.medidas.find(z => z.data === x.data)!.foto }) }} />}</td></tr>)}</tbody></table></div> : <Vazio>Medidas e foto, uma vez por mês.</Vazio>}
      {medVelha && c.medidas.length > 0 && <p className="nota-p">Já faz um mês das últimas medidas.</p>}
      {comFoto.length > 1 && <button type="button" className="botao-2" onClick={() => setLado(true)}>Comparar fotos lado a lado</button>}</Secao>{lado && <Comparar fotos={comFoto} aoFechar={() => setLado(false)} />}
    <Secao titulo="Plano alimentar"><p className="nota-p">Espaço para o plano que um nutricionista passar.</p><Anotar id="plano" dica="Cole ou escreva o plano aqui" /></Secao>
    <button type="button" className="botao-2" onClick={() => setEd('dados')}>Altura e meta</button>
    {ed === 'peso' && <Folha titulo="Peso de hoje" aoFechar={() => setEd(null)}><CampoNumero nome="Peso em kg" sufixo="kg" valor={kg} aoMudar={setKg} /><button type="button" className="botao cheio" onClick={() => { if (!kg) return avisar('Digite o peso.'); mudar(x => { x.corpo.pesos = [...x.corpo.pesos.filter(p => p.data !== h), { data: h, kg }] }); setKg(undefined); setEd(null) }}>Guardar</button>
      {c.pesos.length > 0 && <button type="button" className="texto-botao" onClick={() => { const u = c.pesos.at(-1)!; mudar(x => { x.corpo.pesos.pop() }); setEd(null); avisar('Último registro apagado.', () => mudar(x => { x.corpo.pesos.push(u) })) }}>Apagar o último registro</button>}</Folha>}
    {ed === 'medidas' && <Folha titulo="Medidas de hoje" aoFechar={() => setEd(null)}>{(['cintura', 'quadril', 'coxa'] as const).map(k => <Campo key={k} nome={k[0].toUpperCase() + k.slice(1)}><CampoNumero nome={`${k} em cm`} sufixo="cm" valor={m[k]} aoMudar={n => setM(x => ({ ...x, [k]: n }))} /></Campo>)}{m.foto ? <Foto id={m.foto} /> : <BotaoFoto aoGuardar={foto => setM(x => ({ ...x, foto }))} />}
      <button type="button" className="botao cheio" onClick={() => { if (!m.cintura && !m.quadril && !m.coxa && !m.foto) return avisar('Preencha pelo menos uma medida.'); mudar(x => { const a = x.corpo.medidas.find(y => y.data === h); if (a) Object.assign(a, m); else x.corpo.medidas.push({ data: h, ...m }) }); setM({}); setEd(null) }}>Guardar</button></Folha>}
    {ed === 'dados' && <Folha titulo="Altura e meta" aoFechar={() => setEd(null)}><Campo nome="Altura"><CampoNumero nome="Altura em cm" sufixo="cm" valor={c.altura} aoMudar={n => mudar(x => { x.corpo.altura = n })} /></Campo><Campo nome="Meta"><CampoNumero nome="Meta em kg" sufixo="kg" valor={c.meta} aoMudar={n => mudar(x => { x.corpo.meta = n })} /></Campo><button type="button" className="botao cheio" onClick={() => setEd(null)}>Pronto</button></Folha>}</>
}

/** quantos treinos por semana e com quais fichas: muda as fichas e o calendário daqui para a frente */
function Escala({ aoFechar }: { aoFechar: () => void }) {
  const e = useEstado(), h = hoje(), v = e.escala.vezes, feito = e.treinos.some(t => t.data === h && t.fim)
  const [meu, setMeu] = useState(false), minha = !!e.escala.minha
  const troca = (n: number, doPlano = false) => { if (n === v && doPlano === minha) return aoFechar(); const antes = e.escala; mudar(x => { x.escala = { vezes: n, era: vezesEm(e, mais(h, -1)), desde: feito ? mais(h, 1) : h, ...(doPlano ? { minha: true } : {}) } }); avisar(n === 1 ? 'Agora é um treino por semana.' : `Agora são ${n} treinos por semana.`, () => mudar(x => { x.escala = antes })); aoFechar() }
  if (meu) return <MeuPlano aoFechar={() => setMeu(false)} usar={n => troca(n, true)} />
  return <Folha titulo="Treinos por semana" aoFechar={aoFechar}><p>As cargas e os treinos feitos continuam guardados, e dá para voltar quando quiser.</p>
    {([[3, 'Corpo todo, com foco em glúteo', 'Fichas A, B e C. Um dia de descanso entre os treinos na maior parte das semanas.', fichasDe({ ...e, escala: { vezes: 3 } })], [4, 'Perna e parte de cima, alternando', 'Fichas 1 a 4, um pouco mais curtas. Glúteo em três delas. O quarto treino entra numa noite de estudo, antes do ITA.', FICHAS4]] as const).map(([n, t, d, fs]) => <section key={n} className={`cartaz escala${n === v && !minha ? ' on' : ''}`}><h3>{n} vezes por semana</h3><p><b>{t}</b></p><p>{d}</p><ol>{fs.map(f => <li key={f.letra}><b>{f.letra}</b>{f.nome}</li>)}</ol><button type="button" className={n === v && !minha ? 'botao-2 cheio' : 'botao cheio'} onClick={() => troca(n)}>{n === v && !minha ? 'É a de agora' : `Usar a de ${n} vezes`}</button></section>)}
    <section className={`cartaz escala${minha ? ' on' : ''}`}><h3>Do meu jeito</h3><p>De 1 a 6 dias, com as fichas e os exercícios que você escolher.</p>{e.planoMeu.length > 0 && <ol>{e.planoMeu.map(p => <li key={p.id}><b>{p.id}</b>{p.nome}</li>)}</ol>}<button type="button" className="botao-2 cheio" onClick={() => setMeu(true)}>{e.planoMeu.length ? 'Abrir o meu plano' : 'Montar o meu plano'}</button></section></Folha>
}

export function Treino({ aba = 'hoje' }: { aba?: string }) {
  const k = aba === 'curto' ? 'hoje' : aba, e = useEstado(), [esc, setE] = useState(false)
  return <><Titulo sub="A ordem segue o último feito, mesmo se faltar um dia." acao={!e.treinoAberto && k === 'hoje' && <button type="button" className="botao-2" aria-label={`${e.escala.vezes} ${e.escala.vezes === 1 ? 'treino' : 'treinos'} por semana. Mudar`} onClick={() => setE(true)}>{e.escala.vezes}× por semana<ChevronDown size={17} aria-hidden="true" /></button>}>Treino</Titulo>
    <Abas nome="Partes do treino" atual={k} aoMudar={x => trocar(`treino/${x}`)} itens={[['hoje', 'Hoje'], ['cardio', 'Cardio'], ['alongar', 'Alongar'], ['cargas', 'Cargas'], ['corpo', 'Corpo']]} />
    {esc && <Escala aoFechar={() => setE(false)} />}
    {k === 'cardio' ? <Cardio /> : k === 'alongar' ? <Alongar /> : k === 'cargas' ? <Cargas /> : k === 'corpo' ? <Protegido parte="corpo"><Corpo /></Protegido> : <DoDia curto={aba === 'curto'} />}</>
}
