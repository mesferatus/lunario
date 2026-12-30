import { HeartPulse, Pause, Play, Plus, Square } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { avisarFim } from '../lib/avisos'
import { corridoDe, ESFORCO, FALA, faixaDoPulso, minutosPorSemana, parteDoRitmo, pausar, pulsoDe, relogio, ritmoDe, tipoDe, TIPOS } from '../lib/cardio'
import { curta, duracao, hoje } from '../lib/datas'
import { estado, mudar, novoId, useEstado } from '../lib/estado'
import { telaAcesa, vibrar } from '../lib/nativo'
import { ir } from '../lib/rota'
import { diaDe } from '../lib/rotina'
import { tocar } from '../lib/som'
import type { SessaoCardio } from '../lib/plano'
import type { Cardio as Sessao, CardioAberto } from '../lib/tipos'
import { Barras, Linha } from '../pecas/Grafico'
import { AR_LIVRE, Percurso } from '../pecas/Percurso'
import { CartaoPlano } from '../pecas/PlanoCardio'
import { Abas, avisar, Barra, Campo, CampoNumero, Folha, mostra, Poucos, Secao } from '../pecas/Ui'

const media = (xs: number[]) => Math.round(xs.reduce((a, b) => a + b, 0) / xs.length)
/** a meta avisa mesmo com a tela apagada; em pausa, não */
const agendar = () => { const c = estado().cardioAberto; void avisarFim('cardio', c?.desde && c.meta ? c.desde + (c.meta * 60 - c.corrido) * 1000 : 0).catch(() => { /* sem permissão: fica só a tela */ }) }
const alternar = () => { mudar(e => { const c = e.cardioAberto; if (!c) return; if (c.desde) pausar(c); else c.desde = Date.now() }); vibrar(); agendar() }
const useSegundos = (c?: CardioAberto) => { const [, bate] = useState(0), corre = !!c?.desde; useEffect(() => { if (!corre) return; const t = setInterval(() => bate(n => n + 1), 500); return () => clearInterval(t) }, [corre]); return c ? corridoDe(c) : 0 }

/** faixa no pé das outras telas enquanto a sessão corre */
export function FaixaCardio({ aqui }: { aqui: boolean }) {
  const c = useEstado().cardioAberto, s = useSegundos(aqui ? undefined : c); if (!c || aqui) return null
  return <div className="faixa-foco faixa-tempo"><button type="button" className="faixa-abre" onClick={() => ir('treino/cardio')}><b>{relogio(s)}</b> {tipoDe(c.tipo).nome}{!c.desde && ', em pausa'}</button><button type="button" className="icone" aria-label={c.desde ? 'Pausar o cardio' : 'Continuar o cardio'} onClick={alternar}>{c.desde ? <Pause size={19} /> : <Play size={19} />}</button></div>
}

