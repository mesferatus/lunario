import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Anotar } from '../pecas/Anotar'
import { Luma } from '../pecas/Luma'
import { Abas, avisar, Campo, Folha, Marca, Poucos, Secao, Titulo } from '../pecas/Ui'
import { CARTAS, sortear, TIRAGENS } from '../dados/taro'
import { LuaReal } from './Hoje'
import { fase } from '../lib/lua'
import { curta, extenso, hoje, ler, mais, mesAno, segunda } from '../lib/datas'
import { trocar } from '../lib/rota'
import { mudar, novoId, useEstado } from '../lib/estado'
import type { Tiragem } from '../lib/tipos'

const GLIFO: Record<string, string> = { Paus: 'M50 20V100M50 38l-14-10M50 56l14-10M50 76l-14-10', Copas: 'M28 30H72C72 58 62 68 50 68S28 58 28 30ZM50 68V92M36 96H64', Espadas: 'M50 16V80M34 78H66M50 78V100', Ouros: 'M50 26a32 32 0 1 0 .1 0ZM50 40l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2Z' }
export function CartaTaro({ nome, virada }: { nome: string; virada?: boolean }) {
  const c = CARTAS.find(x => x.nome === nome)
  return <figure className="taro"><svg viewBox="0 0 100 150" className={virada ? 'invertida' : undefined} role="img" aria-label={`${nome}${virada ? ', invertida' : ''}`}><rect x="3" y="3" width="94" height="144" rx="9" className="taro-papel" /><rect x="8" y="8" width="84" height="134" rx="6" className="taro-fio" />
    <g transform="translate(0 14)" className="taro-traco">{c?.naipe ? <path d={GLIFO[c.naipe]} /> : <><circle cx="50" cy="58" r="17" /><path d="M50 41a11 17 0 0 1 0 34" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M50 34v-9" transform={`rotate(${i * 30} 50 58)`} />)}</>}</g><text x="50" y="136" textAnchor="middle">{c?.numero}</text></svg><figcaption><b>{nome}</b>{virada && ', invertida'}{c && <small>{c.ideia}</small>}</figcaption></figure>
}

const PASSOS: [string, number][] = [['Inspire', 4], ['Segure', 4], ['Solte', 6]]
function Respirar({ aoFechar }: { aoFechar: () => void }) {
  const [s, setS] = useState(0), ciclo = s % 14, i = ciclo < 4 ? 0 : ciclo < 8 ? 1 : 2, voltas = Math.floor(s / 14)
  useEffect(() => { const t = setInterval(() => setS(n => n + 1), 1000); return () => clearInterval(t) }, [])
  return <Folha titulo="Respirar com a Luma" aoFechar={aoFechar}><div className={`respirar respira-${i}`}><Luma humor={voltas >= 6 ? 'festa' : 'sono'} tamanho={150} /></div><p className="respirar-fala" aria-live="polite">{voltas >= 6 ? 'Pronto. Fique o quanto quiser.' : PASSOS[i][0]}</p></Folha>
}

const FASES = ['Lua nova', 'Crescente', 'Lua cheia', 'Minguante'], quarto = (d: string) => Math.round(fase(new Date(ler(d).getTime() + 432e5)).giro * 4) % 4
/** o mês inteiro com a lua de cada dia; tocar mostra a fase e os rituais dela */
function Calendario() {
  const e = useEstado(), h = hoje(), [mes, setMes] = useState(h.slice(0, 7)), [sel, setSel] = useState(h), ini = segunda(`${mes}-01`), dias = Array.from({ length: 42 }, (_, i) => mais(ini, i)).filter((d, i) => i < 35 || d.startsWith(mes)), f = quarto(sel), rs = e.rituais.filter(r => r.fase === f)
  const anda = (n: number) => { const [a, m] = mes.split('-').map(Number), d = new Date(a, m - 1 + n, 1); setMes(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`) }
  return <Secao titulo="Calendário da lua"><div className="mes-topo"><b>{mesAno(`${mes}-01`)}</b><button type="button" className="icone" aria-label="Mês anterior" onClick={() => anda(-1)}><ChevronLeft size={20} /></button><button type="button" className="icone" aria-label="Próximo mês" onClick={() => anda(1)}><ChevronRight size={20} /></button></div>
    <div className="mes-lua">{['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((d, i) => <small key={i} aria-hidden="true">{d}</small>)}{dias.map(d => d.startsWith(mes) ? <button type="button" key={d} aria-pressed={d === sel} aria-label={`${extenso(d)}, ${fase(new Date(ler(d).getTime() + 432e5)).nome}`} className={d === h ? 'e-hoje' : undefined} onClick={() => setSel(d)}><LuaReal data={new Date(ler(d).getTime() + 432e5)} tamanho={24} /><span>{+d.slice(8)}</span></button> : <i key={d} />)}</div>
    <p><b>{extenso(sel)}:</b> {fase(new Date(ler(sel).getTime() + 432e5)).nome}.</p><p className="nota-p">{rs.length ? `Rituais desta fase: ${rs.map(r => r.nome).join(', ')}.` : `Nenhum ritual guardado para ${FASES[f].toLowerCase()}.`}</p></Secao>
}
/** as cartas que mais voltam, com mais de uma aparição */
function Repetidas() {
  const e = useEstado(), n = new Map<string, number>(); for (const c of [...e.tiragens.flatMap(t => t.cartas.map(x => x.replace('*', ''))), ...Object.values(e.cartaDoDia).map(c => c.carta)]) n.set(c, (n.get(c) ?? 0) + 1)
  const xs = [...n].filter(x => x[1] > 1).sort((a, b) => b[1] - a[1]).slice(0, 5); if (!xs.length) return null
  return <><h3>Cartas que mais aparecem</h3><ul className="datas">{xs.map(([c, k]) => <li key={c}><time>{k}×</time><span>{c}<small>{CARTAS.find(x => x.nome === c)?.ideia}</small></span></li>)}</ul></>
}
const ABAS: [string, string][] = [['hoje', 'Hoje'], ['lua', 'Lua e rituais'], ['diario', 'Diário']]
export function Espirito({ aba = 'hoje' }: { aba?: string }) {
  const e = useEstado(), h = hoje(), dia = e.cartaDoDia[h], [ed, setEd] = useState<string | null>(null), [resp, setR] = useState(false), t = e.tiragens.find(x => x.id === ed), muda = (f: (x: Tiragem) => void) => mudar(x => { const y = x.tiragens.find(z => z.id === ed); if (y) f(y) })
  const nova = () => { const id = novoId(); mudar(x => { x.tiragens.push({ id, data: h, pergunta: '', cartas: [], leitura: '' }) }); setEd(id) }
  const fechar = () => { if (t && !t.pergunta && !t.cartas.length && !t.leitura) mudar(x => { x.tiragens = x.tiragens.filter(y => y.id !== t.id) }); setEd(null) }
  return <><Titulo sub="Um lugar sem prazo.">Espiritualidade</Titulo>
    <Abas nome="Partes da espiritualidade" atual={aba} aoMudar={k => trocar(k === 'hoje' ? 'espirito' : `espirito/${k}`)} itens={ABAS} />
    {aba === 'hoje' && <><Secao titulo="Carta do dia">{dia ? <CartaTaro nome={dia.carta} virada={dia.virada} /> : <><p>Respire, pense no dia e puxe uma carta. Ou use o seu baralho e anote no diário.</p><button type="button" className="botao" onClick={() => mudar(x => { x.cartaDoDia[h] = sortear()[0] })}>Tirar a carta</button></>}</Secao>
    <Secao titulo="Uma pausa"><p>Seis voltas de respiração, no ritmo da {e.config.nomeLuma}.</p><button type="button" className="botao-2" onClick={() => setR(true)}>Respirar um minuto com a {e.config.nomeLuma}</button></Secao></>}
    {aba === 'diario' && <><Secao titulo="Diário de tarô" acao={<button type="button" className="texto-botao" onClick={nova}><Plus size={18} />Nova tiragem</button>}>{e.tiragens.length ? <Poucos nome="tiragens" classe="itens" n={6} itens={[...e.tiragens].reverse().map(x => <li key={x.id}><time>{curta(x.data)}</time><button type="button" className="item-texto" onClick={() => setEd(x.id)}>{x.pergunta || 'Sem pergunta'}<small>{x.cartas.map(c => c.replace('*', ' invertida')).join(', ')}</small></button></li>)} /> : <p className="nota-p">Nenhuma tiragem ainda.</p>}<Repetidas /></Secao>
    <Secao titulo="Estudos sobre Kali"><Anotar id="kali" /></Secao></>}
    {aba === 'lua' && <><Calendario />
    <Secao titulo="Rituais"><ul className="itens">{e.rituais.map(r => ({ ...r, ok: !!r.feito && (r.fase === undefined || r.feito > mais(h, -14)) })).map(r => <li key={r.id} className={r.ok ? 'feito' : undefined}><Marca nome={r.nome} feito={r.ok} aoMudar={() => mudar(x => { const y = x.rituais.find(z => z.id === r.id)!; if (r.ok) delete y.feito; else y.feito = h })} /><span className="item-texto">{r.nome}{(r.quando || r.fase !== undefined) && <small>{[r.fase !== undefined && `volta em toda ${FASES[r.fase].toLowerCase()}`, r.quando].filter(Boolean).join(' · ')}</small>}</span><button type="button" className="texto-botao" onClick={() => { mudar(x => { x.rituais = x.rituais.filter(y => y.id !== r.id) }); avisar('Ritual apagado.', () => mudar(x => { x.rituais.push(r) })) }}>Tirar</button></li>)}</ul>
      <form className="rapida" onSubmit={x => { x.preventDefault(); const f = x.currentTarget, d = new FormData(f), v = String(d.get('r')).trim(), q = String(d.get('fase')); if (v) mudar(y => { y.rituais.push({ id: novoId(), nome: v, ...(q ? { fase: +q } : {}) }) }); f.reset() }}><input name="r" aria-label="Novo ritual" placeholder="Banho de ervas, vela, oferenda…" /><select name="fase" aria-label="Em qual fase da lua" defaultValue=""><option value="">Uma vez</option>{FASES.map((n, i) => <option key={n} value={i}>{n}</option>)}</select><button className="botao" aria-label="Adicionar ritual"><Plus size={22} /></button></form></Secao></>}
    {resp && <Respirar aoFechar={() => setR(false)} />}
    {t && <Folha titulo={`Tiragem de ${extenso(t.data)}`} aoFechar={fechar} larga><Campo nome="Dia"><input type="date" value={t.data} onChange={x => { if (x.target.value) muda(y => { y.data = x.target.value }) }} /></Campo><Campo nome="Pergunta"><textarea rows={2} defaultValue={t.pergunta} onBlur={x => muda(y => { y.pergunta = x.target.value.trim() })} /></Campo>
      {t.cartas.length > 0 && <div className="taros">{t.cartas.map((c, i) => <div key={i}>{TIRAGENS.find(x => x.id === t.tipo)?.casas[i] && <small className="casa-taro">{TIRAGENS.find(x => x.id === t.tipo)!.casas[i]}</small>}<CartaTaro nome={c.replace('*', '')} virada={c.endsWith('*')} /><button type="button" className="texto-botao" onClick={() => muda(y => { y.cartas.splice(i, 1) })}>Tirar</button></div>)}</div>}
      <Campo nome="Somar carta"><select value="" onChange={x => muda(y => { y.cartas.push(x.target.value) })}><option value="">Escolher carta</option>{CARTAS.flatMap(c => [c.nome, `${c.nome}*`]).map(c => <option key={c} value={c}>{c.replace('*', ', invertida')}</option>)}</select></Campo>
      <Campo nome="Tipo de tiragem"><select value={t.tipo ?? ''} onChange={x => muda(y => { if (x.target.value) y.tipo = x.target.value; else delete y.tipo })}><option value="">Livre</option>{TIRAGENS.map(x => <option key={x.id} value={x.id}>{x.nome}, {x.casas.length} cartas</option>)}</select></Campo>
      {(() => { const q = Math.max(0, (TIRAGENS.find(x => x.id === t.tipo)?.casas.length ?? 3) - (t.tipo ? t.cartas.length : 0)); return q > 0 && <button type="button" className="botao-2" onClick={() => muda(y => { y.cartas.push(...sortear(78).map(c => c.carta + (c.virada ? '*' : '')).filter(c => !y.cartas.some(k => k.replace('*', '') === c.replace('*', ''))).slice(0, q)) })}>Sortear {q} {q === 1 ? 'carta' : 'cartas'}</button> })()}
      <Campo nome="Leitura"><textarea rows={5} defaultValue={t.leitura} onBlur={x => muda(y => { y.leitura = x.target.value.trim() })} /></Campo><button type="button" className="botao cheio" onClick={fechar}>Pronto</button>
      <button type="button" className="texto-botao" onClick={() => { const a = t; mudar(x => { x.tiragens = x.tiragens.filter(y => y.id !== a.id) }); setEd(null); avisar('Tiragem apagada.', () => mudar(x => { x.tiragens.push(a) })) }}>Apagar</button></Folha>}</>
}
