import { useEffect, useRef, useState } from 'react'
import { MOVIMENTOS, NOME_MUSCULO, type Movimento, type Musculo } from '../dados/movimentos'
import { corpo, entre, type MembroPronto, type P } from '../lib/boneco'

type Cor = (m: Musculo) => string
const em = (p: P, g: number) => `translate(${p[0].toFixed(2)} ${p[1].toFixed(2)}) rotate(${g.toFixed(2)})`

function Perna({ m, cor, longe }: { m: MembroPronto; cor: Cor; longe?: boolean }) {
  return <g className={longe ? 'b-longe' : undefined}>
    <g transform={em(m.meio, -m.a[1])}><path className="b-pele" d="M-6.5-2C-11 8-9 24-4 44H4C5 30 8 10 6.5-2Z" /><path className={cor('panturrilha')} d="M-5.8 1C-10.5 9-8.5 21-3.4 31-.8 24 .2 10-1.5 1Z" /><path className="b-fio" d="M2.5 3C4 14 3.5 26 2 36" /></g>
    <g transform={em(m.fim, -m.pe)}><path className="b-pele" d="M-5.5-3C-7 2-6.5 6-5 7H14.500C17.5 6 14 2.5 4-3Z" /><path className={cor('pe')} d="M-5.2 4.500C-4 6 0 4.2 4 4.600S12 5 15 5.400C15 7 14 7 13 7H-5Z" /></g>
    <g transform={em(m.ini, -m.a[0])}><path className="b-pele" d="M-11.5-3C-14 12-9 30-6.5 46.500Q0 50 6.5 46.500C9 34 13 14 10.5-3Z" /><path className={cor('quadriceps')} d="M1.5 1C10 0 12 16 6.8 40 3.5 43 1 40 .8 34 0 22-1 10 1.5 1Z" /><path className={cor('posterior')} d="M-2 7C-12.5 6-10.5 26-5.9 43-2 41-1.4 32-1.6 24-1.8 17-1 12-2 7Z" /><path className="b-fio" d="M5 5C7 16 6 28 4 38" /><circle cy="46" r="4.6" className="b-pele b-junta" /></g>
  </g>
}
function Braco({ m, cor, longe }: { m: MembroPronto; cor: Cor; longe?: boolean }) {
  return <g className={longe ? 'b-longe' : undefined}>
    <g transform={em(m.ini, -m.a[0])}><path className="b-pele" d="M-6-3C-7.5 8-5 20-4 29H4C5.5 20 7 8 6-3Z" /><path className={cor('triceps')} d="M-1 7C-7.5 7-6 18-3.5 26-.8 24-.6 14-1 7Z" /><path className={cor('biceps')} d="M1 8C7 8 6 19 3.2 25 .6 23 .5 14 1 8Z" /><path className={cor('ombro')} d="M-6.5 0C-7-9 7-9 6.8 0 6.5 7 2 11 0 13-3 10-6.5 7-6.5 0Z" /></g>
    <g transform={em(m.meio, -m.a[1])}><path className="b-pele" d="M-4.5-2C-6 7-4 18-2.8 26H2.800C4.5 17 6 7 4.5-2Z" /><circle cy="28.5" r="4" className="b-pele" /></g>
  </g>
}
function DeLado({ m, t, cor }: { m: Movimento; t: number; cor: Cor }) {
  const c = corpo(entre(m.poses![0], m.poses![1], t)), Fundo = m.fundo, giro = (c.tronco - c.perna.a[0]) / 2
  return <g transform={m.escala ? `translate(120 170) scale(${m.escala}) translate(-120 -170)` : undefined}>{Fundo?.(c, t)}
    <Braco m={c.braco2} cor={cor} longe /><Perna m={c.perna2} cor={cor} longe />
    <g transform={em(c.ombro, c.cabeca)}><path className="b-pele" d="M-4 2-3.5-10H4L5 2Z" /><path className="b-pele" d="M-8-17C-9-29 9-30 9.5-18 10-14 10.5-13 9.5-12 9-6 5-5 1-6-5-7-8-11-8-17Z" /><circle cx="-10.500" cy="-23" r="5" className="b-cabelo" /><path d="M8-23.500C7-31-8-32-9.500-21-10-15-8-9-4.500-7-3-10-3.500-13-2-16 3-17 6-20 8-23.500Z" className="b-cabelo" /><circle cx="5.600" cy="-16.500" r="1.100" className="b-olho" /><path d="M5.500-10.500q1.800.700 3-.300" className="b-boca" /></g>
    <g transform={em(c.quadril, giro)}><path className="b-pele" d="M0-13C-9-15-14.5-8-14.2 1-13.5 10-7 14-1 12L4 0Z" /></g><Perna m={c.perna} cor={cor} />
    <g transform={em(c.quadril, c.tronco)}><path className="b-pele" d="M-10 6C-13-6-7.5-14-9.5-24-13-38-10-48-5-54H4.500C11-48 13-38 9.5-26 7.5-16 10-6 9.5 5 4 10-5 10-10 6Z" />
      <path className={cor('peito')} d="M3-50C12-47 13.5-36 8.8-31.5 4.5-31 1.5-35 1.5-40Z" /><path className={cor('abdomen')} d="M4.5-29C8.5-27 6.5-16 8.2-1 5-1 3.3-4 3-10Z" /><path className="b-fio" d="M4-22H8M4-14.500H7.800M4.5-7.500H8.2" /><path className={cor('costas')} d="M-3.5-51C-12-48-12.5-33-8.5-21-3-23 .5-34-3.5-51Z" /><path className={cor('lombar')} d="M-8.7-19C-8-12-10.5-7-10.2-2-6-3-5-11-6-19Z" /><path className={cor('medio')} d="M2-13C-5-17-10-13-10.5-8L-6-2 3-1Z" /></g>
    <g transform={em(c.quadril, giro)}><path className={cor('gluteo')} d="M-2-10.5C-9-12.5-13.2-6.5-12.8 1-12.2 8.5-7 11.5-2.5 9 1.5 5 2.5-5-2-10.5Z" /></g>
    <Braco m={c.braco} cor={cor} />{m.frente?.(c, t)}</g>
}

