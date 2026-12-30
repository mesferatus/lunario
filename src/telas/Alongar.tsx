import { Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { minutosDaRotina, passosDe, ROTINAS, TROCA, type Rotina } from '../dados/alongamentos'
import { hoje } from '../lib/datas'
import { mudar, useEstado } from '../lib/estado'
import { telaAcesa, vibrar } from '../lib/nativo'
import { tocar } from '../lib/som'
import { Boneco } from '../pecas/Boneco'
import { Miniatura } from '../pecas/TrocarExercicio'
import { avisar, Barra, Folha } from '../pecas/Ui'

/** Conduz a rotina inteira: mostra o boneco, conta o tempo e passa para o próximo sozinho. */
function Guia({ r, aoFechar }: { r: Rotina; aoFechar: () => void }) {
  const ps = useMemo(() => passosDe(r), [r]), [i, setI] = useState(0), [resta, setR] = useState((ps[0].seg + TROCA) * 1000), [ate, setAte] = useState(() => Date.now() + (ps[0].seg + TROCA) * 1000), [toca, setT] = useState(true), [, bate] = useState(0)
  const p = ps[i], falta = Math.max(0, toca ? ate - Date.now() : resta), prepara = falta > p.seg * 1000, s = Math.ceil((prepara ? falta - p.seg * 1000 : falta) / 1000)
  const vai = (k: number) => { const n = (ps[k].seg + TROCA) * 1000; setI(k); setR(n); setAte(Date.now() + n) }
  const fim = () => { mudar(e => { const d = (e.dias[hoje()] ??= { feitos: [] }), id = `along:${r.id}`; if (!d.feitos.includes(id)) d.feitos.push(id) }); tocar('festa'); avisar(`${r.nome}: feito. Respire mais uma vez.`); aoFechar() }
  useEffect(() => { telaAcesa(toca, 'segura'); return () => telaAcesa(false, 'segura') }, [toca])
  useEffect(() => { if (!toca) return; const t = setInterval(() => { if (Date.now() < ate) return bate(n => n + 1); vibrar([200, 90, 200]); if (i + 1 < ps.length) { tocar('feito'); vai(i + 1) } else fim() }, 200); return () => clearInterval(t) }) // eslint-disable-line react-hooks/exhaustive-deps
  const alterna = () => { if (toca) setR(Math.max(0, ate - Date.now())); else setAte(Date.now() + resta); setT(!toca) }
  return <Folha titulo={r.nome} aoFechar={aoFechar}><div className="guia"><Barra v={i} total={ps.length} nome="Quanto da rotina" /><h3 aria-live="polite">{p.nome}{p.lado && <small>{p.lado}</small>}</h3>
    <Boneco key={p.desenho} qual={p.desenho} nome={p.nome} /><p className="guia-tempo" role="timer"><b>{s}</b><span>{!toca ? 'Em pausa' : prepara ? p.lado === 'Outro lado' ? 'Troque de lado' : 'Prepare-se' : 'Respire e segure'}</span></p>
    <div className="guia-botoes"><button type="button" className="icone" aria-label="Voltar um" disabled={!i} onClick={() => vai(i - 1)}><SkipBack size={21} /></button><button type="button" className="botao" onClick={alterna}>{toca ? <><Pause size={19} />Pausar</> : <><Play size={19} />Continuar</>}</button><button type="button" className="icone" aria-label={i + 1 < ps.length ? 'Pular para o próximo' : 'Terminar'} onClick={() => i + 1 < ps.length ? vai(i + 1) : fim()}><SkipForward size={21} /></button></div>
    <p className="nota-p">{i + 1 < ps.length ? `Depois: ${ps[i + 1].nome}${ps[i + 1].lado === 'Outro lado' ? ', outro lado' : ''}.` : 'É o último.'}</p></div></Folha>
}
export function Alongar() {
  const e = useEstado(), f = e.dias[hoje()]?.feitos ?? [], [r, setR] = useState<Rotina | null>(null)
  return <><p className="nota-p">O boneco mostra, o tempo conta e o próximo entra sozinho. Pare antes de doer: é para sentir esticar, não arder.</p>
    {ROTINAS.map(x => <section key={x.id} className="cartaz rotina"><header><Miniatura qual={x.itens[0].desenho} /><h2>{x.nome}<small>{x.quando}</small></h2></header><p className="nota-p">{x.itens.length} alongamentos, cerca de {minutosDaRotina(x)} min{f.includes(`along:${x.id}`) ? '. Feito hoje.' : '.'}</p>
      <button type="button" className={f.includes(`along:${x.id}`) ? 'botao-2 cheio' : 'botao cheio'} aria-label={`Começar: ${x.nome}`} onClick={() => setR(x)}><Play size={18} />{f.includes(`along:${x.id}`) ? 'Fazer de novo' : 'Começar'}</button></section>)}
    {r && <Guia key={r.id} r={r} aoFechar={() => setR(null)} />}</>
}
