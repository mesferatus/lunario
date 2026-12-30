import { useSyncExternalStore } from 'react'

const ler = () => decodeURIComponent(location.hash.replace(/^#\/?/, '')) || 'hoje'
const ouvir = (f: () => void) => { addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }
export const useRota = () => { const [tela, ...resto] = useSyncExternalStore(ouvir, ler).split('/'); return { tela, resto } }
export const ir = (r: string) => { location.hash = `#/${r}` }
export const trocar = (r: string) => { history.replaceState(null, '', `#/${r}`); dispatchEvent(new HashChangeEvent('hashchange')) }
/** O voltar do Android fecha o que estiver por cima, de cima para baixo, antes de sair da tela. */
export function voltarNoAparelho(sair: () => void) {
  const d = [...document.querySelectorAll('dialog[open]')].at(-1), folha = document.querySelector<HTMLElement>('.leitura-topo button')
  if (document.querySelector('.flutua')) dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
  else if (d) d.dispatchEvent(new Event('cancel', { cancelable: true }))
  else if (folha) folha.click()
  else if (/^#\/(topico|prova|apostila)\//.test(location.hash)) voltar()
  else if (location.hash && location.hash !== '#/hoje') ir('hoje')
  else sair()
}
export const voltar = (reserva = 'hoje') => { if (history.length > 1) history.back(); else ir(reserva) }