const osso = (a: P, b: P, r1: number, r2: number) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l; return `M${a[0] + nx * r1} ${a[1] + ny * r1}L${b[0] + nx * r2} ${b[1] + ny * r2}A${r2} ${r2} 0 0 0 ${b[0] - nx * r2} ${b[1] - ny * r2}L${a[0] - nx * r1} ${a[1] - ny * r1}A${r1} ${r1} 0 0 0 ${a[0] + nx * r1} ${a[1] + ny * r1}Z` }
function Sentada({ t, cor, inclina }: { t: number; cor: Cor; inclina: boolean }) {
  const y = 116, om = inclina ? 70 : 60, abre = 15 + 31 * t, cab = om - (inclina ? 14 : 22)
  return <><path d="M8 170H232" className="b-chao" /><path d="M88 128H152" className="b-estofado" /><path d="M98 118V44H142V118" className="b-estofado" opacity=".45" /><path d="M120 131V170M98 170H142" className="b-metal" />
    {[-1, 1].map(s => <g key={s}><path className={`${cor('gluteo')} b-borda`} d={`M${120 + s * 9} 108C${120 + s * 25} 105 ${120 + s * 27} 126 ${120 + s * 10} 127Z`} /></g>)}
    <path className="b-pele" d={`M100 ${om}C108 ${om - 6} 132 ${om - 6} 140 ${om}L134 94C134 104 138 108 139 118Q120 128 101 118C102 108 106 104 106 94Z`} />
    <path className={cor('peito')} d={`M119 ${om + 4}C108 ${om + 1} 103 ${om + 8} 107 ${om + 16} 112 ${om + 19} 118 ${om + 17} 119 ${om + 14}ZM121 ${om + 4}C132 ${om + 1} 137 ${om + 8} 133 ${om + 16} 128 ${om + 19} 122 ${om + 17} 121 ${om + 14}Z`} /><path className={cor('abdomen')} d="M113 92H127L125 113H115Z" /><path className="b-fio" d="M120 92V113M113.5 99H126.500M114.5 106H125.5" />
    {[-1, 1].map(s => <path key={s} className={`${cor('medio')} b-borda`} d={`M${120 + s * 13} 101C${120 + s * 22} 101 ${120 + s * 25} 112 ${120 + s * 20} 121L${120 + s * 10} 114Z`} />)}
    {[-1, 1].map(s => { const j: P = [120 + s * abre, y + 14 - t * 3], q: P = [120 + s * 10, y], pe: P = [120 + s * (13 + 21 * t), 161]
      return <g key={s}><path className="b-pele" d={osso(j, pe, 7.5, 4.5)} /><path className="b-pele" d={osso(pe, [pe[0] + s * 3, 166], 5, 5)} /><path className="b-pele" d={osso(q, j, 11, 9)} /><path className={cor('quadriceps')} d={osso([q[0] + (j[0] - q[0]) * .2, q[1]], [q[0] + (j[0] - q[0]) * .75, q[1] + (j[1] - q[1]) * .75], 6, 6)} /><path d={`M${j[0] + s * 11} ${j[1] - 11}v22`} className="b-estofado" />
        <path className="b-pele" d={osso([120 + s * 19, om + 5], [120 + s * 27, om + 30], 5.5, 4.5)} /><path className="b-pele" d={osso([120 + s * 27, om + 30], inclina ? [120 + s * 19, 112] : [120 + s * 26, 118], 4.5, 3.5)} /><circle cx={120 + s * 19} cy={om + 4} r="6.5" className={cor('ombro')} /></g> })}
    <path className="b-pele" d={`M115 ${om}V${cab + 6}H125V${om}Z`} /><circle cx="120" cy={cab - 14} r="5" className="b-cabelo" /><ellipse cx="120" cy={cab} rx="10" ry="12" className="b-pele" /><path d={`M110 ${cab + 1}C107 ${cab - 17} 133 ${cab - 17} 130 ${cab + 1}Q128 ${cab - 6} 121 ${cab - 7}Q113 ${cab - 6} 110 ${cab + 1}Z`} className="b-cabelo" /><circle cx="116" cy={cab + 1} r="1.200" className="b-olho" /><circle cx="124" cy={cab + 1} r="1.200" className="b-olho" /><path d={`M117.500 ${cab + 6}q2.500 1.600 5 0`} className="b-boca" /></>
}
function Deitada({ t, cor }: { t: number; cor: Cor }) {
  const q: P = [108, 146], a = (4 + 34 * t) * Math.PI / 180, de: P = [q[0] + 2, q[1] - 8], j: P = [de[0] + Math.cos(a) * 45, de[1] - Math.sin(a) * 45], pe: P = [de[0] + Math.cos(a) * 88, de[1] - Math.sin(a) * 88], no = (k: number): P => [de[0] + Math.cos(a) * k, de[1] - Math.sin(a) * k]
  return <><path d="M8 170H232" className="b-chao" /><path d="M14 167H226" className="b-colchao" />
    <g className="b-longe"><path className="b-pele" d={osso([110, 154], [154, 157], 10, 7)} /><path className="b-pele" d={osso([154, 157], [198, 159], 7, 4)} /><path className="b-pele" d={osso([198, 159], [204, 154], 4, 4)} /></g>
    <path className="b-pele" d="M58 126C64 121 80 134 94 134 104 132 112 134 114 142V158C108 164 98 162 90 160 76 159 64 166 58 161Z" /><path className={cor('abdomen')} d="M78 138H100V154H78Z" /><path className="b-fio" d="M78 146H100M85 138V154M93 138V154" /><path className={cor('peito')} d="M62 130C70 128 75 134 74 143H62ZM62 146H74C75 154 70 159 62 157Z" />
    <path className={`${cor('gluteo')} b-borda`} d="M102 133C112 128 124 132 124 142L108 146Z" />
    <path className="b-pele" d={osso(j, pe, 7, 4)} /><path className="b-pele" d={osso(pe, [pe[0] + 5, pe[1] + 6], 4, 4)} /><path className="b-pele" d={osso(de, j, 10.5, 7)} /><path className={cor('quadriceps')} d={osso(no(12), no(36), 5, 4)} />
    <path className={`${cor('medio')} b-borda`} d="M96 134C102 127 114 129 118 136L108 144C102 143 98 140 96 134Z" />
    <path className="b-pele" d={osso([62, 130], [76, 114], 5.5, 4.5)} /><path className="b-pele" d={osso([76, 114], [98, 128], 4.5, 3.5)} /><path className="b-pele" d={osso([60, 158], [36, 162], 5, 4)} /><circle cx="62" cy="130" r="6.5" className={cor('ombro')} /><path className="b-pele" d="M60 138H48V149H60Z" /><circle cx="27" cy="141" r="5" className="b-cabelo" /><ellipse cx="41" cy="144" rx="12" ry="10" className="b-pele" /><path d="M42 134C26 130 24 156 42 154Q35 150 35 144T42 134Z" className="b-cabelo" /><circle cx="42.500" cy="140" r="1.200" className="b-olho" /><circle cx="42.500" cy="148" r="1.200" className="b-olho" /><path d="M47.500 141.500q1.600 2.500 0 5" className="b-boca" /></>
}

