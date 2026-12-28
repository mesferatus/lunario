import { useId, useState } from 'react'
import type { Roupa } from '../dados/temas'
import { desenhoLuz } from '../lib/lua'

export type Humor = 'animada' | 'foco' | 'treino' | 'sono' | 'festa'
const OLHO = '#2b2440', BOCHECHA = '#f59aa5'

function Rosto({ humor }: { humor: Humor }) {
  const fechado = humor === 'sono', rindo = humor === 'festa'
  return <g strokeLinecap="round" fill="none">
    <ellipse cx="37" cy="72" rx="6.5" ry="4.2" fill={BOCHECHA} opacity=".75" /><ellipse cx="83" cy="72" rx="6.5" ry="4.2" fill={BOCHECHA} opacity=".75" />
    {fechado ? <path d="M40 63q5 4 10 0M70 63q5 4 10 0" stroke={OLHO} strokeWidth="2.6" />
      : rindo ? <path d="M40 64q5-7 10 0M70 64q5-7 10 0" stroke={OLHO} strokeWidth="2.8" />
        : <g className="luma-olhos" fill={OLHO}>
          {[46, 74].map(x => <g key={x} transform={humor === 'foco' ? 'translate(0 1.5)' : undefined}><ellipse cx={x} cy="62" rx="4.6" ry="5.8" /><circle cx={x + 1.6} cy="59.6" r="1.7" fill="#fff" /><circle cx={x - 1.6} cy="64.2" r=".9" fill="#fff" /></g>)}
        </g>}
    {humor === 'treino' && <path d="M40 53l9 2M80 53l-9 2" stroke={OLHO} strokeWidth="2.2" />}
    {rindo ? <path d="M53 71q7 11 14 0Z" fill="#b3435c" stroke={OLHO} strokeWidth="1.6" strokeLinejoin="round" />
      : fechado ? <ellipse cx="60" cy="74" rx="2.4" ry="3" fill="#b3435c" />
        : humor === 'foco' ? <path d="M57 74h6" stroke={OLHO} strokeWidth="2.2" />
          : <path d="M54.5 72q5.5 6 11 0" stroke={OLHO} strokeWidth="2.4" />}
  </g>
}

function Enfeite({ roupa, humor }: { roupa: Roupa; humor: Humor }) {
  if (humor === 'sono') return <g><path d="M30 36C38 14 66 8 86 20c10 6 15 14 13 24-6-7-12-10-18-9Z" fill="#7a86c9" /><path d="M27 41c14-12 40-14 58-5" stroke="#f4efff" strokeWidth="8" strokeLinecap="round" fill="none" /><circle cx="99" cy="46" r="5.5" fill="#f4efff" /></g>
  if (humor === 'treino') return <g><path d="M22.5 49C40 39 80 39 97.5 49l-1.5-7C80 32 40 32 24 42Z" fill="#e8627a" /><path d="M96 44l12-6M96 46l13 3" stroke="#e8627a" strokeWidth="4" strokeLinecap="round" /></g>
  const extra = humor === 'foco' ? <g fill="rgba(255,255,255,.22)" stroke="#5b4a34" strokeWidth="2.2"><circle cx="46" cy="63" r="10.5" /><circle cx="74" cy="63" r="10.5" /><path d="M56.5 62q3.5-3 7 0" fill="none" /></g> : null
  const peca = (() => {
    switch (roupa) {
      case 'broto': return <g><path d="M60 24q-1-8 1-13" stroke="#5f8a4c" strokeWidth="2.6" fill="none" strokeLinecap="round" /><path d="M61 13C52 13 45 8 44 0c10 0 16 5 17 13Z" fill="#8cc273" /><path d="M61 13c0-8 6-13 15-13 0 8-6 13-15 13Z" fill="#6fa85a" /></g>
      case 'coroa': return <g><path d="M40 28L37 9l12 9L60 4l11 14 12-9-3 19Q60 21 40 28Z" fill="#e8bd4e" stroke="#b58a23" strokeWidth="1.2" strokeLinejoin="round" /><circle cx="60" cy="17" r="2.8" fill="#a672e8" /><circle cx="45" cy="21" r="1.8" fill="#f2f0ff" /><circle cx="75" cy="21" r="1.8" fill="#f2f0ff" /></g>
      case 'chapeu': return <g><path d="M36 28C46 22 50 8 66 1c4 3 0 7 4 11 4 5 9 10 14 17Q60 22 36 28Z" fill="#4a2f45" /><path d="M42 25q18-7 36-1l2 5q-20-6-42 0Z" fill="#e8965f" /><path d="M22 33q38-15 76 0-38-6-76 0Z" fill="#37213a" /></g>
      case 'flor': return <g transform="translate(86 32)">{[0, 72, 144, 216, 288].map(a => <ellipse key={a} cy="-7.5" rx="5" ry="7.5" fill="#ec4d68" transform={`rotate(${a})`} />)}<circle r="3.4" fill="#ffd36b" /><path d="M0 0l7 9" stroke="#ffd36b" strokeWidth="1.8" strokeLinecap="round" /></g>
      case 'estrela': return <g fill="#ffe48a"><path d="M60 4l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" /><path d="M38 16l1.6 4.400L44 22l-4.4 1.600L38 28l-1.6-4.400L32 22l4.4-1.600ZM82 16l1.6 4.400L88 22l-4.4 1.600L82 28l-1.6-4.400L76 22l4.4-1.600Z" opacity=".85" /></g>
      case 'halo': return <g><ellipse cx="60" cy="15" rx="24" ry="6" fill="none" stroke="#f09a58" strokeWidth="3" /><ellipse cx="60" cy="15" rx="24" ry="6" fill="none" stroke="#ffe0b8" strokeWidth="1" /></g>
      case 'concha': return <g transform="translate(83 33) rotate(28)"><path d="M0 9C-14 6-14-10 0-12 14-10 14 6 0 9Z" fill="#ffb9a3" /><path d="M0 9V-12M0 9L-8-8M0 9L8-8" stroke="#e08a72" strokeWidth="1.3" /></g>
      case 'cristal': return <g strokeLinejoin="round" strokeWidth="1"><path d="M60 0l7 8-3 18h-8L53 8Z" fill="#c99bf0" stroke="#8d58bd" /><path d="M44 10l5 6-1 12h-6l-3-12Z" fill="#a7e3d8" stroke="#5aa99b" /><path d="M76 10l5 6-3 12h-6l-1-12Z" fill="#a7e3d8" stroke="#5aa99b" /></g>
      default: return null
    }
  })()
  return <>{peca}{extra}</>
}

