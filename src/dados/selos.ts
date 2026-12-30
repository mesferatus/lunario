import type { Tema } from './temas'
import type { Gesto } from '../pecas/LumaViva'

/**
 * O selo de cada tema: um símbolo só dele, a roda que gira em volta, o que ele quer dizer e o truque preferido da Luma.
 * Desenhado como gravura de almanaque, numa cor só: `s` é traço, `m` traço com o miolo leve, `c` cheio.
 * O símbolo mora num quadrado de -12 a 12 e a roda entre os raios 40 e 100.
 */
const s = (d: string, w = 1.3) => `<path d="${d}" stroke-width="${w}"/>`
const m = (d: string, w = 1.3) => `<path d="${d}" fill="#000" fill-opacity=".26" stroke-width="${w}"/>`
const c = (d: string) => `<path d="${d}" fill="#000" stroke="none"/>`
const o = (x: number, y: number, r: number, como: 's' | 'm' | 'c' = 'c') => ({ s, m, c })[como](`M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`)
const volta = (n: number, f: (i: number) => string, desvio = 0) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${+(i * 360 / n + desvio).toFixed(2)})">${f(i)}</g>`).join('')
const astro = (x: number, y: number, r: number) => { const k = +(r * .26).toFixed(2); return c(`M${x} ${y - r}L${x + k} ${y - k}L${x + r} ${y}L${x + k} ${y + k}L${x} ${y + r}L${x - k} ${y + k}L${x - r} ${y}L${x - k} ${y - k}Z`) }
const LUA = 'M3-11A11 11 0 1 0 11 4 9 9 0 0 1 3-11Z'