/** em pé, de frente: abre a perna (cabo), os braços (halteres) ou dá o passo (elástico) */
function EmPe({ t, cor, modo }: { t: number; cor: Cor; modo: 'pe-perna' | 'pe-braco' | 'pe-passo' }) {
  const perna = modo === 'pe-perna', passo = modo === 'pe-passo', d = passo ? 5 : 0, g = (k: number) => k * Math.PI / 180, x0 = 120 - (passo ? 8 - 8 * t : perna ? 6 : 0), om = 40 + d, qy = 88 + d
  return <><path d="M8 170H232" className="b-chao" />{perna && <><path d="M52 170V40M52 74H72" className="b-metal" /></>}
    {[-1, 1].map(s => { const a = perna ? s > 0 ? g(4 + 30 * t) : g(1) : passo ? g(s > 0 ? 12 + 14 * t : 12) : g(4), q: P = [x0 + s * 9, qy], j: P = passo ? [q[0] + s * Math.sin(a) * 38, q[1] + 35] : [q[0] + s * Math.sin(a) * 39, q[1] + Math.cos(a) * 39], pe: P = passo ? [j[0] + s * 3, 160] : [j[0] + s * Math.sin(a) * 36, j[1] + Math.cos(a) * 36 - (perna && s > 0 ? 3 : 0)]
      return <g key={s}><path className="b-pele" d={osso(j, pe, 7.5, 4.5)} /><path className="b-pele" d={osso(pe, [pe[0] + s * 3, pe[1] + 5], 5, 5)} /><path className="b-pele" d={osso(q, j, 11.500, 8.500)} /><path className={cor('quadriceps')} d={osso([q[0] + (j[0] - q[0]) * .25, q[1] + (j[1] - q[1]) * .25], [q[0] + (j[0] - q[0]) * .8, q[1] + (j[1] - q[1]) * .8], 6, 5.500)} />{perna && s > 0 && <path d={`M52 160L${pe[0]} ${pe[1]}`} className="b-cabo" />}</g> })}
    {passo && <path d={`M${x0 - 9 - Math.sin(g(12)) * 30} ${qy + 27}L${x0 + 9 + Math.sin(g(12 + 14 * t)) * 30} ${qy + 27}`} fill="none" stroke="var(--acento)" strokeWidth="5" strokeLinecap="round" />}
    {[-1, 1].map(s => <path key={s} className={`${cor('gluteo')} b-borda`} d={`M${x0 + s * 9} ${qy - 8}C${x0 + s * 24} ${qy - 10} ${x0 + s * 25} ${qy + 9} ${x0 + s * 12} ${qy + 10}Z`} />)}
    <path className="b-pele" d={`M${x0 - 20} ${om}C${x0 - 12} ${om - 6} ${x0 + 12} ${om - 6} ${x0 + 20} ${om}L${x0 + 14} ${om + 30}C${x0 + 14} ${om + 38} ${x0 + 18} ${om + 42} ${x0 + 18} ${qy + 3}Q${x0} ${qy + 12} ${x0 - 18} ${qy + 3}C${x0 - 18} ${om + 42} ${x0 - 14} ${om + 38} ${x0 - 14} ${om + 30}Z`} />
    <path className={cor('peito')} d={`M${x0 - 1} ${om + 4}C${x0 - 12} ${om + 1} ${x0 - 17} ${om + 8} ${x0 - 13} ${om + 16} ${x0 - 8} ${om + 19} ${x0 - 2} ${om + 17} ${x0 - 1} ${om + 14}ZM${x0 + 1} ${om + 4}C${x0 + 12} ${om + 1} ${x0 + 17} ${om + 8} ${x0 + 13} ${om + 16} ${x0 + 8} ${om + 19} ${x0 + 2} ${om + 17} ${x0 + 1} ${om + 14}Z`} /><path className={cor('abdomen')} d={`M${x0 - 7} ${om + 24}h14l-2 ${qy - om - 25}h-10Z`} /><path className="b-fio" d={`M${x0} ${om + 24}V${qy - 2}M${x0 - 6.500} ${om + 31}h13M${x0 - 5.500} ${om + 38}h11`} />
    {[-1, 1].map(s => <path key={s} className={`${cor('medio')} b-borda`} d={`M${x0 + s * 12} ${qy - 14}C${x0 + s * 21} ${qy - 14} ${x0 + s * 23} ${qy - 4} ${x0 + s * 18} ${qy + 3}L${x0 + s * 9} ${qy - 3}Z`} />)}
    {[-1, 1].map(s => { const o: P = [x0 + s * 19, om + 5], apoia = perna && s < 0, b = modo === 'pe-braco' ? g(8 + 78 * t) : g(14), c: P = apoia ? [x0 - 34, om + 24] : [o[0] + s * Math.sin(b) * 26, o[1] + Math.cos(b) * 26], m: P = apoia ? [72, 74] : modo === 'pe-braco' ? [c[0] + s * Math.sin(b) * 25, c[1] + Math.cos(b) * 25] : [x0 + s * 17, qy - 10]
      return <g key={s}><path className="b-pele" d={osso(o, c, 5.500, 4.500)} /><path className="b-pele" d={osso(c, m, 4.500, 3.500)} /><circle cx={o[0]} cy={o[1] - 1} r="6.500" className={cor('ombro')} />{modo === 'pe-braco' && <g className="b-peso"><circle cx={m[0]} cy={m[1]} r="7" /><circle cx={m[0]} cy={m[1]} r="2.5" className="b-furo" /></g>}</g> })}
    <path className="b-pele" d={`M${x0 - 5} ${om}V${om - 14}H${x0 + 5}V${om}Z`} /><circle cx={x0} cy={om - 34} r="5" className="b-cabelo" /><ellipse cx={x0} cy={om - 20} rx="10" ry="12" className="b-pele" /><path d={`M${x0 - 10} ${om - 19}C${x0 - 13} ${om - 37} ${x0 + 13} ${om - 37} ${x0 + 10} ${om - 19}Q${x0 + 8} ${om - 26} ${x0 + 1} ${om - 27}Q${x0 - 7} ${om - 26} ${x0 - 10} ${om - 19}Z`} className="b-cabelo" /><circle cx={x0 - 4} cy={om - 19} r="1.200" className="b-olho" /><circle cx={x0 + 4} cy={om - 19} r="1.200" className="b-olho" /><path d={`M${x0 - 2.500} ${om - 14}q2.500 1.600 5 0`} className="b-boca" /></>
}

