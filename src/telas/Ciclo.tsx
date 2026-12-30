import { ChevronLeft, ChevronRight, Upload } from 'lucide-react'
import { useState } from 'react'
import { avisar, Campo, Folha, Secao, Titulo } from '../pecas/Ui'
import { Protegido, useTrancado } from '../pecas/Tranca'
import { alternarDia, arrumar, comecou, FLUXOS, lerDatas, resumir, SINAIS, terminou, tipoDoDiaCiclo } from '../lib/ciclo'
import { curta, DIAS_CURTOS, entre, extenso, hoje, iso, ler, mesAno, relativa, SEMANA } from '../lib/datas'
import { mudar, useEstado } from '../lib/estado'
import { fase } from '../lib/lua'
import { vibrar } from '../lib/nativo'
import { ir } from '../lib/rota'
import { LuaReal } from './Hoje'

const plural = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`
/** em Hoje, só quando faz diferença: durante, perto ou atrasado */
export function FaixaCiclo() {
  const e = useEstado(), h = hoje(), fechado = useTrancado('corpo'), r = resumir(e.ciclo.periodos, h)
  if (fechado || !r.proximo) return null
  const falta = entre(h, r.proximo); if (!r.agora && (falta > 3 || r.atraso > 45)) return null
  return <section className="faixa-ciclo"><button type="button" onClick={() => ir('ciclo')}><LuaReal data={new Date()} tamanho={26} /><span>{r.agora ? `Dia ${r.diaDoCiclo} do ciclo` : falta > 0 ? `Seu ciclo deve recomeçar ${falta === 1 ? 'amanhã' : `em ${falta} dias`}` : falta === 0 ? 'Seu ciclo pode recomeçar hoje' : `O esperado era ${relativa(r.proximo)}`}</span></button>{!r.agora && falta <= 1 && <button type="button" className="texto-botao" onClick={() => { mudar(x => comecou(x, h)); vibrar(); avisar('Anotado.') }}>Começou</button>}</section>
}

function Importar({ aoFechar }: { aoFechar: () => void }) {
  const e = useEstado(), h = hoje(), [t, setT] = useState(''), r = lerDatas(t, h), novos = r.periodos.filter(p => !e.ciclo.periodos.some(x => x.ini === p.ini && x.fim === p.fim))
  const arquivo = async (f?: File) => { if (!f) return; if (f.size > 5e6) return avisar('Este arquivo é grande demais para uma lista de datas.'); setT(await f.text()) }
  return <Folha titulo="Trazer de outro app" aoFechar={aoFechar} larga><p>Cole ou digite uma linha para cada ciclo, com o dia em que começou e o dia em que terminou. O app entende vários jeitos de escrever.</p>
    <Campo nome="Datas"><textarea rows={8} value={t} onChange={x => setT(x.target.value)} placeholder={'03/11/2026 a 07/11/2026\n01/12/2026, 5 dias\n30/12/2026'} /></Campo>
    <label className="botao-2 botao-foto"><Upload size={18} />Abrir um arquivo de texto ou CSV<input type="file" accept=".txt,.csv,.json,text/*" onChange={x => { void arquivo(x.target.files?.[0]); x.target.value = '' }} /></label>
    {r.periodos.length > 0 && <><h3>{plural(r.periodos.length, 'ciclo encontrado', 'ciclos encontrados')}</h3><ul className="datas achou">{r.periodos.slice().reverse().map(p => <li key={p.ini}><span>{extenso(p.ini)}{p.fim ? ` a ${extenso(p.fim)}` : ', sem o fim'} de {p.ini.slice(0, 4)}</span></li>)}</ul></>}
    {r.ignoradas.length > 0 && <p className="nota-p" role="status">Não entendi: {r.ignoradas.slice(0, 4).map(x => `“${x}”`).join(', ')}{r.ignoradas.length > 4 && ` e mais ${r.ignoradas.length - 4}`}</p>}
    <button type="button" className="botao cheio" disabled={!novos.length} onClick={() => { const antes = e.ciclo.periodos; mudar(x => { x.ciclo.periodos = arrumar([...x.ciclo.periodos, ...novos]) }); aoFechar(); avisar(`${plural(novos.length, 'ciclo guardado', 'ciclos guardados')}.`, () => mudar(x => { x.ciclo.periodos = antes })) }}>Guardar {novos.length > 0 && plural(novos.length, 'ciclo', 'ciclos')}</button></Folha>
}

function Tela() {
  const e = useEstado(), h = hoje(), ps = e.ciclo.periodos, r = resumir(ps, h), [ref, setRef] = useState(() => ler(`${h.slice(0, 7)}-01`)), [dia, setDia] = useState(h), [imp, setImp] = useState(false)
  const a = ref.getFullYear(), m = ref.getMonth(), n = new Date(a, m + 1, 0).getDate(), vago = (ref.getDay() + 6) % 7, d = e.ciclo.dias[dia] ?? {}, tipo = tipoDoDiaCiclo(ps, r, dia, h), falta = r.proximo ? entre(h, r.proximo) : 0
  const mudaDia = (f: (x: { fluxo?: number; sinais?: string[]; nota?: string }) => void) => mudar(x => { const y = (x.ciclo.dias[dia] ??= {}); f(y); if (!y.fluxo && !y.sinais?.length && !y.nota) delete x.ciclo.dias[dia] })
  return <><section className="contagem ciclo-topo"><LuaReal data={new Date()} tamanho={64} /><div>{r.diaDoCiclo && r.diaDoCiclo <= 90 ? <><b>{r.diaDoCiclo}º</b><p>dia do ciclo, em {fase(new Date()).nome}</p></> : <><b className="palavra">Vamos começar</b><p>Marque o último ciclo no calendário ou traga o histórico.</p></>}</div></section>
    {r.proximo && <p>{r.atraso > 0 ? r.atraso > 45 ? 'Faz tempo que você não anota. Marque o último ciclo para a previsão voltar.' : `O próximo era esperado para ${extenso(r.proximo)}, há ${plural(r.atraso, 'dia', 'dias')}.` : `O próximo deve começar ${falta === 0 ? 'hoje' : falta === 1 ? 'amanhã' : `por volta de ${extenso(r.proximo)}`}${r.cedo !== r.tarde ? `, entre ${curta(r.cedo!)} e ${curta(r.tarde!)}` : ''}.`}</p>}
    <div className="par">{r.agora && !r.agora.fim ? <button type="button" className="botao" onClick={() => { mudar(x => terminou(x, h)); vibrar(); avisar('Fim anotado.', () => mudar(x => { const p = x.ciclo.periodos.at(-1); if (p) delete p.fim })) }}>Terminou hoje</button> : <button type="button" className="botao" disabled={!!r.agora && r.agora.fim === h} onClick={() => { const antes = ps; mudar(x => comecou(x, h)); vibrar(); avisar('Começo anotado.', () => mudar(x => { x.ciclo.periodos = antes })) }}>Começou hoje</button>}<button type="button" className="botao-2" onClick={() => setImp(true)}>Trazer histórico</button></div>

    <Secao titulo={mesAno(iso(ref))} acao={<span className="linha-botoes"><button type="button" className="icone" aria-label="Mês anterior" onClick={() => setRef(new Date(a, m - 1, 1))}><ChevronLeft size={22} /></button><button type="button" className="icone" aria-label="Próximo mês" onClick={() => setRef(new Date(a, m + 1, 1))}><ChevronRight size={22} /></button></span>}>
      <div className="mes mes-ciclo">{SEMANA.map(x => <b key={x} aria-hidden="true">{DIAS_CURTOS[x][0]}</b>)}{Array.from({ length: vago }, (_, i) => <span key={`v${i}`} />)}{Array.from({ length: n }, (_, i) => { const x = iso(new Date(a, m, i + 1)), t = tipoDoDiaCiclo(ps, r, x, h), g = Math.round(fase(new Date(a, m, i + 1, 12)).giro * 28), lua = g === 0 || g === 28 ? 'nova' : g === 14 ? 'cheia' : ''; return <button type="button" key={x} className={[t ?? '', x === h ? 'e-hoje' : '', e.ciclo.dias[x] ? 'tem' : ''].join(' ')} aria-pressed={x === dia} aria-label={`${extenso(x)}${t ? `, ${{ menstruou: 'menstruação', previsto: 'previsto', fertil: 'janela fértil estimada' }[t]}` : ''}${lua ? `, lua ${lua}` : ''}`} onClick={() => setDia(x)}>{i + 1}{lua && <i className={`lua-${lua}`} />}</button> })}</div>
      <p className="legenda-ciclo"><span className="menstruou">menstruação</span><span className="previsto">previsto</span><span className="fertil">janela fértil, estimada</span></p></Secao>

    <Secao titulo={dia === h ? 'Hoje' : extenso(dia)}>{dia <= h ? <><button type="button" className="botao-2" aria-pressed={tipo === 'menstruou'} onClick={() => { const antes = ps; mudar(x => alternarDia(x, dia)); vibrar(); avisar(tipo === 'menstruou' ? 'Dia tirado.' : 'Dia marcado.', () => mudar(x => { x.ciclo.periodos = antes })) }}>{tipo === 'menstruou' ? 'Tirar a menstruação deste dia' : 'Marcar menstruação neste dia'}</button>
      <div className="chips" role="group" aria-label="Fluxo">{[1, 2, 3].map(f => <button type="button" key={f} aria-pressed={d.fluxo === f} onClick={() => mudaDia(x => { if (x.fluxo === f) delete x.fluxo; else x.fluxo = f })}>Fluxo {FLUXOS[f]}</button>)}</div>
      <div className="chips" role="group" aria-label="Como estou">{SINAIS.map(([k, nome]) => <button type="button" key={k} aria-pressed={!!d.sinais?.includes(k)} onClick={() => mudaDia(x => { const s = x.sinais ?? []; x.sinais = s.includes(k) ? s.filter(y => y !== k) : [...s, k] })}>{nome}</button>)}</div>
      <Campo nome="Observação"><input key={dia} defaultValue={d.nota} onBlur={x => { const v = x.target.value.trim(); if (v !== (d.nota ?? '')) mudaDia(y => { if (v) y.nota = v; else delete y.nota }) }} /></Campo></> : <p className="nota-p">{tipo === 'previsto' ? 'Dia previsto para a menstruação.' : tipo === 'fertil' ? 'Dentro da janela fértil estimada.' : 'Nada previsto para este dia.'}</p>}</Secao>

    {ps.length > 0 && <Secao titulo="Seus ciclos">{r.usados > 0 ? <p>Em média, {r.dias} dias de um começo ao outro{r.de !== r.ate && `, variando de ${r.de} a ${r.ate}`}, com {r.dura} dias de menstruação.</p> : <p className="nota-p">Com dois começos marcados, as médias aparecem. Até lá, a previsão usa 28 dias.</p>}
      <ul className="ciclos">{ps.slice(-8).map((p, i, xs) => { const prox = xs[i + 1], d1 = prox ? entre(p.ini, prox.ini) : undefined, dura = p.fim ? entre(p.ini, p.fim) + 1 : 1; return <li key={p.ini}><time>{curta(p.ini)}</time>{d1 ? <span className="ciclo-barra" style={{ width: `${Math.min(100, d1 / 45 * 100)}%` }}><i style={{ width: `${Math.min(100, dura / d1 * 100)}%` }} /></span> : <span className="nota-p">em andamento</span>}<b>{d1 ? `${d1} dias` : ''}</b></li> })}</ul></Secao>}
    <p className="nota-p">Tudo isto fica só neste aparelho. As datas são estimativas a partir do que você anotou: não servem para evitar gravidez nem substituem uma consulta.</p>
    {imp && <Importar aoFechar={() => setImp(false)} />}</>
}
export const Ciclo = () => <><Titulo sub="Junto das fases da lua.">Ciclo</Titulo><Protegido parte="corpo"><Tela /></Protegido></>
