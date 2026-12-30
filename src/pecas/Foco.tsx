import { Maximize2, Minimize2, Pause, Play, Square } from 'lucide-react'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { mudar } from '../lib/estado'
import { hoje } from '../lib/datas'
import { avisarFim } from '../lib/avisos'
import { telaAcesa, vibrar } from '../lib/nativo'
import { daqui, mudarDaqui } from '../lib/aparelho'
import { desenhoLuz } from '../lib/lua'
import { avisar } from './Ui'
import { lumaVem } from './Visita'

type Area = 'ita' | 'estudos' | 'facul'
interface Relogio { area: Area; nome: string; meta: number; corrido: number; desde?: number }
const K = 'lunario:foco'
const ler = (): Relogio | null => { try { return JSON.parse(localStorage.getItem(K) ?? 'null') } catch { return null } }
let atual = ler(); const fs = new Set<() => void>()
const por = (r: Relogio | null) => { atual = r; try { if (r) localStorage.setItem(K, JSON.stringify(r)); else localStorage.removeItem(K) } catch { /* sem espaço */ } toque(r); fs.forEach(f => f()) }
export const useFoco = () => useSyncExternalStore(f => { fs.add(f); return () => { fs.delete(f) } }, () => atual)
/** o fim toca mesmo com a tela apagada; em pausa, não */
const toque = (r: Relogio | null) => void avisarFim('foco', r?.desde ? r.desde + (r.meta - r.corrido) * 1000 : 0, r?.nome).catch(() => { /* sem permissão: fica só a faixa */ })
const passou = (r: Relogio) => r.corrido + (r.desde ? (Date.now() - r.desde) / 1000 : 0)

export function comecarFoco(area: Area, nome: string, min: number) { if (atual) pararFoco(); por({ area, nome, meta: min * 60, corrido: 0, desde: Date.now() }); telaAcesa(true); cheia(!!daqui().focoCheio) }
export function pararFoco() {
  if (!atual) return
  const min = Math.round(Math.min(passou(atual), 4 * 3600) / 60), { area } = atual
  if (min > 0) { mudar(e => { e.tempo.push({ data: hoje(), min, area }) }); avisar(`${min} min de foco guardados.`); if (min >= 10) lumaVem('Que foco bonito! Agora levanta e estica um pouquinho.', 'amor') }
  por(null); telaAcesa(false); cheia(false)
}
/** Sem distração: enquanto o foco corre, a tela só tem o tempo e uma lua que vai enchendo. */
let naCheia = false; const cheia = (v: boolean) => { naCheia = v; fs.forEach(f => f()) }
const useCheia = () => useSyncExternalStore(f => { fs.add(f); return () => { fs.delete(f) } }, () => naCheia)
const alternarFoco = (r: Relogio) => por(r.desde ? { ...r, corrido: passou(r), desde: undefined } : { ...r, desde: Date.now() })
export function TelaFoco() {
  const r = useFoco(), abre = useCheia() && !!r, d = useRef<HTMLDialogElement>(null), [, bate] = useState(0)
  useEffect(() => { if (!abre) return; const x = d.current!; if (!x.open) x.showModal(); return () => x.close() }, [abre])
  useEffect(() => { if (!abre || !r?.desde) return; const t = setInterval(() => bate(n => n + 1), 1000); return () => clearInterval(t) }, [abre, r])
  if (!abre || !r) return null
  const resta = Math.round(r.meta - passou(r)), s = Math.abs(resta), parte = Math.min(1, passou(r) / r.meta), sair = () => { cheia(false); mudarDaqui({ focoCheio: false }) }
  return <dialog ref={d} className="foco-cheio" aria-label={`Foco: ${r.nome}`} onCancel={x => { x.preventDefault(); sair() }}><p>{r.nome}{!r.desde && ', em pausa'}</p>
    <svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="86" className="lua-escura" />{parte > .005 && <path d={desenhoLuz(parte / 2, 100, 100, 86)} className="lua-clara" transform="rotate(180 100 100)" />}</svg>
    <b role="timer">{resta < 0 ? '+' : ''}{Math.floor(s / 60)}:{String(s % 60).padStart(2, '0')}</b><small>{resta <= 0 ? 'A lua encheu. Pode parar ou seguir mais um pouco.' : 'Até a lua encher'}</small>
    <div><button type="button" className="icone" aria-label="Sair da tela cheia" onClick={sair}><Minimize2 size={22} /></button><button type="button" className="botao" onClick={() => alternarFoco(r)}>{r.desde ? <><Pause size={19} />Pausar</> : <><Play size={19} />Continuar</>}</button><button type="button" className="icone" aria-label="Terminar e guardar" onClick={pararFoco}><Square size={20} /></button></div></dialog>
}
/** faixa fina acima da navegação enquanto o tempo corre */
export function FaixaFoco() {
  const r = useFoco(), [, bate] = useState(0)
  useEffect(() => { if (!r?.desde) return; const t = setInterval(() => bate(n => n + 1), 1000); return () => clearInterval(t) }, [r])
  const resta = r ? Math.round(r.meta - passou(r)) : 1, acabou = resta <= 0
  useEffect(() => { if (acabou) vibrar([200, 100, 200]) }, [acabou])
  if (!r) return null
  const s = Math.abs(resta)
  return <div className="faixa-foco faixa-tempo"><span><b>{acabou ? '+' : ''}{Math.floor(s / 60)}:{String(s % 60).padStart(2, '0')}</b> {r.nome}</span>
    <button type="button" className="icone" aria-label="Sem distração, tela cheia" onClick={() => cheia(true)}><Maximize2 size={18} /></button><button type="button" className="icone" aria-label={r.desde ? 'Pausar' : 'Continuar'} onClick={() => alternarFoco(r)}>{r.desde ? <Pause size={19} /> : <Play size={19} />}</button>
    <button type="button" className="icone" aria-label="Terminar e guardar" onClick={pararFoco}><Square size={18} /></button></div>
}
