import { useId, useRef, useState } from 'react'
import type { Roupa } from '../dados/temas'
import { desenhoLuz } from '../lib/lua'
import { tocar } from '../lib/som'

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
        : humor === 'foco' ? <path d="M56.5 74q3.500 2.600 7 0" stroke={OLHO} strokeWidth="2.2" />
          : <path d="M54.5 72q5.5 6 11 0" stroke={OLHO} strokeWidth="2.4" />}
  </g>
}

function Enfeite({ roupa, humor }: { roupa: Roupa; humor: Humor }) {
  if (humor === 'sono') return <g><path d="M30 36C38 14 66 8 86 20c10 6 15 14 13 24-6-7-12-10-18-9Z" fill="#7a86c9" /><path d="M27 41c14-12 40-14 58-5" stroke="#f4efff" strokeWidth="8" strokeLinecap="round" fill="none" /><circle cx="99" cy="46" r="5.5" fill="#f4efff" /></g>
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
      case 'cristal': return <g strokeLinejoin="round" strokeWidth="1"><path d="M33 32Q60 14 87 32" stroke="#8d6bb0" strokeWidth="3.500" fill="none" strokeLinecap="round" /><path d="M60 0l7 8-3 18h-8L53 8Z" fill="#c99bf0" stroke="#8d58bd" /><path d="M44 10l5 6-1 12h-6l-3-12Z" fill="#a7e3d8" stroke="#5aa99b" /><path d="M76 10l5 6-3 12h-6l-1-12Z" fill="#a7e3d8" stroke="#5aa99b" /></g>
      case 'cogumelo': return <g><path d="M26 33C28 8 44-2 60-2s32 10 34 35Q60 21 26 33Z" fill="#d6463f" /><path d="M26 33Q60 21 94 33q-34-3-68 0Z" fill="#fbead0" /><g fill="#fff4e2"><circle cx="60" cy="8" r="5" /><circle cx="42" cy="15" r="3.6" /><circle cx="78" cy="15" r="3.6" /><circle cx="52" cy="21" r="2.4" /><circle cx="70" cy="21" r="2.400" /></g></g>
      case 'raposa': return <g strokeLinejoin="round"><path d="M27 42L22 6l26 17ZM93 42L98 6 72 23Z" fill="#e0793a" /><path d="M29 34L26 14l14 11ZM91 34l3-20-14 11Z" fill="#fbe3c8" /><path d="M22 6l3 10 7-3ZM98 6l-3 10-7-3Z" fill="#4a2a1c" /></g>
      case 'louro': return <g fill="#7fae5c">{[[29, 38, -58], [35, 30, -44], [42, 24, -30], [50, 20.500, -14], [91, 38, 58], [85, 30, 44], [78, 24, 30], [70, 20.500, 14]].map(([x, y, a]) => <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}><path d="M0 2C-5-2-4-9 0-12 4-9 5-2 0 2Z" /><path d="M0 3C5 2 9-1 9-5 4-5 0-2 0 3Z" fill="#a5cd7f" /></g>)}<circle cx="60" cy="19" r="3" fill="#e2b84c" /></g>
      case 'fada': return <g><path d="M52 24C48 12 42 8 37 8M68 24c4-12 10-16 15-16" stroke="#7a5a9e" strokeWidth="2" fill="none" strokeLinecap="round" /><circle cx="36" cy="8" r="4" fill="#ffd6ec" /><circle cx="84" cy="8" r="4" fill="#ffd6ec" /><path d="M40 27q20-10 40 0" stroke="#8cc273" strokeWidth="3" fill="none" strokeLinecap="round" />{[46, 60, 74].map(x => <circle key={x} cx={x} cy={x === 60 ? 21.500 : 23.500} r="3" fill="#f59ac0" />)}</g>
      case 'abelha': return <g><path d="M50 24C48 13 43 8 38 6M70 24c2-11 7-16 12-18" stroke="#3a2c1a" strokeWidth="2.4" fill="none" strokeLinecap="round" /><circle cx="37" cy="6" r="4.4" fill="#3a2c1a" /><circle cx="83" cy="6" r="4.4" fill="#3a2c1a" /><path d="M31 35Q60 14 89 35l-4-8Q60 8 35 27Z" fill="#f2bb3a" /><path d="M44 22l2 6M60 18v6M76 22l-2 6" stroke="#3a2c1a" strokeWidth="4" /></g>
      case 'chifres': return <g fill="#b3283a" stroke="#7c1525" strokeWidth="1"><path d="M36 32C26 26 22 14 28 4c2 10 10 14 18 19ZM84 32c10-6 14-18 8-28-2 10-10 14-18 19Z" /></g>
      case 'cometa': return <g><path d="M82 22Q50-4 14 12q34-4 54 18Z" fill="#8bc3ff" opacity=".55" /><path d="M80 24Q56 6 30 10q26 4 42 20Z" fill="#dff0ff" opacity=".8" /><path d="M82 12l3.500 8.500 8.500 3.500-8.500 3.500L82 36l-3.500-8.500L70 24l8.500-3.500Z" fill="#ffe48a" /></g>
      case 'anel': return <g transform="rotate(-12 60 72)" fill="none" strokeLinecap="round"><path d="M4 72C4 92 116 92 116 72" stroke="#c98f4c" strokeWidth="7" /><path d="M4 71C5 90 115 90 116 71" stroke="#f0cf95" strokeWidth="2.400" /></g>
      case 'sol': return <g fill="#f2b13c" stroke="#d18a1c" strokeWidth=".8" strokeLinejoin="round">{[-64, -43, -21, 0, 21, 43, 64].map((a, i) => <path key={a} d={i % 2 ? 'M-5-39L0-52 5-39Z' : 'M-6-39L0-59 6-39Z'} transform={`translate(60 62) rotate(${a})`} />)}</g>
      case 'veu': return <g><path d="M20 50C20 22 40 12 60 12s40 10 40 38c-10-14-22-20-40-20S30 36 20 50Z" fill="#7a3f9c" /><path d="M22 44C32 28 46 24 60 24s28 4 38 20" stroke="#e8bd4e" strokeWidth="2.4" fill="none" />{[36, 48, 60, 72, 84].map((x, i) => <circle key={x} cx={x} cy={[33, 28, 26, 28, 33][i]} r="2.600" fill="#ffe08a" />)}<path d="M60 14l5 6-5 7-5-7Z" fill="#7fe0d8" /></g>
      case 'capuz': return <g><path d="M14 70C10 34 34 6 60 2c26 4 50 32 46 68-3-26-20-42-46-42S17 44 14 70Z" fill="#4d5f5a" /><path d="M18 56C26 38 42 30 60 30s34 8 42 26" stroke="#a9c7bd" strokeWidth="1.8" fill="none" strokeDasharray="5 4" /><path d="M60 8v12M60 8l6 5M60 14l6 5" stroke="#d9b67c" strokeWidth="2" fill="none" strokeLinecap="round" /></g>
      case 'gato': return <g strokeLinejoin="round"><path d="M27 42L24 8l24 15ZM93 42L96 8 72 23Z" fill="#2c2736" /><path d="M31 33l-2-14 12 8ZM89 33l2-14-12 8Z" fill="#f59aa5" /><path d="M23 68l-14-3M23 74H9M97 68l14-3M97 74h14" stroke="#2c2736" strokeWidth="1.6" strokeLinecap="round" /></g>
      case 'vela': return <g strokeLinejoin="round"><path d="M51 2h18v23H51Z" fill="#fff3dc" stroke="#c9a877" strokeWidth="1" /><path d="M51 2h18v8c-2 3-4 2-4-1-1 7-5 7-5 1-1 4-4 4-4 0-1 3-5 3-5-1Z" fill="#f0d3a0" /><path d="M60 2v-4" stroke="#4a3524" strokeWidth="1.600" /><path className="pisca" d="M60-2c-7-5-1-10 0-16 1 6 7 11 0 16Z" fill="#ff9d2e" /><path className="pisca" d="M60-3c-3-2-1-5 0-8 1 3 3 6 0 8Z" fill="#fff0b0" /><path d="M42 25q18-6 36 0-3 6-18 6t-18-6Z" fill="#b9793f" stroke="#8a5527" strokeWidth="1" /></g>
      case 'rosas': return <g>{[[42, 24, 6], [60, 18, 8], [78, 24, 6]].map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y})`}><path d={`M${-r - 5} 5Q${-r} ${-r + 1} 0 2 ${r} ${-r + 1} ${r + 5} 5 0 ${r + 4} ${-r - 5} 5Z`} fill="#6f9a5b" /><circle r={r} fill="#b52c4e" /><path d={`M${-r * .5} 0a${r * .5} ${r * .5} 0 1 1 ${r * .7} ${r * .4}M${-r * .75} ${r * .2}a${r * .8} ${r * .8} 0 0 0 ${r * 1.5} 0`} stroke="#f08aa0" strokeWidth="1.300" fill="none" strokeLinecap="round" /></g>)}</g>
      case 'morcego': return <g strokeLinejoin="round"><path d="M34 34L28 6l20 16ZM86 34l6-28-20 16Z" fill="#4b3672" /><path d="M36 28l-4-14 10 9ZM84 28l4-14-10 9Z" fill="#a783d6" /><path d="M55 78l2.500 5 2.500-5M60 78l2.500 5 2.500-5" fill="#fff" /></g>
      case 'aranha': return <g><path d="M52 13Q44 3 38 13L34 27M52 16Q44 10 42 17L41 25M68 13Q76 3 82 13L86 27M68 16Q76 10 78 17L79 25" stroke="#4a3b61" strokeWidth="2.400" fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx="60" cy="13" r="11" fill="#6d5a86" stroke="#4a3b61" strokeWidth="1.200" /><circle cx="56" cy="13" r="3.200" fill="#fff" /><circle cx="64" cy="13" r="3.200" fill="#fff" /><circle cx="56.600" cy="13.600" r="1.600" fill="#2c2438" /><circle cx="63.400" cy="13.600" r="1.600" fill="#2c2438" /><path d="M57.500 18.500q2.500 2 5 0" stroke="#2c2438" strokeWidth="1.200" fill="none" strokeLinecap="round" /></g>
      case 'vampiro': return <g><path d="M23 48C26 24 44 16 60 16s34 8 37 32c-8-10-16-14-24-14-6 0-9 3-13 10-4-7-7-10-13-10-8 0-16 4-24 14Z" fill="#231c26" /><path d="M53 76l2.500 5.500L58 76M62 76l2.500 5.500L67 76" fill="#fff" stroke="#d9cbd0" strokeWidth=".5" /></g>
      case 'abobora': return <g><path d="M26 36C28 16 44 8 60 14c16-6 32 2 34 22Q60 22 26 36Z" fill="#ef8a35" /><path d="M43 27C43 18 48 14 53 13M77 27c0-9-5-13-10-14M60 24V14" stroke="#c4631c" strokeWidth="1.8" fill="none" /><path d="M58 14C56 6 60 1 67 0l2 5c-4 1-5 4-4 9Z" fill="#6c8f3e" /><path d="M64 8c8-6 16-3 18 3-7 3-13 2-18-3Z" fill="#8fb556" /></g>
      case 'sereia': return <g><path d="M34 29Q60 12 86 29" stroke="#f0c9a0" strokeWidth="3" fill="none" /><path d="M60 26C48 22 48 8 60 6c12 2 12 16 0 20ZM60 26V6M60 26l-7-15M60 26l7-15" fill="#ffb3c6" stroke="#d97a96" strokeWidth="1.100" /><g fill="#fff6ee"><circle cx="43" cy="23.500" r="3" /><circle cx="77" cy="23.500" r="3" /><circle cx="35" cy="28.500" r="2.300" /><circle cx="85" cy="28.500" r="2.300" /></g></g>
      case 'antena': return <g><path d="M58 23C52 4 74-6 88 4c4 3 5 8 4 12" stroke="#4a7fa8" strokeWidth="2.6" fill="none" strokeLinecap="round" /><circle cx="92" cy="19" r="11" fill="#5ee0f0" opacity=".25" /><circle className="pisca" cx="92" cy="19" r="5.500" fill="#b9fbff" /></g>
      case 'guarda': return <g><path d="M60 26V-2" stroke="#7a5a3c" strokeWidth="2.400" /><path d="M20 22C22 2 42-9 60-9s38 11 40 31c-7-6-13-6-20 0-6-6-14-6-20 0-6-6-14-6-20 0-7-6-13-6-20 0Z" fill="#e2766f" /><path d="M40 22C42 6 50-4 60-9c10 5 18 15 20 31" stroke="#fbd9cf" strokeWidth="1.400" fill="none" /></g>
      case 'sapo': return <g><circle cx="40" cy="22" r="11" fill="#7fb85a" /><circle cx="80" cy="22" r="11" fill="#7fb85a" /><path d="M28 38Q60 14 92 38l-5-12Q60 10 33 26Z" fill="#7fb85a" /><circle cx="40" cy="20" r="6.500" fill="#fff" /><circle cx="80" cy="20" r="6.500" fill="#fff" /><circle cx="41.500" cy="21" r="3.300" fill="#2b2440" /><circle cx="78.500" cy="21" r="3.300" fill="#2b2440" /></g>
      case 'floco': return <g strokeLinejoin="round"><path d="M34 30l-4-16 12 8 5-17 7 14 6-22 6 22 7-14 5 17 12-8-4 16Q60 16 34 30Z" fill="#bfe6f7" stroke="#6bb1d1" strokeWidth="1.100" /><path d="M60 6v14M54 9.500l12 7M66 9.500l-12 7" stroke="#fff" strokeWidth="1.700" strokeLinecap="round" /></g>
      case 'flores': return <g><path d="M30 34Q60 10 90 34" stroke="#79a86a" strokeWidth="3" fill="none" />{[[33, 30], [46, 22], [60, 19], [74, 22], [87, 30]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y}) scale(${i === 2 ? 1.15 : .9})`}>{[0, 72, 144, 216, 288].map(a => <circle key={a} cy="-4" r="3.300" fill={i % 2 ? '#fff' : '#ffc4d8'} transform={`rotate(${a})`} />)}<circle r="2.200" fill="#f2c14e" /></g>)}</g>
      case 'girassol': return <g transform="translate(84 28)">{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0-7C-4-11-3-16 0-18c3 2 4 7 0 11Z" fill={i % 2 ? '#f7c62f' : '#eda81f'} transform={`rotate(${i * 30})`} />)}<circle r="7.500" fill="#6b4322" /><g fill="#8f6134"><circle cx="-2.500" cy="-2" r="1.300" /><circle cx="2.500" cy="-2" r="1.300" /><circle cy="2.500" r="1.300" /></g></g>
      case 'unicornio': return <g strokeLinejoin="round"><path d="M53 26L60-8l7 34Q60 22 53 26Z" fill="#ffe08a" stroke="#d9a93c" strokeWidth="1" /><path d="M55 17l9-3M57 8l6-2" stroke="#d9a93c" strokeWidth="1.500" /><path d="M36 32L32 12l14 11ZM84 32l4-20-14 11Z" fill="#fff" stroke="#d8c3e6" strokeWidth="1" /><path d="M66 24c10-2 22 3 28 13-10-2-14 0-18-4-6 0-9-3-10-9Z" fill="#f59ac8" /><path d="M72 28c10 1 20 9 23 20-7-4-11-4-14-9-5-2-8-5-9-11Z" fill="#a99cf0" /><path d="M80 36c8 4 14 12 15 22-6-5-9-6-11-11-4-3-5-6-4-11Z" fill="#8fdce8" /></g>
      case 'coelha': return <g><path d="M46 26C32 14 30-6 36-14c10 2 16 20 16 38ZM74 26C88 14 96 0 92-8c-10-2-22 14-24 32Z" fill="#fbf3f0" stroke="#d9c4bf" strokeWidth="1" /><path d="M46 18C38 8 36-2 38-8c5 4 9 16 10 26ZM74 18c8-8 14-16 14-21-6 1-13 11-16 21Z" fill="#f7b6bf" /><path d="M57 69.500q3-2 6 0l-3 3Z" fill="#e88b98" /></g>
      case 'anjo': return <g><ellipse cx="60" cy="9" rx="19" ry="5" fill="none" stroke="#f2cf63" strokeWidth="3.400" /><ellipse cx="60" cy="8.500" rx="19" ry="5" fill="none" stroke="#fff6d6" strokeWidth="1" /></g>
      case 'maga': return <g strokeLinejoin="round"><path d="M34 29C46 22 52 2 74-12c2 5-2 8 0 14 2 10 8 18 14 27Q60 18 34 29Z" fill="#33407f" /><path d="M20 34q40-17 80 0-40-7-80 0Z" fill="#232d60" /><path d="M36 27q24-10 49 1" stroke="#ffd873" strokeWidth="3" fill="none" /><g fill="#ffd873"><path d="M64 0l1.600 4 4 1.600-4 1.600L64 11l-1.600-3.800-4-1.600 4-1.600Z" /><circle cx="54" cy="16" r="1.600" /><circle cx="73" cy="16" r="1.800" /></g><path d="M100 96L108 70" stroke="#8a5a36" strokeWidth="3" strokeLinecap="round" /><path d="M109 58l2.600 6.400 6.400 2.600-6.400 2.600L109 76l-2.600-6.400L100 67l6.400-2.600Z" fill="#ffd873" /></g>
      case 'pirata': return <g strokeLinejoin="round"><path d="M18 34C22 14 34 12 44 6q16-9 32 0c10 6 22 8 26 28Q60 14 18 34Z" fill="#2b2230" /><path d="M18 34Q60 14 102 34" stroke="#e8c069" strokeWidth="2.600" fill="none" /><g fill="#f4ede0"><circle cx="60" cy="11" r="5" /><path d="M57 14h6v4h-6Z" /></g><circle cx="58" cy="11" r="1.300" fill="#2b2230" /><circle cx="62" cy="11" r="1.300" fill="#2b2230" /><path d="M21 53Q46 47 67 56M82 56Q91 50 98 48" stroke="#2b2230" strokeWidth="2" fill="none" /><path d="M65 55q9-4 18 0 2 13-9 15-11-2-9-15Z" fill="#2b2230" /></g>
      case 'dragao': return <g strokeLinejoin="round"><path d="M38 30C26 24 20 12 26 0c4 10 14 12 22 22ZM82 30c12-6 18-18 12-30-4 10-14 12-22 22Z" fill="#f2e3b4" stroke="#b99a55" strokeWidth="1" /><path d="M46 25l4-13 6 9 4-15 4 15 6-9 4 13Q60 18 46 25Z" fill="#6fae4e" stroke="#3f7a35" strokeWidth="1.100" /></g>
      case 'astronauta': return <g><circle cx="60" cy="60" r="49" fill="#bfe0f7" opacity=".16" /><circle cx="60" cy="60" r="49" fill="none" stroke="#9fb0c4" strokeWidth="7.500" /><circle cx="60" cy="60" r="49" fill="none" stroke="#e9eef4" strokeWidth="5" /><path d="M27 32q8-13 22-17" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".75" /><rect x="5" y="52" width="9" height="20" rx="4" fill="#ff9c5c" /><rect x="106" y="52" width="9" height="20" rx="4" fill="#ff9c5c" /></g>
      default: return null
    }
  })()
  const faixa = humor === 'treino' && <g><path d="M22.5 49C40 39 80 39 97.5 49l-1.5-7C80 32 40 32 24 42Z" fill="#e8627a" /><path d="M96 44l12-6M96 46l13 3" stroke="#e8627a" strokeWidth="4" strokeLinecap="round" /></g>
  return <>{faixa}{peca}{extra}</>
}

