import { useSyncExternalStore } from 'react'
/** Escolhas que valem só neste aparelho: não entram no backup nem na sincronização. */
interface Daqui { copia: boolean; avisosPC: boolean; /** como o calendário abre */ vista: string; larguraMenu?: number; /** as quatro telas da barra de baixo */ barra?: string[]; /** anotações com todas as partes abertas */ notaInteira?: boolean; /** velocidade da leitura em voz alta */ ritmoVoz?: number; /** o foco abre ocupando a tela toda */ focoCheio?: boolean; /** mede a distância do cardio pelo GPS */ gps?: boolean; /** seções que a pessoa abriu ou fechou */ abertas?: Record<string, boolean>; /** parte do Início que estava à vista */ parteHoje?: string; /** a última versão que já contou as novidades */ viu?: string }
const PADRAO: Daqui = { copia: false, avisosPC: false, vista: 'mes' }
const NOME = 'lunario:aparelho', fs = new Set<() => void>()
const ler = (): Daqui => { try { return { ...PADRAO, ...JSON.parse(localStorage.getItem(NOME) ?? '{}') as Partial<Daqui> } } catch { return PADRAO } }
let v: Daqui | undefined
export const daqui = () => v ??= ler()
export function mudarDaqui(p: Partial<Daqui>) { v = { ...daqui(), ...p }; try { localStorage.setItem(NOME, JSON.stringify(v)) } catch { /* vale até fechar */ } fs.forEach(f => f()) }
export const useDaqui = () => useSyncExternalStore(f => { fs.add(f); return () => { fs.delete(f) } }, daqui)