function Pulso({ aoGuardar, aoFechar }: { aoGuardar: (bpm: number) => void; aoFechar: () => void }) {
  const e = useEstado(), [ts, setT] = useState<number[]>([]), [mao, setM] = useState<number>(), bpm = pulsoDe(ts), vale = mao ?? bpm, ano = new Date().getFullYear(), f = vale ? faixaDoPulso(vale, e.corpo.nasceu, ano) : undefined
  // parou por mais de 3 s: começa outra contagem
  const toque = () => { const n = performance.now(); vibrar(8); setM(undefined); setT(v => v.length && n - v.at(-1)! > 3000 ? [n] : [...v, n].slice(-40)) }
  return <Folha titulo="Medir o pulso" aoFechar={aoFechar}><p>Ache o pulso no pescoço ou no punho e toque no botão a cada batida.</p>
    <button type="button" className="pulso-toque" onPointerDown={toque} onKeyDown={x => { if (!x.repeat && (x.key === ' ' || x.key === 'Enter')) { x.preventDefault(); toque() } }}><HeartPulse size={30} aria-hidden="true" /><b aria-live="polite">{bpm ?? (ts.length ? '…' : 'Toque')}</b><small>{bpm ? 'batidas por minuto' : ts.length ? `continue, ${Math.max(1, 6 - ts.length)} ${6 - ts.length > 1 ? 'toques' : 'toque'}` : 'no ritmo do coração'}</small></button>
    {f && <p className="nota-p" role="status">Cerca de {f.p}% do seu máximo estimado: esforço {f.nome}.</p>}
    <div className="dois"><Campo nome="Ou digite"><CampoNumero nome="Batidas por minuto" sufixo="bpm" valor={mao} aoMudar={n => { if (n !== undefined && (n < 35 || n > 230)) return avisar('Confira o número: ele costuma ficar entre 40 e 200.'); setM(n && Math.round(n)) }} /></Campo><Campo nome="Ano em que nasci"><CampoNumero nome="Ano em que nasci" passo="para a faixa" valor={e.corpo.nasceu} aoMudar={n => { if (n && (n < 1920 || n > ano - 10)) return avisar('Confira o ano.'); mudar(x => { if (n) x.corpo.nasceu = Math.round(n); else delete x.corpo.nasceu }) }} /></Campo></div>
    <p className="nota-p">O ano fica só neste aparelho e serve para estimar o esforço. É uma média, não um limite médico.</p>
    <button type="button" className="botao cheio" disabled={!vale} onClick={() => { aoGuardar(vale!); aoFechar() }}>Guardar {vale ? `${vale} bpm` : ''}</button></Folha>
}

function Correndo({ c }: { c: CardioAberto }) {
  const plano = useEstado().planoCardio, correr = !!c.plano && plano?.id === c.plano && plano.obj === 'correr', s = useSegundos(c), meta = c.meta ? c.meta * 60 : 0, bateu = meta > 0 && s >= meta, r = c.ritmo && !bateu ? parteDoRitmo(c.ritmo, s) : undefined, [pulso, setP] = useState(false), [fim, setF] = useState(false), t = tipoDe(c.tipo), ja = useRef(bateu), fase = useRef(r?.forte)
  useEffect(() => { telaAcesa(true, 'cardio'); return () => telaAcesa(false, 'cardio') }, [])
  useEffect(() => { if (bateu && !ja.current) { ja.current = true; vibrar([250, 120, 250]); tocar('festa'); avisar('Meta alcançada! Pode desacelerar ou seguir.') } }, [bateu])
  useEffect(() => { if (fase.current !== undefined && r && r.forte !== fase.current) { vibrar(r.forte ? [180, 80, 180] : 300); tocar('feito') } fase.current = r?.forte }, [r?.forte]) // eslint-disable-line react-hooks/exhaustive-deps
  const terminar = () => { mudar(e => { if (e.cardioAberto) pausar(e.cardioAberto) }); agendar(); setF(true) }
  const largar = () => { const a = { ...c, corrido: s, desde: undefined }; mudar(e => { delete e.cardioAberto }); agendar(); avisar('Sessão descartada.', () => mudar(e => { e.cardioAberto = a })) }
  return <><section className={`cardio-topo${r ? r.forte ? ' forte' : ' leve' : ''}`}><p>{t.nome}{!c.desde && ', em pausa'}</p><b role="timer" aria-label="Tempo de cardio">{relogio(s)}</b>
      {r ? <p aria-live="polite"><strong>{r.forte ? correr ? 'Corra' : 'Forte' : correr ? 'Caminhe' : 'Leve'}</strong>, troca em {relogio(r.falta)}</p> : <p>{meta ? bateu ? `Meta de ${c.meta} min alcançada` : `Faltam ${relogio(meta - s)}` : 'Tempo livre'}</p>}
      {meta > 0 && <Barra v={Math.min(s, meta)} total={meta} nome="Quanto da meta" />}
      <div className="par"><button type="button" className="botao-2" onClick={alternar}>{c.desde ? <><Pause size={19} />Pausar</> : <><Play size={19} />Continuar</>}</button><button type="button" className="botao" onClick={terminar}><Square size={17} />Terminar</button></div></section>
    {AR_LIVRE.includes(c.tipo) && <Percurso c={c} s={s} />}
    <Secao titulo="Pulso" acao={<button type="button" className="texto-botao" onClick={() => setP(true)}><HeartPulse size={18} />Medir</button>}><p className="nota-p">{c.bpms?.length ? `Medidas desta sessão: ${c.bpms.join(', ')} bpm.` : 'Se quiser, meça no meio e no fim. Sem medir, o teste da fala já diz a intensidade.'}</p></Secao>
    <button type="button" className="texto-botao" onClick={largar}>Sair sem guardar</button>
    {pulso && <Pulso aoFechar={() => setP(false)} aoGuardar={n => { mudar(e => { if (e.cardioAberto) (e.cardioAberto.bpms ??= []).push(n) }); avisar(`${n} bpm anotados.`) }} />}
    {fim && <Registro nova ini={{ id: c.id, tipo: c.tipo, data: c.data, seg: s, ...(c.plano ? { plano: c.plano } : {}), ...(c.km && c.km >= .05 ? { km: +c.km.toFixed(2) } : {}), ...(c.bpms?.length ? { bpm: media(c.bpms), bpmMax: Math.max(...c.bpms) } : {}) }} aoFechar={() => setF(false)} aoGuardar={() => { mudar(e => { delete e.cardioAberto }); agendar() }} />}</>
}

