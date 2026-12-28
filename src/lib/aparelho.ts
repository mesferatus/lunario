import { useSyncExternalStore } from 'react'
/** Escolhas que valem só neste aparelho: não entram no backup nem na sincronização. */
interface Daqui { copia: boolean; avisosPC: boolean }
const NOME = 'lunario:aparelho', fs = new Set<() => void>()
const ler = (): Daqui => { try { return { copia: false, avisosPC: false, ...JSON.parse(localStorage.getItem(NOME) ?? '{}') as Partial<Daqui> } } catch { return { copia: false, avisosPC: false } } }
let v: Daqui | undefined
export const daqui = () => v ??= ler()
export function mudarDaqui(p: Partial<Daqui>) { v = { ...daqui(), ...p }; try { localStorage.setItem(NOME, JSON.stringify(v)) } catch { /* vale até fechar */ } fs.forEach(f => f()) }
export const useDaqui = () => useSyncExternalStore(f => { fs.add(f); return () => { fs.delete(f) } }, daqui)
