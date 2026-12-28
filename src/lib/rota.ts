import { useSyncExternalStore } from 'react'

const ler = () => decodeURIComponent(location.hash.replace(/^#\/?/, '')) || 'hoje'
const ouvir = (f: () => void) => { addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }
export const useRota = () => { const [tela, ...resto] = useSyncExternalStore(ouvir, ler).split('/'); return { tela, resto } }
export const ir = (r: string) => { location.hash = `#/${r}` }
export const trocar = (r: string) => { history.replaceState(null, '', `#/${r}`); dispatchEvent(new HashChangeEvent('hashchange')) }
export const voltar = (reserva = 'hoje') => { if (history.length > 1) history.back(); else ir(reserva) }