/** o que foi feito: serve para terminar, anotar depois e corrigir */
function Registro({ ini, nova, aoFechar, aoGuardar }: { ini: Sessao; nova?: boolean; aoFechar: () => void; aoGuardar?: () => void }) {
  const [x, setX] = useState(ini), por = (p: Partial<Sessao>) => setX(y => ({ ...y, ...p })), h = hoje(), [pulso, setP] = useState(false), agora = useRef(x); agora.current = x
  const limpa = (s: Sessao): Sessao => Object.fromEntries(Object.entries(s).filter(([, v]) => v !== undefined && v !== '')) as unknown as Sessao
  // espera o campo aberto guardar o que foi digitado
  const guardar = () => setTimeout(() => {
    const s = limpa(agora.current); if (s.seg < 1) return avisar('Diga quantos minutos foram.')
    mudar(e => { const i = e.cardio.findIndex(c => c.id === s.id); if (i >= 0) e.cardio[i] = s; else e.cardio.push(s); e.cardio.sort((a, b) => a.data.localeCompare(b.data))
      if (nova) { const b = diaDe(e, s.data).find(y => y.tipo === 'leve'); if (b) { const d = (e.dias[s.data] ??= { feitos: [] }); if (!d.feitos.includes(b.id)) d.feitos.push(b.id) } } })
    aoGuardar?.(); aoFechar(); avisar(nova ? `${duracao(Math.max(1, Math.round(s.seg / 60)))} de cardio guardados.` : 'Sessão corrigida.')
  })
  return <Folha titulo={nova ? 'Guardar o cardio' : 'Editar o cardio'} aoFechar={aoFechar}>
    <div className="dois"><Campo nome="O que foi"><select value={x.tipo} onChange={y => por({ tipo: y.target.value })}>{TIPOS.map(t => <option key={t.id} value={t.id}>{t.nome}</option>)}</select></Campo><Campo nome="Dia"><input type="date" max={h} value={x.data} onChange={y => { if (y.target.value && y.target.value <= h) por({ data: y.target.value }) }} /></Campo>
      <Campo nome="Minutos"><CampoNumero nome="Minutos" sufixo="min" valor={x.seg ? +(x.seg / 60).toFixed(1) : undefined} aoMudar={n => por({ seg: Math.round(Math.min(n ?? 0, 1440) * 60) })} /></Campo><Campo nome="Distância"><CampoNumero nome="Distância" sufixo="km" valor={x.km} aoMudar={n => por({ km: n || undefined })} /></Campo></div>
    <div className="grupo"><span>Como foi o esforço</span><div className="chips" role="group" aria-label="Como foi o esforço">{ESFORCO.map((n, i) => <button type="button" key={n} aria-pressed={x.esforco === i + 1} onClick={() => por({ esforco: x.esforco === i + 1 ? undefined : i + 1 })}>{n}</button>)}</div>{x.esforco && <p className="nota-p">{ESFORCO[x.esforco - 1]}: {FALA[x.esforco - 1]}.</p>}</div>
    <div className="dois"><Campo nome="Pulso médio"><CampoNumero nome="Pulso médio" sufixo="bpm" valor={x.bpm} aoMudar={n => por({ bpm: n ? Math.round(n) : undefined })} /></Campo><Campo nome="Pulso mais alto"><CampoNumero nome="Pulso mais alto" sufixo="bpm" valor={x.bpmMax} aoMudar={n => por({ bpmMax: n ? Math.round(n) : undefined })} /></Campo></div>
    <button type="button" className="texto-botao" onClick={() => setP(true)}><HeartPulse size={18} />Medir o pulso agora</button>
    <Campo nome="Observação"><input defaultValue={x.nota} maxLength={160} placeholder="Carga, inclinação, como me senti" onBlur={y => por({ nota: y.target.value.trim() || undefined })} /></Campo>
    <button type="button" className="botao cheio" onClick={guardar}>Guardar</button>
    {!nova && <button type="button" className="texto-botao" onClick={() => { mudar(e => { e.cardio = e.cardio.filter(c => c.id !== ini.id) }); aoFechar(); avisar('Sessão apagada.', () => mudar(e => { e.cardio.push(ini); e.cardio.sort((a, b) => a.data.localeCompare(b.data)) })) }}>Apagar</button>}
    {pulso && <Pulso aoFechar={() => setP(false)} aoGuardar={n => por(x.bpm ? { bpmMax: Math.max(n, x.bpmMax ?? 0) } : { bpm: n })} />}</Folha>
}