export function Desenho({ qual, t }: { qual: string; t: number }) {
  const m = MOVIMENTOS[qual], cor: Cor = x => m.forte.includes(x) ? 'b-forte' : m.junto?.includes(x) ? 'b-medio' : 'b-musculo'
  return m.vista === 'deitada' ? <Deitada t={t} cor={cor} /> : m.vista === 'pe-perna' || m.vista === 'pe-braco' || m.vista === 'pe-passo' ? <EmPe t={t} cor={cor} modo={m.vista} /> : m.vista ? <Sentada t={t} cor={cor} inclina={m.vista === 'sentada-frente'} /> : <DeLado m={m} t={t} cor={cor} />
}
const parado = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('pouco')
/** ida, pausa, volta mais lenta, pausa */
export const ritmo = (x: number) => { const s = (k: number) => k * k * (3 - 2 * k); return x < .34 ? s(x / .34) : x < .46 ? 1 : x < .9 ? 1 - s((x - .46) / .44) : 0 }

/** o número não se separa da unidade no fim da linha */
const junto = (s: string) => s.replace(/(\d) (s|cm|min)\b/g, '$1\u00a0$2')
/** O boneco repete o movimento enquanto está na tela. Um toque pausa. */
export function Boneco({ qual, nome }: { qual: string; nome: string }) {
  const m = MOVIMENTOS[qual], r = useRef<HTMLButtonElement>(null), [toca, setT] = useState(() => !parado()), [k, setK] = useState(() => parado() ? .4 : 0), rel = useRef(0)
  useEffect(() => {
    if (!toca) return
    let id = 0, antes = 0, visivel = false; const ciclo = (m.ciclo ?? 3.8) * 1000
    const anda = (agora: number) => { if (!visivel) return; if (antes && agora - antes > 30) { rel.current = (rel.current + (agora - antes) / ciclo) % 1; setK(rel.current); antes = agora } else if (!antes) antes = agora; id = requestAnimationFrame(anda) }
    const o = new IntersectionObserver(([x]) => { visivel = x.isIntersecting; cancelAnimationFrame(id); antes = 0; if (visivel) id = requestAnimationFrame(anda) }); o.observe(r.current!)
    return () => { o.disconnect(); cancelAnimationFrame(id) }
  }, [toca, m])
  const indo = k < .46
  return <figure className="boneco"><button ref={r} type="button" aria-label={`${toca ? 'Pausar' : 'Mostrar'} o movimento: ${nome}`} aria-pressed={toca} onClick={() => { rel.current = k; setT(x => !x) }}>
    <svg viewBox="0 0 240 180" aria-hidden="true"><Desenho qual={qual} t={ritmo(k)} /></svg>{!toca && <span>toque para ver o movimento</span>}</button>
    <figcaption><p className={toca && !indo ? 'apagado' : undefined}><b>1</b>{junto(m.ida)}</p><p className={toca && indo ? 'apagado' : undefined}><b>2</b>{junto(m.volta)}</p><ul>{m.forte.map(x => <li key={x} className="l-forte">{NOME_MUSCULO[x]}</li>)}{m.junto?.map(x => <li key={x} className="l-medio">{NOME_MUSCULO[x]}</li>)}</ul></figcaption></figure>
}
