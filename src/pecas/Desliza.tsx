import { Check, CalendarArrowUp } from 'lucide-react'
import { useRef, type MouseEvent, type ReactNode } from 'react'
import { vibrar } from '../lib/nativo'

/** Linha que desliza com o dedo: para a direita conclui, para a esquerda passa para amanhã. */
export function Desliza({ children, className, aoFazer, aoAdiar, onContextMenu }: { onContextMenu?: (x: MouseEvent) => void; children: ReactNode; className?: string; aoFazer: () => void; aoAdiar?: () => void }) {
  const r = useRef<HTMLLIElement>(null), g = useRef<{ x: number; y: number; d: number; firme: boolean } | null>(null), andou = useRef(false)
  const por = (d: number) => { const e = r.current!; e.style.setProperty('--d', `${d}px`); e.dataset.lado = d > 8 ? 'fazer' : d < -8 ? 'adiar' : ''; e.classList.toggle('passou', Math.abs(d) > 84) }
  const solta = (vale: boolean) => { const x = g.current; g.current = null; if (!r.current) return; r.current.classList.remove('puxando'); por(0); if (!x?.firme) return; andou.current = true; setTimeout(() => { andou.current = false }, 60); if (vale && x.d > 84) { vibrar(18); aoFazer() } else if (vale && x.d < -84) { vibrar(18); aoAdiar?.() } }
  return <li ref={r} className={`desliza ${className ?? ''}`} onContextMenu={onContextMenu} onClickCapture={x => { if (andou.current) { x.preventDefault(); x.stopPropagation() } }}
    onPointerDown={x => { if (x.pointerType !== 'mouse') g.current = { x: x.clientX, y: x.clientY, d: 0, firme: false } }}
    onPointerMove={x => { const p = g.current; if (!p) return; const d = x.clientX - p.x, v = Math.abs(x.clientY - p.y); if (!p.firme) { if (v > 12) { g.current = null; return } if (Math.abs(d) < 14) return; p.firme = true; r.current!.setPointerCapture(x.pointerId); r.current!.classList.add('puxando') } p.d = aoAdiar ? Math.max(-130, Math.min(130, d)) : Math.max(0, Math.min(130, d)); por(p.d) }}
    onPointerUp={() => solta(true)} onPointerCancel={() => solta(false)}>
    <span className="desliza-tras" aria-hidden="true"><span><Check size={20} />Feito</span><span>Amanhã<CalendarArrowUp size={20} /></span></span><div>{children}</div></li>
}
