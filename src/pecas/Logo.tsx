import { useId } from 'react'

const LUA = 'M29 13.500A19.500 19.500 0 1 0 50.500 35 A15.500 15.500 0 0 1 29 13.500Z', ESTRELA = 'M43.500 13Q44.820 19.680 51.500 21 44.820 22.320 43.500 29 42.180 22.320 35.500 21 42.180 19.680 43.500 13Z'
/** A marca: lua e estrela no mesmo traço dos outros apps da família. As cores acompanham o tema. */
export function Logo({ tamanho = 40 }: { tamanho?: number }) {
  const id = useId().replace(/:/g, '')
  return <svg className="logo" viewBox="0 0 64 64" width={tamanho} height={tamanho} role="img" aria-label="Lunário">
    <defs><linearGradient id={`b${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" className="logo-b1" /><stop offset="1" className="logo-b2" /></linearGradient><linearGradient id={`l${id}`} x1="0" y1="1" x2="1" y2="0"><stop offset="0" className="logo-l1" /><stop offset="1" className="logo-l2" /></linearGradient></defs>
    <rect width="64" height="64" rx="16" fill={`url(#b${id})`} /><g strokeWidth="3.500" strokeLinejoin="round"><g fill="#000" stroke="#000" opacity=".22" transform="translate(2.5 3)"><path d={LUA} /><path d={ESTRELA} strokeWidth="3" /></g><path d={LUA} fill={`url(#l${id})`} stroke={`url(#l${id})`} /><path d={ESTRELA} className="logo-e" strokeWidth="3" /></g></svg>
}