const SIMBOLO: Record<string, string> = {
  xicara: m('M-9-1H6V4Q6 10-1.500 10T-9 4Z') + s('M6 0Q11 0 10 4T5 7M-11 12H8') + s('M-5-4Q-7-7-5-10', 1) + m('M2-12A4 4 0 1 0 5-6 3.300 3.300 0 0 1 2-12Z', 1),
  pinheiro: m('M0-11L5-4H3L8 3H4L10 9H-10L-4 3H-8L-3-4H-5Z') + s('M0 9V12M-3 1L0 3L3 1M-4 6L0 8L4 6') + astro(9, -9, 2.6),
  ramo: s('M-7 11Q-1 2 6-11') + [[-3, 5, -78], [-1, 1, -70], [2, -4, -62], [-3, 5, 24], [0, 0, 30], [3, -5, 36]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">${m('M0 0Q-3-4 0-8Q3-4 0 0Z', 1)}</g>`).join(''),
  cogumelo: m('M-11 0Q-10-11 0-11T11 0Q0-3-11 0Z') + s('M-3-1.500Q-1 5-4 11H4Q1 5 3-1.500M-6 11H7') + o(-4, -6, 1.6) + o(3, -7, 1.9) + o(7, -3, 1) + s('M-2 3Q0 5 2 3', 1),
  raposa: m('M-10-11L-4-6Q0-7 4-6L10-11Q11-1 6 4L0 11L-6 4Q-11-1-10-11Z') + s('M-9 0Q-4 1-2 6L0 11L2 6Q4 1 9 0', 1) + c('M-5-2L-2 0L-5 .5ZM5-2L2 0L5 .5Z') + o(0, 10, 1.300),
  espiral: s('M-4 12Q1 6 1-1A5.500 5.500 0 1 0-6-4 3 3 0 1 0-1-6', 1.700) + [[-3, 10], [-.5, 6], [1, 2]].map(([x, y]) => s(`M${x} ${y}Q${x + 5} ${y} ${x + 7} ${y - 4}M${x} ${y}Q${x - 4} ${y - 1} ${x - 6} ${y - 4}`, 1)).join('') + [[3, -7], [-3, -11], [-9, -8], [-10, -2]].map(([x, y]) => o(x, y, 1)).join(''),
  borboleta: m('M0-2C-3-12-13-11-11-4-10 1-4 1 0 0ZM0-2C3-12 13-11 11-4 10 1 4 1 0 0ZM0 1C-8 1-9 9-5 10-1 10 0 5 0 2 0 5 1 10 5 10 9 9 8 1 0 1Z') + s('M0-4V7M0-4Q-1-9-4-11M0-4Q1-9 4-11') + o(-7, -5, 1.400) + o(7, -5, 1.400) + o(-4, 6, 1) + o(4, 6, 1),
  abelha: m('M-1-3C-9-13-14-6-9-2-6 0-3-1-1-3ZM1-3C9-13 14-6 9-2 6 0 3-1 1-3Z', 1) + m('M0-4Q6-2 5 4 4 10 0 12-4 10-5 4-6-2 0-4Z') + s('M-5 2H5M-5 6H5', 2) + o(0, -6, 2.400) + s('M-1-8L-3-11M1-8L3-11', 1),
  veus: m('M-11 5Q-10-9-5-7 0-4 3-8 8-12 11-6V3Q7-3 3 1-2 6-6 2-9 1-11 5Z') + s('M-7-5V0M-3-5V2M1-6V2M5-8V-1M9-8V-1', 1) + s('M-12 11L-7 7L-3 10L3 6L7 9L12 7'),
  coroaescura: c('M0-7A7 7 0 1 0 .1-7Z') + s('M0-9.500A9.500 9.500 0 1 0 .1-9.500', 1) + volta(8, i => s(i % 2 ? 'M0-10.500V-12' : 'M0-10.500V-13', 1.500)) + astro(7, -7, 3.400),
  luanevoa: m('M2-12A8 8 0 1 0 8 0 6.500 6.500 0 0 1 2-12Z') + s('M-12 5H5M8 5H12M-9 8.500H9M-5 12H2M5 12H8'),
  luagota: m('M1-12A8.500 8.500 0 1 0 9-1 7 7 0 0 1 1-12Z') + c('M4 3Q7.500 8 6.500 10 4 13 1.500 10 .5 8 4 3Z') + o(-5, 9, 1) + o(9, 5, .8),
  galaxia: o(0, 0, 2.400) + s('M0-2.400C8-6 12 2 6 7S-8 11-11 3M0 2.400C-8 6-12-2-6-7S8-11 11-3', 1.600) + [[-3, -9], [3, 9], [9, 4], [-9, -4], [6, -9], [-6, 10]].map(([x, y]) => o(x, y, .8)).join(''),
  cometa: astro(5, 5, 6.500) + s('M1 1L-11-11M6-1L-2-12M-1 6L-12-2', 1.500) + o(5, 5, 9, 's').replace('stroke-width="1.300"', 'stroke-width=".8" stroke-dasharray="1 3"') + o(8, -9, .9),
  saturno: o(0, 0, 6.500, 'm') + s('M-6 3C-13 7-13 10-8 8S13-4 11-8C10-10 6-7 4-5', 1.500) + s('M-5-2Q0 0 4-5M-3 4Q2 4 6-1', .8) + o(-9, -8, .9) + o(9, 8, 1.100),
  relogio: o(0, 0, 10.500, 'm') + o(0, 0, 8, 's') + s('M0 0V-7M0 0L-3-4', 1.700) + volta(12, i => s(i % 3 ? 'M0-8V-9' : 'M0-7V-10', 1)) + o(0, 0, 1.200),
  solrosto: o(0, 0, 6, 'm') + volta(8, i => i % 2 ? s('M0-8Q2-10 0-12.500') : c('M-2-7.500H2L0-12.500Z')) + s('M-3-1Q-2-2-1-1M1-1Q2-2 3-1M-2 2Q0 4 2 2', 1),
  luacheia: o(0, 0, 8, 'm') + o(0, 0, 11, 's').replace('/>', ' stroke-dasharray="1 2.600"/>') + o(-3, -3, 1.800, 's') + o(3, 1, 2.400, 's') + o(-2, 4, 1.200, 's') + o(3, -5, .8),
  ursa: s('M-11-7L-6-9L-1-6L3-2L10-3L11 4L4 5L3-2', 1) + [[-11, -7], [-6, -9], [-1, -6], [3, -2], [10, -3], [11, 4], [4, 5]].map(([x, y], i) => astro(x, y, i === 3 ? 3.200 : 2.400)).join('') + s('M-10 9H-2M-6 5V13', .8) + o(-6, 9, 2, 's'),
  carta: m('M-7-12H7V12H-7Z') + s('M-5-10H5V10H-5Z', .8) + s('M-4 0Q0-5 4 0Q0 5-4 0Z', 1) + o(0, 0, 1.400) + astro(0, -7, 2.300) + astro(0, 7, 2.300),
  grimorio: m('M-9-11H7Q9-11 9-9V11H-7Q-9 11-9 9Z') + s('M-9 9Q-9 7-7 7H9M-5-11V7') + s('M2-7A4 4 0 1 0 6 0 3.300 3.300 0 0 1 2-7Z', 1) + c('M8-4H11V0H8Z'),
  ametista: m('M0-12L4-6V10H-4V-6Z') + m('M-6-3L-3.500 1V10H-9V1ZM6-1L9 3V10H4V3Z', 1) + s('M-4-6H4M0-6V10M-11 11H11', 1),
  rolo: m('M-7-10H8V7Q8 11 4 11H-9Q-6 11-6 7V-7Q-6-10-9-10-11-10-11-7H-6') + s('M-3-6H5M-3-3H5M-3 0H2', 1) + o(1, 5, 1.800, 's') + s('M8 7H-3', 1),
  caldeirao: m('M-10-2H10Q11 9 0 10-11 9-10-2Z') + s('M-12-2H12M-6 9L-8 12M6 9L8 12M-10 1Q-13 1-12 5M10 1Q13 1 12 5') + o(-4, -5, 1.600, 's') + o(1, -8, 2.200, 's') + o(5, -5, 1.200, 's') + o(-2, -11, .9) + astro(0, 4, 2.600),
  bola: o(0, -3, 8.500, 'm') + s('M-6 5L-8 11H8L6 5M-10 11H10') + s('M-5-5Q-3-9 1-9', 1) + astro(1, -2, 3.600) + o(-3, 1, .8),
  pedra: m('M-7 11Q-10 2-7-7-4-12 1-11 8-10 8-2 9 6 6 11Z') + s('M-1-7V7M-1-7L4-3L-1 0M-1 0L4 6', 1.600) + s('M-11 11H11'),
  gata: m('M-9-11L-4-6H4L9-11Q11 0 7 5 0 11-7 5-11 0-9-11Z') + c('M-6-2Q-3-4-2 0Q-5 1-6-2ZM6-2Q3-4 2 0Q5 1 6-2Z') + s('M-1 3H1L0 4.500ZM-12 1L-8 2M-12 5L-7 4M12 1L8 2M12 5L7 4', 1) + s('M-3 11Q0 13 3 11', 1),
  castical: m('M-3-4H3V6H-3Z') + c('M0-13Q4-8 0-5Q-4-8 0-13Z') + s('M-3-1Q-1 0-1 2M-8 6H8Q7 10 0 10T-8 6ZM8 7Q12 7 11 10T7 10', 1.200),
  pedrafilosofal: o(0, 0, 11, 's') + m('M0-11L9.500 5.500H-9.500Z') + s('M-4.700-2.600H4.700V5.500H-4.700Z', 1) + o(0, 1.500, 3.300, 's') + o(0, 1.500, 1),
  olhomao: m('M-6 12V0L-8-5Q-8-7-6-6L-4-3V-10Q-3-12-2-10V-4L-1-12Q0-13 1-12L2-4V-10Q3-12 4-10V-2L7-5Q9-5 8-3L5 4V12Z', 1.200) + s('M-4 4Q0 0 4 4Q0 8-4 4Z', 1) + o(0, 4, 1.400),
  rosacea: o(0, 0, 11, 's') + volta(6, () => m('M0-3Q-4-6 0-10Q4-6 0-3Z', 1)) + o(0, 0, 2.600, 's') + volta(6, () => o(0, -8, .8), 30),
  morcego: m('M0-3L-2-7L-3-4Q-9-9-13-3Q-9-3-8 1Q-5-1-3 2L0 7L3 2Q5-1 8 1Q9-3 13-3Q9-9 3-4L2-7Z') + s('M-3-3Q-6-3-8 1M3-3Q6-3 8 1', 1) + o(-1, -2.500, .6) + o(1, -2.500, .6) + o(8, 9, 1) + o(-9, 8, .8),
  teia: volta(8, () => s('M0 0V-12', .9)) + [4, 7.500, 11].map(r => s(Array.from({ length: 9 }, (_, i) => { const a = i * Math.PI / 4, b = a - Math.PI / 8, p = (x: number, k: number) => `${(Math.sin(x) * k).toFixed(1)} ${(-Math.cos(x) * k).toFixed(1)}`; return i ? `Q${p(b, r * .76)} ${p(a, r)}` : `M${p(a, r)}` }).join(''), .9)).join('') + o(3.500, 5, 1.800) + s('M3.500 3V-4', .7),
  calice: m('M-7-11H7Q8 1 0 2-8 1-7-11Z') + s('M0 2V9M-5 11Q0 7 5 11Z') + s('M-7-6Q-3-8 0-6T7-6', 1) + c('M-3 4L-1.500 4L-2.200 7ZM3 4L1.500 4L2.200 7Z'),
  abobora: m('M0-6Q-11-9-11 2-11 11 0 9 11 11 11 2 11-9 0-6Z') + s('M0-6Q-5 1 0 9M0-6Q5 1 0 9M0-6Q0-10 4-11', 1) + c('M-7 0L-4-3L-3 0ZM7 0L4-3L3 0ZM-6 4Q0 8 6 4L3 5L2 4L0 5.500L-2 4L-3 5Z'),
  onda: m('M-12 8Q-10-8 2-9 11-8 9-1 7 2 4 0 6-4 1-4-3-2 0 8Z') + s('M-12 11Q-8 8-4 11T4 11T12 11M4 8Q8 6 11 8') + o(8, -9, 1) + o(11, -5, .8),
  orvalho: s('M-11 9Q-4-2 11-5', 1.200) + m('M-11 9Q-8-7 11-5Q6 11-11 9Z') + m('M2-12Q6-6 5-4 2-1-1-4-2-6 2-12Z', 1.200) + s('M-5 5L-3 0M1 1L4 5', 1),
  cauda: m('M0-2Q-4-2-12-10-5-13 0-7 5-13 12-10 4-2 0-2Q8 5 3 12H-4Q-8 4 0-2Z') + s('M-3 4Q-1 6 1 4T4 5M-4 8Q-2 10 0 8T4 9M-7-9Q-3-7 0-3Q3-7 7-9', 1),
  lanterna: m('M-9 3Q-6-5 2-4L10-8V7L3 6Q-5 11-9 3Z') + s('M-1-4Q-2-12-8-10') + o(-9, -8, 2.200) + s('M-12-11L-13-12M-9-12V-13M-13-7H-14', 1) + o(-3, 0, 1.300) + s('M-9 3L-6 2L-5 4L-3 3L-2 5', 1),
  nuvemchuva: m('M-7 2A5 5 0 0 1-7-7 7 7 0 0 1 5-9 5.500 5.500 0 0 1 7 2Z') + s('M-6 5L-8 10M-1 5L-3 12M4 5L2 10M8 5L7 8') + s('M-4-4Q-1-7 2-4', 1),
  lotus: m('M0-10Q5-3 0 5Q-5-3 0-10ZM-8-7Q-1-3 0 5Q-8 3-8-7ZM8-7Q1-3 0 5Q8 3 8-7ZM-12-1Q-5-1 0 5Q-9 7-12-1ZM12-1Q5-1 0 5Q9 7 12-1Z', 1.200) + s('M-10 9H-3M0 9H10M-5 12H5'),
  floco: volta(6, () => s('M0 0V-12M0-8L-3-11M0-8L3-11M0-4L-2.500-6.500M0-4L2.500-6.500', 1.300)) + o(0, 0, 1.600),
  hibisco: volta(5, () => m('M0-1Q-7-5-4-11-1-13 0-10 1-13 4-11 7-5 0-1Z', 1.100)) + s('M0 0L6 7', 1.800) + [[6, 5], [8, 7], [6, 9], [4, 8]].map(([x, y]) => o(x, y, 1)).join(''),
  alvorada: m('M-7 4A7 7 0 0 1 7 4Z') + s('M-12 4H12M-9 8H9M-5 12H5') + [-72, -36, 0, 36, 72].map(a => `<g transform="translate(0 4) rotate(${a})">${s('M0-9.500V-14', 1.600)}</g>`).join(''),
  lavanda: s('M0 12V-9M0 10Q-6 9-7 4M0 10Q6 9 7 4') + [[0, -11], [-3, -8], [3, -8], [-3, -4], [3, -4], [-3, 0], [3, 0]].map(([x, y]) => `<g transform="translate(${x} ${y}) rotate(${x * 9})">${m('M0 2Q-2.500 0 0-3Q2.500 0 0 2Z', 1)}</g>`).join(''),
  trombeta: volta(5, () => m('M0-1.500L-5.500-7Q-3-8 0-12Q3-8 5.500-7Z', 1.100) + s('M0-3V-8', .8)) + o(0, 0, 2.200) + s('M-12 9Q-9 13-5 12M12 9Q9 13 5 12', 1) + astro(-10, -10, 2.200) + astro(10, -10, 2.200),
  espinho: o(0, -5, 6.500, 'm') + s('M-3-5Q-3-9 1-9T4-4Q2 0-1-2T1-6', 1.100) + s('M0 1.500V12M0 5L3 3M0 8L-3 6') + m('M0 10Q6 11 8 5Q2 4 0 10Z', 1),
  cerejeira: volta(5, () => m('M0-1Q-6-5-3.500-11L0-9L3.500-11Q6-5 0-1Z', 1.100) + s('M0-2V-6', .8) + o(0, -6.500, .8)) + o(0, 0, 1.400),
  peonia: volta(8, () => m('M-3-6Q-6-12 0-12T3-6Z', 1)) + volta(6, () => m('M0-2Q-5-4-3-7Q0-9 3-7Q5-4 0-2Z', 1), 30) + o(0, 0, 2.200),
  girassol: volta(12, () => m('M0-5Q-3-9 0-13Q3-9 0-5Z', 1)) + o(0, 0, 5, 'm') + s('M-3-3L3 3M3-3L-3 3M0-4.500V4.500M-4.500 0H4.500', .8),
  chifre: m('M-4 11L3-13L6 9Q1 7-4 11Z') + s('M-2 5L6 2M-1 0L5-2M1-5L4-7', 1) + s('M-10 12Q-3 7 0 10T10 10') + astro(-7, -5, 3.400) + astro(10, -7, 2.200),
  coelha: m('M-4-2Q-9-12-5-12.500-1-12-1-3H1Q1-12 5-12.500 9-12 4-2 9 1 7 7 4 11 0 11T-7 7Q-9 1-4-2Z') + o(-3, 3, 1) + o(3, 3, 1) + s('M-1 6L0 7L1 6M0 7V8.500', 1),
  pena: m('M9-12Q12-1 0 7L-5 8Q-7 0-1-6 4-11 9-12Z') + s('M-10 13L7-9M-3 4L-4-1M0 0L0-5M1 2L6 1M4-4L10-5', 1),
  varinha: s('M-10 11L2-1', 2.200) + astro(5, -5, 7) + astro(-6, -6, 2.800) + astro(9, 6, 2.400) + o(-1, -11, .9),
  bussola: o(0, 0, 11, 's') + o(0, 0, 8.500, 's') + astro(0, 0, 8) + s('M-3.500-3.500L-6-6M3.500-3.500L6-6M-3.500 3.500L-6 6M3.500 3.500L6 6', 1),
  olhodragao: m('M-12 0Q-5-9 5-7L12-9Q10 6-1 8Q-8 7-12 0Z') + c('M0-6Q3 0 0 6Q-3 0 0-6Z') + s('M-7-8L-6-12L-2-9L1-13L4-9M-6 9Q0 13 6 9', 1.100),
  foguete: m('M0-13Q7-6 5 4H-5Q-7-6 0-13Z') + m('M-5-1L-10 7L-4 4ZM5-1L10 7L4 4Z', 1) + o(0, -4, 2.200, 's') + s('M-2 7V10M0 7V13M2 7V10'),
  lunario: m(LUA) + astro(4, -4, 4),
}

/** a roda em volta do símbolo */
export type Roda = 'fases' | 'folhas' | 'mares' | 'brasas' | 'espinhos' | 'vitral' | 'runas' | 'raios' | 'petalas' | 'gelo' | 'orbitas' | 'renda'
const fase = (i: number) => ['M0-91A7 7 0 1 0 .1-91Z', 'M0-91A7 7 0 0 1 0-77 3 7 0 0 1 0-91Z', 'M0-91A7 7 0 0 1 0-77Z', 'M0-91A7 7 0 0 1 0-77 4 7 0 0 0 0-91Z'][i]
const RODA: Record<Roda, string> = {
  fases: o(0, 0, 99, 's') + o(0, 0, 70, 's') + volta(8, i => i === 4 ? s(fase(0), 1.200) : `<g${i > 4 ? ' transform="scale(-1 1)"' : ''}>${c(fase(i < 4 ? i : 8 - i))}</g>`) + volta(8, () => astro(0, -84, 5), 22.5) + volta(24, () => s('M0-66V-62', 1)) + volta(8, () => s('M0-58Q9-50 0-42Q-9-50 0-58Z', 1)),
  folhas: o(0, 0, 74, 's') + volta(16, i => `<g transform="translate(0 -74) rotate(${i % 2 ? 48 : 132})">${m('M0 0Q-8-8 0-21Q8-8 0 0Z', 1.100) + s('M0-2V-15', .8)}</g>`) + volta(8, () => s('M0-46Q8-52 0-62Q-8-52 0-46M0-62V-70', 1) + o(0, -96, 1.800)),
  mares: o(0, 0, 100, 's') + [92, 76, 60].map((r, k) => volta(12, () => { const l = r * .262; return s(`M${-l} ${-r + 3}Q${-l * .5} ${-r - 7} 0 ${-r}T${l} ${-r + 3}`, 1.600 - k * .2) }, k * 15)).join('') + volta(12, () => o(0, -46, 1.500)),
  brasas: o(0, 0, 60, 's') + volta(12, i => i % 2 ? c('M0-64Q5-70 0-82Q-5-70 0-64Z') : m('M-7-62Q-10-78 1-99Q0-86 6-80Q9-70 6-62Z', 1.200)) + volta(24, () => o(0, -54, 1)) + volta(6, () => astro(0, -46, 4)),
  espinhos: s('M0-84' + Array.from({ length: 24 }, (_, i) => { const a = (i + 1) * Math.PI / 12, b = a - Math.PI / 24, r = i % 2 ? 92 : 76; return `Q${(Math.sin(b) * r).toFixed(1)} ${(-Math.cos(b) * r).toFixed(1)} ${(Math.sin(a) * 84).toFixed(1)} ${(-Math.cos(a) * 84).toFixed(1)}` }).join(''), 2) + volta(12, i => c(i % 2 ? 'M-3-88L0-100L3-88Z' : 'M-3-80L0-68L3-80Z')) + o(0, 0, 60, 's') + volta(6, () => o(0, -60, 5, 'm') + s('M-2-60Q0-63 2-60T0-57', 1)) + volta(12, () => o(0, -50, 1)),
  vitral: o(0, 0, 99, 's') + o(0, 0, 44, 's') + volta(12, () => s('M-11.500-43V-72Q-11-88 0-94Q11-88 11.500-72V-43', 1.200) + m('M0-84L5-76L0-68L-5-76Z', 1) + s('M0-68V-46', .9)),
  runas: o(0, 0, 99, 's') + o(0, 0, 74, 's') + volta(12, i => s(['M-3-80V-94M-3-94L4-89L-3-85', 'M0-80V-94M0-90L5-94M0-90L-5-94', 'M-4-80V-94M4-80V-94M-4-90L4-84', 'M0-80V-94M0-94L5-89M0-94L-5-89', 'M-4-94L4-87L-4-80', 'M-4-80L4-94M-4-94L4-80'][i % 6], 1.800)) + volta(12, () => o(0, -87, 1.200), 15) + volta(4, () => s('M-52-52L52-52', 1)) + volta(4, () => s('M-52-52L52-52', 1), 45),
  raios: o(0, 0, 58, 's') + o(0, 0, 53, 's') + volta(16, i => i % 2 ? s('M0-62Q5-70 0-78T0-94', 1.700) : m('M-7-61H7L0-100Z', 1.100)) + volta(16, () => o(0, -47, 1.300)),
  petalas: o(0, 0, 48, 's') + volta(10, () => m('M0-50Q-19-72 0-98Q19-72 0-50Z', 1.200) + s('M0-58V-84', .9)) + volta(10, () => s('M0-66Q7-76 0-86', 1) + o(0, -94, 2), 18) + volta(20, () => o(0, -43, .9)),
  gelo: volta(6, () => s('M0-44V-99M0-88L-10-98M0-88L10-98M0-74L-13-87M0-74L13-87M0-60L-8-68M0-60L8-68', 1.700)) + volta(6, () => m('M0-94L6-80L0-66L-6-80Z', 1.100), 30) + o(0, 0, 56, 's').replace('/>', ' stroke-dasharray="1 5"/>'),
  orbitas: [0, 60, 120].map(a => `<ellipse rx="99" ry="54" stroke-width="1.200" transform="rotate(${a})"/>`).join('') + o(0, 0, 80, 's').replace('/>', ' stroke-dasharray="1 6"/>') + volta(6, i => i % 2 ? o(0, -80, 5, 'm') : astro(0, -80, 7), 30) + volta(6, () => o(0, -99, 2.200)),
  renda: o(0, 0, 66, 's') + o(0, 0, 47, 's') + volta(16, () => s('M-13-65Q-15-88 0-90Q15-88 13-65', 1.300) + o(0, -76, 3.600, 's') + o(0, -96, 1.900)) + volta(16, () => s('M-9.300-47Q0-61 9.300-47', 1)),
}

interface Selo { simbolo: string; roda: Roda; truque: Gesto; sentido: string }
const L = (simbolo: string, roda: Roda, truque: Gesto, sentido: string): Selo => ({ simbolo, roda, truque, sentido })
export const SELOS: Record<string, Selo> = {
  cafe: L('xicara', 'fases', 'caldeirao', 'Pausa quente antes de recomeçar.'), bosque: L('pinheiro', 'folhas', 'brota', 'Raiz funda, copa perto da lua.'), herbario: L('ramo', 'folhas', 'brota', 'O que foi guardado com cuidado dura.'), cogumelos: L('cogumelo', 'folhas', 'bolha', 'A roda que nasce da noite para o dia.'),
  raposa: L('raposa', 'folhas', 'gemeas', 'Esperteza mansa para achar caminho.'), samambaia: L('espiral', 'folhas', 'brota', 'O broto se abre no tempo dele.'), fada: L('borboleta', 'petalas', 'orbita', 'Leveza também é um jeito de ir longe.'), colmeia: L('abelha', 'renda', 'orbita', 'Um pouco por dia enche o favo.'),
  aurora: L('veus', 'gelo', 'arco', 'Até a noite mais fria tem cor.'), eclipse: L('coroaescura', 'fases', 'eclipse', 'A sombra passa e o anel fica.'), nevoa: L('luanevoa', 'fases', 'some', 'Não precisa ver tudo para dar o próximo passo.'), sangue: L('luagota', 'brasas', 'circulo', 'Força que vem de dentro.'),
  lactea: L('galaxia', 'orbitas', 'orbita', 'Tudo gira, e você faz parte.'), cometa: L('cometa', 'orbitas', 'voo', 'O que parte também volta.'), saturno: L('saturno', 'orbitas', 'malabares', 'Tempo e limite também protegem.'), meianoite: L('relogio', 'fases', 'some', 'A hora em que um dia vira outro.'),
  solsticio: L('solrosto', 'raios', 'circulo', 'A luz no ponto mais alto.'), luacheia: L('luacheia', 'fases', 'flutua', 'O que estava crescendo aparece.'), constelario: L('ursa', 'orbitas', 'arco', 'Pontos soltos viram desenho.'),
  taro: L('carta', 'raios', 'cartas', 'A pergunta certa já é metade da resposta.'), grimorio: L('grimorio', 'runas', 'circulo', 'Escrever também é encantar.'), ametista: L('ametista', 'vitral', 'orbita', 'Calma que limpa o pensamento.'), papiro: L('rolo', 'runas', 'cartas', 'Memória que atravessa o tempo.'),
  caldeirao: L('caldeirao', 'brasas', 'caldeirao', 'Mistura, espera e transforma.'), cristalina: L('bola', 'fases', 'circulo', 'Olhe com calma até a névoa abrir.'), runas: L('pedra', 'runas', 'circulo', 'Um sinal gravado para lembrar.'), gatopreto: L('gata', 'fases', 'gemeas', 'Sorte é saber cair de pé.'),
  velas: L('castical', 'brasas', 'circulo', 'Uma chama pequena basta no escuro.'), alquimia: L('pedrafilosofal', 'runas', 'caldeirao', 'Do chumbo ao ouro, um passo por vez.'), oraculo: L('olhomao', 'raios', 'cartas', 'Intuição também se treina.'),
  catedral: L('rosacea', 'vitral', 'arco', 'A luz entra pelo que é colorido.'), morcegos: L('morcego', 'fases', 'vassoura', 'Quem ouve bem se guia no escuro.'), teia: L('teia', 'espinhos', 'orbita', 'Paciência de tecer fio por fio.'), vampiro: L('calice', 'espinhos', 'some', 'Elegância de quem escolhe a própria hora.'), aboboras: L('abobora', 'brasas', 'vassoura', 'Rir do medo faz ele encolher.'),
  mare: L('onda', 'mares', 'bolha', 'Vai e volta, e avança.'), orvalho: L('orvalho', 'mares', 'chuvinha', 'O pequeno que refresca a manhã.'), sereia: L('cauda', 'mares', 'bolha', 'Fundo e superfície são a mesma água.'), abissal: L('lanterna', 'mares', 'orbita', 'Leve a sua própria luz.'), chuva: L('nuvemchuva', 'mares', 'chuvinha', 'Descansar também faz crescer.'), lagoa: L('lotus', 'petalas', 'bolha', 'A flor limpa que sai do lodo.'), gelo: L('floco', 'gelo', 'chuvinha', 'Nenhum é igual ao outro.'),
  hibisco: L('hibisco', 'petalas', 'brota', 'Coragem de abrir inteira.'), alvorada: L('alvorada', 'raios', 'fogos', 'Todo dia oferece um começo.'), lavanda: L('lavanda', 'petalas', 'brota', 'Respirar fundo é um ritual.'), damadanoite: L('trombeta', 'petalas', 'brota', 'Há flores que só abrem no escuro.'), rosanegra: L('espinho', 'espinhos', 'circulo', 'Delicada, com espinhos quando precisa.'), cerejeira: L('cerejeira', 'petalas', 'chuvinha', 'Bonito porque passa.'), peonia: L('peonia', 'renda', 'brota', 'Fartura que cabe num vaso.'), girassol: L('girassol', 'raios', 'malabares', 'Vire o rosto para a luz.'),
  unicornio: L('chifre', 'petalas', 'arco', 'Acreditar também é um talento.'), coelha: L('coelha', 'fases', 'gemeas', 'Quem mora na lua não tem pressa.'), anjo: L('pena', 'raios', 'flutua', 'Alguém torce por você.'), maga: L('varinha', 'orbitas', 'fogos', 'Intenção, palavra e gesto.'), pirata: L('bussola', 'mares', 'malabares', 'O mapa começa onde você está.'), dragao: L('olhodragao', 'brasas', 'fogos', 'Guarde bem o seu tesouro.'), astronauta: L('foguete', 'orbitas', 'voo', 'Longe é só um lugar que ainda não foi visitado.'),
  meu: L('lunario', 'fases', 'circulo', 'O céu desenhado por você.'),
}
/** os de alto contraste ficam limpos de propósito */
export const seloDe = (id: string): Selo | undefined => SELOS[id]

const abre = (vb: string, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round"${extra}>`
const pinta = (x: string) => x.replaceAll('#000', 'currentColor')
export const simboloPuro = (id: string) => SIMBOLO[(seloDe(id) ?? SELOS.meu).simbolo]
/** o símbolo pintado com a cor do texto em volta */
export const desenhoDoSimbolo = (id: string) => pinta(`${abre('-14 -14 28 28', ' width="100%" height="100%"')}${simboloPuro(id)}</svg>`)
export const desenhoDaRoda = (id: string) => { const x = seloDe(id); return x ? pinta(`${abre('-104 -104 208 208', ' width="100%" height="100%"')}${RODA[x.roda]}</svg>`) : '' }
const uri = (x: string) => `url("data:image/svg+xml,${encodeURIComponent(x)}")`
/** a linha embaixo dos títulos, com o símbolo no meio (usada como máscara) */
export const fileteDe = (t: Pick<Tema, 'id'>) => seloDe(t.id) ? uri(`${abre('0 0 104 20', ' width="104" height="20"')}<path d="M1 10H30M74 10H103" stroke-width="1.500"/><path d="M33 10l3-2.500 3 2.500-3 2.500ZM65 10l3-2.500 3 2.500-3 2.500Z" fill="#000" stroke="none"/><g transform="translate(52 10) scale(.7)">${simboloPuro(t.id)}</g></svg>`) : 'none'
export const mascaraDoSimbolo = (id: string) => uri(`${abre('-14 -14 28 28')}${simboloPuro(id)}</svg>`)