/** asas e capas ficam atrás do corpo */
function Costas({ roupa }: { roupa: Roupa }) {
  const par = (d: string, cor: string, traco: string, op = 1) => <g fill={cor} stroke={traco} strokeWidth="1.200" strokeLinejoin="round" opacity={op}><path d={d} /><path d={d} transform="translate(120 0) scale(-1 1)" /></g>
  switch (roupa) {
    case 'anel': return <path d="M4 72C4 52 116 52 116 72" transform="rotate(-12 60 72)" stroke="#b07a3e" strokeWidth="6" fill="none" strokeLinecap="round" />
    case 'fada': return par('M30 60C10 30-6 34 0 54c4 12 16 14 28 14C14 72 8 84 16 92c8 6 16-8 18-20Z', '#c9f0e2', '#7fc4ae', .85)
    case 'abelha': return par('M32 56C14 34 0 38 0 52s16 18 32 14Z', '#fdf6dc', '#d9b45a', .85)
    case 'anjo': return par('M34 58C18 36 2 34-2 42c4 2 4 6 2 8 4 0 6 4 4 8 4-1 7 3 6 7 4-1 7 2 7 6 8 2 14-2 18-6Z', '#ffffff', '#b9c6de')
    case 'morcego': return par('M32 58C20 44 8 38-4 40c6 6 6 12 4 18 5-3 10-2 12 4 3-4 8-3 9 3 4-3 8-2 11 1Z', '#4b3672', '#2f2150')
    case 'sereia': return par('M34 78C20 70 6 74 0 84c6 0 9 3 9 7-5 1-8 5-8 10 12 3 28-2 38-13Z', '#5fcdb8', '#2f9684')
    case 'dragao': return par('M32 60C22 40 8 30-4 32c6 8 4 14 2 20 6-3 11 0 12 7 4-4 9-2 10 5 4-3 8-2 12 0Z', '#5c9a43', '#35682c')
    case 'vampiro': return <path d="M20 34L6 20C-2 56 2 92 18 108h84c16-16 20-52 12-88l-14 14Z" fill="#8f1f33" stroke="#231c26" strokeWidth="3" strokeLinejoin="round" />
    default: return null
  }
}

