import { useEffect, useState } from 'react'
import { Luma } from './Luma'
import { avisar } from './Ui'
import { atualizarAgenda } from '../lib/fonteAgenda'
import { salvarJa } from '../lib/estado'
import { vibrar } from '../lib/nativo'
import { errinho, sincronizarAgora, temPar } from '../lib/par'

/** Celular: puxar a tela para baixo, lá no alto, atualiza a agenda e o computador. */
export function Puxar() {
  const [d, setD] = useState(0), [indo, setI] = useState(false)
  useEffect(() => {
    if (!matchMedia('(pointer: coarse)').matches) return
    let y = 0, puxa = 0
    const rolou = (t: EventTarget | null) => { for (let x = t as HTMLElement | null; x && x !== document.body; x = x.parentElement) if (x.scrollTop > 0) return true; return scrollY > 0 }
    const pousa = (x: TouchEvent) => { y = x.touches.length > 1 || (x.target as Element).closest?.('.luma-viva') || document.querySelector('dialog[open], .flutua, .leitura') || rolou(x.target) ? 0 : x.touches[0].clientY }
    const anda = (x: TouchEvent) => { if (!y) return; const v = x.touches[0].clientY - y; if (v < 0 || scrollY > 0) { y = 0; puxa = 0; return setD(0) } puxa = Math.min(100, Math.max(0, v - 40) * .35); setD(puxa) }
    const solta = () => { const vale = y && puxa > 62; y = 0; puxa = 0; setD(0); if (!vale) return; setI(true); vibrar(); void Promise.allSettled([salvarJa(), atualizarAgenda(true), temPar ? sincronizarAgora() : null, new Promise(r => setTimeout(r, 800))]).then(() => { setI(false); avisar(temPar && errinho() || 'Tudo em dia.') }) }
    addEventListener('touchstart', pousa, { passive: true }); addEventListener('touchmove', anda, { passive: true }); addEventListener('touchend', solta); addEventListener('touchcancel', solta)
    return () => { removeEventListener('touchstart', pousa); removeEventListener('touchmove', anda); removeEventListener('touchend', solta); removeEventListener('touchcancel', solta) }
  }, [])
  if (!indo && d < 4) return null
  return <div className="puxar" role="status" style={{ translate: `0 ${indo ? 56 : d}px` }}><Luma humor={indo ? 'festa' : 'animada'} cheia={indo ? 1 : d / 62} tamanho={34} /><small>{indo ? 'Atualizando…' : d > 62 ? 'Solte para atualizar' : 'Puxe para atualizar'}</small></div>
}
