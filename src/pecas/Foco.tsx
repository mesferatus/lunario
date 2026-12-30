import { Pause, Play, Square } from 'lucide-react'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { mudar } from '../lib/estado'
import { hoje } from '../lib/datas'
import { avisarFim } from '../lib/avisos'
import { telaAcesa, vibrar } from '../lib/nativo'
import { avisar } from './Ui'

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

export function comecarFoco(area: Area, nome: string, min: number) { if (atual) pararFoco(); por({ area, nome, meta: min * 60, corrido: 0, desde: Date.now() }); telaAcesa(true) }
export function pararFoco() {
  if (!atual) return
  const min = Math.round(Math.min(passou(atual), 4 * 3600) / 60), { area } = atual
  if (min > 0) { mudar(e => { e.tempo.push({ data: hoje(), min, area }) }); avisar(`${min} min de foco guardados.`) }
  por(null); telaAcesa(false)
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
    <button type="button" className="icone" aria-label={r.desde ? 'Pausar' : 'Continuar'} onClick={() => por(r.desde ? { ...r, corrido: passou(r), desde: undefined } : { ...r, desde: Date.now() })}>{r.desde ? <Pause size={19} /> : <Play size={19} />}</button>
    <button type="button" className="icone" aria-label="Terminar e guardar" onClick={pararFoco}><Square size={18} /></button></div>
}