/** A Luma. "cheia" vai de 0 (lua nova) a 1 (lua cheia). */
export function Luma({ cheia = 1, humor = 'animada', roupa = 'broto', tamanho = 120, aoTocar, nome = 'Luma' }: { cheia?: number; humor?: Humor; roupa?: Roupa; tamanho?: number; aoTocar?: () => void; nome?: string }) {
  const id = useId().replace(/:/g, ''), [pulo, setPulo] = useState(0)
  const desenho = <svg key={pulo} className={`luma luma-${humor}${pulo ? ' luma-pula' : ''}`} viewBox="0 0 120 112" width={tamanho} height={tamanho * 112 / 120} role="img" aria-label={`${nome}, a lua mascote`}>
    <defs><radialGradient id={`${id}a`} cx=".38" cy=".32" r=".8"><stop offset="0" stopColor="#fffbe8" /><stop offset=".7" stopColor="#ffeeb8" /><stop offset="1" stopColor="#f3d68c" /></radialGradient>
      <radialGradient id={`${id}h`}><stop offset=".55" stopColor="#ffe9a8" stopOpacity={.12 + cheia * .4} /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></radialGradient></defs>
    <circle cx="60" cy="62" r="58" fill={`url(#${id}h)`} />
    <circle cx="60" cy="62" r="40" fill="#b9bdd3" />
    <path d={desenhoLuz(Math.max(.02, Math.min(1, cheia)) / 2, 60, 62, 40)} fill={`url(#${id}a)`} />
    <g fill="#8f87a8" opacity=".17"><circle cx="78" cy="40" r="6" /><circle cx="33" cy="54" r="4" /><circle cx="62" cy="92" r="5" /><circle cx="88" cy="84" r="3" /></g>
    <Rosto humor={humor} /><Enfeite roupa={roupa} humor={humor} />
    {humor === 'sono' && <g className="luma-z" fill="currentColor" fontFamily="Georgia, serif" fontStyle="italic"><text x="101" y="34" fontSize="13">z</text><text x="109" y="20" fontSize="10">z</text></g>}
    {humor === 'festa' && <g className="luma-brilho" fill="#ffe48a"><path d="M12 28l2 6 6 2-6 2-2 6-2-6-6-2 6-2ZM108 24l2 6 6 2-6 2-2 6-2-6-6-2 6-2ZM104 92l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.500Z" /></g>}
  </svg>
  return aoTocar ? <button type="button" className="luma-botao" onClick={() => { setPulo(p => p + 1); aoTocar() }} aria-label={`Tocar na ${nome}`}>{desenho}</button> : desenho
}