/** A Luma. "cheia" vai de 0 (lua nova) a 1 (lua cheia). */
export function Luma({ cheia = 1, humor = 'animada', roupa = 'broto', tamanho = 120, aoTocar, nome = 'Luma', rotulo }: { rotulo?: string; cheia?: number; humor?: Humor; roupa?: Roupa; tamanho?: number; aoTocar?: () => void; nome?: string }) {
  const id = useId().replace(/:/g, ''), [pulo, setPulo] = useState(0)
  const toques = useRef<number[]>([]), jeito = pulo ? ['luma-pula', 'luma-gira', 'luma-danca'][pulo % 10 === 9 ? 2 : pulo % 4 === 3 ? 1 : 0] : ''
  const desenho = <svg key={pulo} className={`luma luma-${humor}${jeito && ` ${jeito}`}`} viewBox="0 0 120 112" width={tamanho} height={tamanho * 112 / 120} role="img" aria-label={`${nome}, a lua mascote`}>
    <defs><radialGradient id={`${id}a`} cx=".38" cy=".32" r=".8"><stop offset="0" stopColor="#fffbe8" /><stop offset=".7" stopColor="#ffeeb8" /><stop offset="1" stopColor="#f3d68c" /></radialGradient>
      <radialGradient id={`${id}h`}><stop offset=".55" stopColor="#ffe9a8" stopOpacity={.12 + cheia * .4} /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></radialGradient>
      <radialGradient id={`${id}s`} cx=".4" cy=".34" r=".8"><stop offset="0" stopColor="#dcd3ea" /><stop offset=".7" stopColor="#c6bcdc" /><stop offset="1" stopColor="#a99fc6" /></radialGradient>
      <clipPath id={`${id}c`}><circle cx="60" cy="62" r="40" /></clipPath><filter id={`${id}b`} x="-.4" y="-.2" width="1.8" height="1.4"><feGaussianBlur stdDeviation="6" /></filter></defs>
    <circle cx="60" cy="62" r="58" fill={`url(#${id}h)`} />
    {humor !== 'sono' && <Costas roupa={roupa} />}
    <circle cx="60" cy="62" r="40" fill={`url(#${id}s)`} />
    <g clipPath={`url(#${id}c)`}><path d={desenhoLuz(Math.max(.02, Math.min(1, cheia)) / 2, 60, 62, 44)} fill={`url(#${id}a)`} filter={cheia < .97 ? `url(#${id}b)` : undefined} /></g>
    <g fill="#8f87a8" opacity=".17"><circle cx="78" cy="40" r="6" /><circle cx="33" cy="54" r="4" /><circle cx="62" cy="92" r="5" /><circle cx="88" cy="84" r="3" /></g>
    <Rosto humor={humor} /><Enfeite roupa={roupa} humor={humor} />
    {humor === 'sono' && <g className="luma-z" fill="currentColor" fontFamily="Georgia, serif" fontStyle="italic"><text x="101" y="34" fontSize="13">z</text><text x="109" y="20" fontSize="10">z</text></g>}
    {humor === 'festa' && <g className="luma-brilho" fill="#ffe48a"><path d="M12 28l2 6 6 2-6 2-2 6-2-6-6-2 6-2ZM108 24l2 6 6 2-6 2-2 6-2-6-6-2 6-2ZM104 92l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.500Z" /></g>}
  </svg>
  return aoTocar ? <button type="button" className="luma-botao" onClick={() => { const n = Date.now(); toques.current = [...toques.current.filter(x => n - x < 900), n]; setPulo(p => toques.current.length > 2 ? p - p % 10 + 19 : p % 10 === 8 ? p + 2 : p + 1); tocar('luma'); aoTocar() }} aria-label={rotulo ?? `Tocar na ${nome}`}>{desenho}</button> : desenho
}
