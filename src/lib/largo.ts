import { useSyncExternalStore } from 'react'
const mq = matchMedia('(min-width: 900px)')
/** verdadeiro na tela de computador */
export const useLargo = () => useSyncExternalStore(f => { mq.addEventListener('change', f); return () => mq.removeEventListener('change', f) }, () => mq.matches)