const METAS: [string, string][] = [['0', 'Livre'], ['10', '10 min'], ['20', '20 min'], ['30', '30 min'], ['40', '40 min']]
export function Cardio() {
  const e = useEstado(), h = hoje(), ultimo = e.cardio.at(-1), [tipo, setT] = useState(ultimo?.tipo ?? 'bicicleta'), [meta, setM] = useState('20'), [vai, setV] = useState('continuo'), [ed, setEd] = useState<Sessao | null>(null), [nova, setN] = useState(false), [alvo, setA] = useState(false), [graf, setG] = useState('min')
  if (e.cardioAberto) return <Correndo c={e.cardioAberto} />
  const sem = minutosPorSemana(e.cardio, h), agora = sem.at(-1)!.v, t = tipoDe(tipo)
  const comecar = () => { mudar(x => { x.cardioAberto = { id: novoId(), tipo, data: h, corrido: 0, desde: Date.now(), ...(+meta ? { meta: +meta } : {}), ...(vai === 'intervalado' ? { ritmo: [60, 120] as [number, number] } : {}) } }); vibrar(); agendar(); scrollTo(0, 0) }
  const vel = e.cardio.filter(c => c.tipo === tipo && c.km && c.seg && t.conta).map(c => ({ data: c.data, v: +(c.km! / c.seg * 3600).toFixed(2) })), bpm = e.cardio.filter(c => c.tipo === tipo && c.bpm).map(c => ({ data: c.data, v: c.bpm! }))
  const graficos: [string, string][] = [['min', 'Minutos'], ...(vel.length > 1 ? [['vel', 'Velocidade'] as [string, string]] : []), ...(bpm.length > 1 ? [['bpm', 'Pulso'] as [string, string]] : [])], g = graficos.some(x => x[0] === graf) ? graf : 'min'
  const doPlano = (tp: string, s: SessaoCardio, plano: string) => { mudar(x => { x.cardioAberto = { id: novoId(), tipo: tp, data: h, corrido: 0, desde: Date.now(), ...s, plano } }); vibrar(); agendar(); scrollTo(0, 0) }
  return <><CartaoPlano comecar={doPlano} /><section className="cartaz cardio-novo"><div className="grupo"><span>O que vai fazer</span><div className="chips" role="group" aria-label="O que vai fazer">{TIPOS.map(x => <button type="button" key={x.id} aria-pressed={x.id === tipo} onClick={() => setT(x.id)}>{x.nome}</button>)}</div><p className="nota-p">{t.dica}</p></div>
      <div className="grupo"><span>Quanto tempo</span><div className="chips" role="group" aria-label="Quanto tempo">{METAS.map(([k, n]) => <button type="button" key={k} aria-pressed={k === meta} onClick={() => setM(k)}>{n}</button>)}</div></div>
      <div className="grupo"><span>Ritmo</span><div className="chips" role="group" aria-label="Ritmo"><button type="button" aria-pressed={vai === 'continuo'} onClick={() => setV('continuo')}>Contínuo</button><button type="button" aria-pressed={vai === 'intervalado'} onClick={() => setV('intervalado')}>Intervalado</button></div><p className="nota-p">{vai === 'continuo' ? 'Um ritmo só, em que dê para conversar.' : '2 min leve e 1 min forte, repetindo. O celular vibra em cada troca enquanto esta tela estiver aberta.'}</p></div>
      <button type="button" className="botao cheio" onClick={comecar}><Play size={18} />Começar</button><button type="button" className="texto-botao" onClick={() => setN(true)}><Plus size={18} />Anotar um que já fiz</button></section>
    <Secao titulo="Nesta semana" acao={<button type="button" className="texto-botao" onClick={() => setA(true)}>Mudar a meta</button>}><p><b>{agora}</b> de {e.metaCardio} min{agora >= e.metaCardio ? '. Meta da semana feita!' : ''}</p><Barra v={Math.min(agora, e.metaCardio)} total={e.metaCardio} nome="Cardio da semana" /></Secao>
    {e.cardio.length > 0 && <><Secao titulo="Evolução">{graficos.length > 1 && <Abas nome="O que ver" atual={g} aoMudar={setG} itens={graficos} />}{g === 'vel' ? <Linha key={tipo} nome={`Velocidade: ${t.nome}`} unidade="km/h" pontos={vel} /> : g === 'bpm' ? <Linha key={tipo} nome={`Pulso médio: ${t.nome}`} unidade="bpm" pontos={bpm} /> : <Barras nome="Minutos de cardio por semana" itens={sem.slice(-6).map(x => [curta(x.data), x.v])} />}{g !== 'min' && <p className="nota-p">{t.nome}. {g === 'bpm' ? 'No mesmo ritmo, o pulso cair com as semanas é sinal de fôlego melhor.' : 'Escolha outro tipo lá em cima para ver o dele.'}</p>}</Secao>
      <Secao titulo="Sessões"><Poucos nome="sessões" classe="itens" n={5} itens={[...e.cardio].reverse().map(c => <li key={c.id}><time>{curta(c.data)}</time><button type="button" className="item-texto" onClick={() => setEd(c)}>{tipoDe(c.tipo).nome}, {duracao(Math.max(1, Math.round(c.seg / 60)))}<small>{[c.km && `${mostra(c.km, 2)} km`, ritmoDe(c), c.esforco && ESFORCO[c.esforco - 1].toLowerCase(), c.bpm && `${c.bpm} bpm`].filter(Boolean).join(' · ')}</small></button></li>)} /></Secao></>}
    <p className="nota-p">O cardio fica só neste aparelho, a menos que você ligue os dados de saúde na sincronização.</p>
    {nova && <Registro nova ini={{ id: novoId(), tipo, data: h, seg: 0 }} aoFechar={() => setN(false)} />}{ed && <Registro key={ed.id} ini={ed} aoFechar={() => setEd(null)} />}
    {alvo && <Folha titulo="Meta da semana" aoFechar={() => setA(false)}><div className="chips" role="group" aria-label="Minutos por semana">{[30, 60, 90, 120, 150, 200].map(n => <button type="button" key={n} aria-pressed={n === e.metaCardio} onClick={() => mudar(x => { x.metaCardio = n })}>{n} min</button>)}</div><p className="nota-p">A Organização Mundial da Saúde sugere de 150 a 300 min por semana em ritmo moderado, ou metade disso em ritmo forte. Dá para chegar lá aos poucos.</p><button type="button" className="botao cheio" onClick={() => setA(false)}>Pronto</button></Folha>}</>
}
