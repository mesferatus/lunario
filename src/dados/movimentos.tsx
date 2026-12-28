import type { ReactNode } from 'react'
import type { Corpo, P, Pose } from '../lib/boneco'

export type Musculo = 'gluteo' | 'medio' | 'posterior' | 'quadriceps' | 'panturrilha' | 'pe' | 'lombar' | 'costas' | 'peito' | 'ombro' | 'biceps' | 'triceps' | 'abdomen'
export const NOME_MUSCULO: Record<Musculo, string> = { gluteo: 'glúteo máximo', medio: 'glúteo médio', posterior: 'posterior da coxa', quadriceps: 'quadríceps', panturrilha: 'panturrilha', pe: 'sola do pé', lombar: 'lombar', costas: 'costas', peito: 'peito', ombro: 'ombros', biceps: 'bíceps', triceps: 'tríceps', abdomen: 'abdômen' }
export interface Movimento { forte: Musculo[]; junto?: Musculo[]; /** o que fazer na ida e na volta */ ida: string; volta: string
  poses?: [Pose, Pose]; fundo?: (c: Corpo, t: number) => ReactNode; frente?: (c: Corpo, t: number) => ReactNode
  /** vista de frente: sentada abrindo os joelhos ou deitada de lado */ vista?: 'sentada' | 'sentada-frente' | 'deitada'; /** segundos de um ciclo */ ciclo?: number }

const CHAO = 170
const Chao = () => <path d={`M8 ${CHAO}H232`} className="b-chao" />
const Halter = ({ p }: { p: P }) => <g className="b-peso"><circle cx={p[0]} cy={p[1]} r="7" /><circle cx={p[0]} cy={p[1]} r="2.5" className="b-furo" /></g>
const Anilha = ({ p, r = 19 }: { p: P; r?: number }) => <g className="b-peso"><circle cx={p[0]} cy={p[1]} r={r} opacity=".88" /><circle cx={p[0]} cy={p[1]} r={r * .62} className="b-aro" /><circle cx={p[0]} cy={p[1]} r="3" className="b-furo" /></g>
const Cabo = ({ de, ate }: { de: P; ate: P }) => <path d={`M${de[0]} ${de[1]}L${ate[0]} ${ate[1]}`} className="b-cabo" />
const Est = ({ d, x }: { d: string; x?: string }) => <><path d={d} className="b-estofado" />{x && <path d={x} className="b-metal" />}</>
const pega = (x: number, y: number): { em: P } => ({ em: [x, y] })

// ---------- bases que se repetem ----------
const press = (um: boolean, so?: 'panturrilha'): Pick<Movimento, 'poses' | 'fundo' | 'frente'> => {
  const q: P = [84, 142], pe = (k: number): P => [q[0] + k * .77, q[1] - k * .64]
  const p = (k: number, ang: number): Pose => ({ ancora: 'quadril', em: q, tronco: -48, cabeca: -30, perna: { em: pe(k), pe: ang }, perna2: um ? { em: [122, 163], pe: 0 } : { em: pe(k), pe: ang }, braco: pega(98, 147) })
  return { poses: so ? [p(84, 32), p(84, 62)] : [p(47, 50), p(83, 50)],
    fundo: () => <><Chao /><Est d="M36 104L78 151" x="M80 156H112M60 150V170M96 156V170M132 170L216 100" /></>,
    frente: c => { const f = c.perna.fim, [x, y] = so ? pe(94) : [f[0] + 8, f[1] - 6]; const n = .64 * (x - 132) + .77 * (y - 170); return <g className="b-metal"><path d={`M${x} ${y}L${x - .64 * n} ${y - .77 * n}`} /><path d={`M${x - 19} ${y - 23}L${x + 15} ${y + 18}`} strokeWidth="7" /></g> } }
}
const dobra = (cabo: boolean): Pick<Movimento, 'poses' | 'fundo' | 'frente'> => {
  const p = (tr: number, coxa: number, perna: number, mao: P): Pose => ({ ancora: 'pe', em: [128, 163], tronco: tr, cabeca: tr * .8, perna: { a: [coxa, perna], pe: 0 }, braco: { a: mao } })
  return { poses: cabo ? [p(68, 30, -3, [-62, -58]), p(0, 1, -1, [6, 12])] : [p(2, 1, -1, [2, 6]), p(72, 32, -3, [-8, -4])],
    fundo: c => <><Chao />{cabo && <><path d="M28 170V60" className="b-metal" /><Cabo de={[28, 158]} ate={c.braco.fim} /></>}</>, frente: cabo ? undefined : c => <Halter p={c.braco.fim} /> }
}
const sentada = (braco: (P | Pose['braco'])[], x: Partial<Pose> = {}): [Pose, Pose] => braco.map(b => ({ ancora: 'quadril' as const, em: [104, 118.5] as P, tronco: -4, perna: { a: [88, 2] as P, pe: 0 }, braco: Array.isArray(b) ? { em: b } : b, ...x })) as [Pose, Pose]
const Cadeira = () => <><Chao /><Est d="M87 60L91 124M92 133H146" x="M118 137V170M100 170H138" /></>
/** assento curto, para a canela passar, e braço da máquina preso no joelho */
const CadeiraCurta = (c: Corpo) => <><Chao /><Est d="M76 66L90 124M92 133H128" x="M112 137V170M94 170H132M122 137L148 122" /><path d={`M${c.perna.meio[0]} ${c.perna.meio[1]}L${c.perna.fim[0]} ${c.perna.fim[1]}`} className="b-metal" /></>
const quatro = (kick: [number, number, number][]): [Pose, Pose] => kick.map(k => ({ ancora: 'quadril' as const, em: [112, 112] as P, tronco: 87, cabeca: 72, perna: { a: [k[0], k[1]] as P, pe: k[2] }, perna2: { a: [0, -88] as P, pe: -166 }, braco: { em: [162, 160] as P } })) as [Pose, Pose]
const ponte = (barra: boolean): Pick<Movimento, 'poses' | 'fundo' | 'frente'> => {
  const om: P = barra ? [68, 112] : [58, 151], p = (t: number, m: P, cab: number): Pose => ({ ancora: 'ombro', em: om, tronco: t, cabeca: cab, perna: { em: barra ? [160, 163] : [146, 158], pe: 0 }, braco: barra ? pega(...m) : { a: [82, 86] } })
  return { poses: barra ? [p(-52, [101, 132], -38), p(-91, [110, 102], -62)] : [p(-91, [0, 0], -90), p(-122, [0, 0], -92)],
    fundo: () => <><Chao />{barra ? <Est d="M34 124H76" x="M42 128V170M68 128V170" /> : <path d="M24 167H200" className="b-colchao" />}</>,
    frente: barra ? c => <Anilha p={[c.quadril[0] + 3, c.quadril[1] - 15]} r={17} /> : undefined }
}

export const MOVIMENTOS: Record<string, Movimento> = {
  pelvica: { forte: ['gluteo'], junto: ['posterior', 'quadriceps'], ida: 'Empurre o chão com o pé inteiro e suba até o tronco ficar reto. Segure 1 s.', volta: 'Desça devagar, com o queixo baixo.', ...ponte(true) },
  ponte: { forte: ['gluteo'], junto: ['posterior', 'abdomen'], ida: 'Aperte o glúteo e suba o quadril. Segure 2 s.', volta: 'Desça sem soltar o peso.', ...ponte(false) },
  legpress: { forte: ['gluteo', 'quadriceps'], junto: ['posterior'], ida: 'Empurre com o pé inteiro apoiado, sem travar o joelho.', volta: 'Desça só até onde o quadril continua colado no banco.', ...press(false) },
  legpress1: { forte: ['gluteo', 'quadriceps'], junto: ['medio', 'posterior'], ida: 'Uma perna de cada vez. Empurre com o pé inteiro.', volta: 'Desça com o joelho na linha do pé.', ...press(true) },
  panturrilhapress: { forte: ['panturrilha'], junto: ['pe'], ida: 'Empurre com a ponta dos pés, devagar.', volta: 'Volte em 3 s, até onde for confortável.', ...press(false, 'panturrilha') },
  stiff: { forte: ['posterior', 'gluteo'], junto: ['lombar'], ida: 'Leve o quadril para trás, com as costas retas e os halteres perto da perna.', volta: 'Suba apertando o glúteo.', ...dobra(false) },
  pullthrough: { forte: ['gluteo'], junto: ['posterior', 'lombar'], ida: 'De costas para o cabo, leve o quadril à frente até ficar em pé.', volta: 'Deixe o cabo puxar o quadril para trás.', ...dobra(true) },
  extensao45: { forte: ['gluteo', 'posterior'], junto: ['lombar'], ida: 'Suba com o glúteo até o corpo formar uma linha. Pare aí, sem arquear.', volta: 'Desça devagar, com o queixo baixo.',
    poses: [130, 47].map(t => ({ ancora: 'quadril' as const, em: [112, 92] as P, tronco: t, cabeca: t - 6, perna: { a: [-42, -40] as P, pe: 4 }, braco: { a: [38 - t, 168 - t] as P } })) as [Pose, Pose],
    fundo: () => <><Chao /><Est d="M108 118L124 96" x="M118 110L96 170M40 164L66 146M52 156L104 170M70 170H130" /></> },
  puxada: { forte: ['costas'], junto: ['biceps'], ida: 'Leve os cotovelos para baixo até a barra chegar perto do peito.', volta: 'Suba devagar, até esticar os braços.', poses: sentada([[118, 22], [122, 70]], { tronco: -10 }),
    fundo: c => <><Chao /><Est d="M92 133H132M126 103H146" x="M112 137V170M96 170H128M172 170V10H118M136 107V133" /><Cabo de={[120, 10]} ate={c.braco.fim} /></>, frente: c => <path d={`M${c.braco.fim[0] - 9} ${c.braco.fim[1] + 3}l18 -6`} className="b-metal" /> },
  remada: { forte: ['costas'], junto: ['biceps', 'ombro'], ida: 'Puxe com os cotovelos rente ao corpo e abra o peito.', volta: 'Estique os braços sem curvar as costas.',
    poses: [[150, 108], [112, 112]].map((m, i) => ({ ancora: 'quadril' as const, em: [82, 138] as P, tronco: i ? -3 : 9, perna: { em: [160, 143] as P, pe: 78 }, braco: { em: m as P } })) as [Pose, Pose],
    fundo: c => <><Chao /><Est d="M62 150H108" x="M84 153V170M108 160H216M214 170V96M174 126L180 162" /><Cabo de={[214, 106]} ate={c.braco.fim} /></> },
  remadaapoio: { forte: ['costas'], junto: ['ombro', 'biceps'], ida: 'Com o peito apoiado, puxe os cotovelos para trás.', volta: 'Desça os halteres até esticar os braços.',
    poses: [[4, 6], [-62, 20]].map(a => ({ ancora: 'quadril' as const, em: [86, 98] as P, tronco: 50, cabeca: 40, perna: { em: [70, 163] as P, pe: 0 }, braco: { a: a as P } })) as [Pose, Pose],
    fundo: () => <><Chao /><Est d="M104 107L144 73" x="M126 92V170M100 170H152" /></>, frente: c => <Halter p={c.braco.fim} /> },
  supino: { forte: ['peito'], junto: ['triceps', 'ombro'], ida: 'Empurre os halteres para cima, na linha do peito.', volta: 'Desça com controle, até o cotovelo passar um pouco do banco.',
    poses: [[82, 101], [72, 69]].map(m => ({ ancora: 'quadril' as const, em: [118, 121] as P, tronco: -90, perna: { em: [160, 163] as P, pe: 0 }, braco: { em: m as P } })) as [Pose, Pose],
    fundo: () => <><Chao /><Est d="M36 134H132" x="M52 138V170M118 138V170" /></>, frente: c => <Halter p={c.braco.fim} /> },
  chestpress: { forte: ['peito'], junto: ['triceps', 'ombro'], ida: 'Empurre para a frente sem tirar as costas do banco.', volta: 'Volte devagar.', poses: sentada([[122, 86], [150, 84]]), fundo: Cadeira, frente: c => <path d={`M${c.braco.fim[0]} ${c.braco.fim[1] - 8}v16M${c.braco.fim[0]} ${c.braco.fim[1]}L176 60V20`} className="b-metal" /> },
  ombro: { forte: ['ombro'], junto: ['triceps'], ida: 'Empurre para cima, com as costas apoiadas.', volta: 'Desça até a altura das orelhas.', poses: sentada([{ a: [62, 178] }, { a: [172, 180] }]), fundo: Cadeira, frente: c => <Halter p={c.braco.fim} /> },
  coice: { forte: ['gluteo'], junto: ['posterior', 'abdomen'], ida: 'Leve o calcanhar para trás e para cima, sem girar o quadril.', volta: 'Volte devagar, sem apoiar o joelho.', poses: quatro([[8, -86, -164], [-78, -168, -168]]), fundo: () => <><Chao /><path d="M40 167H190" className="b-colchao" /></> },
  coicemaquina: { forte: ['gluteo'], junto: ['posterior'], ida: 'Empurre a plataforma para trás com o pé inteiro.', volta: 'Volte devagar, sem balançar o tronco.',
    poses: [[52, -46], [-34, -40]].map(a => ({ ancora: 'quadril' as const, em: [112, 76] as P, tronco: 46, cabeca: 34, perna: { a: a as P, pe: -28 }, perna2: { a: [8, 0] as P, pe: 0 }, braco: { em: [174, 74] as P } })) as [Pose, Pose],
    fundo: () => <><Chao /><Est d="M134 86L166 56" x="M150 74V170M174 74V92L150 100M126 170H176" /></>, frente: c => { const [x, y] = c.perna.fim; return <path d={`M${x - 14} ${y + 1}l19 15`} className="b-metal" strokeWidth="6" /> } },
  coicecabo: { forte: ['gluteo'], junto: ['posterior', 'abdomen'], ida: 'Com a tornozeleira, leve o calcanhar para trás e para cima.', volta: 'Volte devagar.', poses: quatro([[8, -86, -164], [-80, -98, -128]]), fundo: c => <><Chao /><path d="M40 167H190" className="b-colchao" /><path d="M222 170V40" className="b-metal" /><Cabo de={[222, 158]} ate={c.perna.fim} /></> },
  flexora: { forte: ['posterior'], junto: ['panturrilha'], ida: 'Dobre os joelhos trazendo os calcanhares, com o quadril colado.', volta: 'Volte em 3 s.',
    poses: [[-88, -92], [-88, -196]].map((a, i) => ({ ancora: 'quadril' as const, em: [122, 114] as P, tronco: 90, cabeca: 80, perna: { a: a as P, pe: i ? -190 : -88 }, braco: { em: [172, 136] as P } })) as [Pose, Pose],
    fundo: () => <><Chao /><Est d="M80 128H190" x="M100 132V170M172 132V170M84 170H188" /></>, frente: c => <circle cx={c.perna.fim[0] - 2} cy={c.perna.fim[1] - 8} r="6" className="b-rolo" /> },
  flexorasentada: { forte: ['posterior'], junto: ['panturrilha'], ida: 'Leve os calcanhares para baixo e para trás.', volta: 'Volte devagar, até quase esticar.', poses: sentada([[128, 118], [128, 118]], {}).map((p, i) => ({ ...p, tronco: -14, perna: { a: (i ? [88, -24] : [88, 78]) as P, pe: i ? -12 : 82 } })) as [Pose, Pose], fundo: CadeiraCurta, frente: c => <circle cx={c.perna.fim[0] - 7} cy={c.perna.fim[1] + 4} r="6" className="b-rolo" /> },
  extensora: { forte: ['quadriceps'], ida: 'Estique os joelhos sem dar tranco.', volta: 'Desça em 3 s.', poses: sentada([[128, 118], [128, 118]], {}).map((p, i) => ({ ...p, tronco: -14, perna: { a: (i ? [88, 82] : [88, -8]) as P, pe: i ? 82 : 0 } })) as [Pose, Pose], fundo: CadeiraCurta, frente: c => <circle cx={c.perna.fim[0] + 5} cy={c.perna.fim[1] - 7} r="6" className="b-rolo" /> },
  panturrilha: { forte: ['panturrilha'], junto: ['pe'], ida: 'Suba os calcanhares devagar e segure 1 s.', volta: 'Desça em 3 s, até onde for confortável.', poses: [[150, 156, 0], [155, 149.4, -34]].map(p => ({ ancora: 'quadril' as const, em: [104, 119] as P, tronco: 2, perna: { em: [p[0], p[1]] as P, pe: p[2] }, braco: { em: [134, 100] as P } })) as [Pose, Pose],
    fundo: () => <><Chao /><Est d="M84 133H124" x="M104 135V170M156 165H174M165 165V170" /></>, frente: c => <><path d={`M${c.perna.meio[0] - 15} ${c.perna.meio[1] - 11}h20`} className="b-estofado" /><path d={`M${c.perna.meio[0] - 2} ${c.perna.meio[1] - 14}L188 88V170`} className="b-metal" /></> },
  abdutora: { forte: ['medio', 'gluteo'], ida: 'Abra os joelhos empurrando com o lado das coxas.', volta: 'Feche em 3 s, sem deixar as placas baterem.', vista: 'sentada' },
  abdutorafrente: { forte: ['gluteo', 'medio'], ida: 'Tronco à frente e costas retas. Abra e segure 1 s.', volta: 'Feche devagar.', vista: 'sentada-frente' },
  abducaolado: { forte: ['medio'], junto: ['gluteo'], ida: 'De lado no colchonete, suba a perna de cima com a ponta do pé para a frente.', volta: 'Desça sem apoiar.', vista: 'deitada' },
  prancha: { forte: ['abdomen'], junto: ['gluteo', 'ombro'], ciclo: 6, ida: 'Cotovelos embaixo dos ombros, glúteo e abdômen firmes. Respire.', volta: 'O corpo fica em linha, dos joelhos à cabeça.',
    poses: [74, 75].map(t => ({ ancora: 'ombro' as const, em: [162, 131] as P, tronco: t, cabeca: t, perna: { a: [t === 74 ? -73 : -72, -90] as P, pe: -166 }, braco: { a: [0, 90] as P } })) as [Pose, Pose], fundo: () => <><Chao /><path d="M34 168H210" className="b-colchao" /></> },
  deadbug: { forte: ['abdomen'], junto: ['quadriceps'], ida: 'Estique o braço e a perna de lados opostos, com a lombar no chão.', volta: 'Volte ao centro e troque de lado.',
    poses: [0, 1].map(i => ({ ancora: 'quadril' as const, em: [124, 151] as P, tronco: -90, perna: { a: (i ? [98, 96] : [178, 92]) as P, pe: 84 }, perna2: { a: [176, 90] as P, pe: 84 }, braco: { a: [176, 180] as P }, braco2: { a: (i ? [258, 262] : [180, 184]) as P } })) as [Pose, Pose], fundo: () => <><Chao /><path d="M20 168H220" className="b-colchao" /></> },
  sola: { forte: ['pe'], junto: ['panturrilha'], ciclo: 6, ida: 'Puxe os dedos na direção da canela até sentir a sola esticar. Segure 10 s.', volta: 'Solte e repita.',
    poses: [0, 1].map(i => ({ ancora: 'quadril' as const, em: [96, 118.5] as P, tronco: 34, cabeca: 40, perna2: { a: [88, 2] as P, pe: 0 }, perna: { a: [112, 78] as P, pe: i ? 108 : 78 }, braco: { em: (i ? [172, 97] : [177, 97]) as P } })) as [Pose, Pose], fundo: () => <><Chao /><Est d="M76 133H132" x="M104 137V170M88 170H120" /></> },
  parede: { forte: ['panturrilha'], junto: ['pe'], ciclo: 6, ida: 'Calcanhar de trás no chão, joelho esticado. Leve o quadril à frente e segure 30 s.', volta: 'Troque de lado.',
    poses: [0, 1].map(i => ({ ancora: 'quadril' as const, em: (i ? [116, 86] : [106, 85]) as P, tronco: i ? 16 : 8, cabeca: 6, perna: { em: [72, 163] as P, pe: 0 }, perna2: { em: [142, 163] as P, pe: 0 }, braco: { em: [159, 60] as P } })) as [Pose, Pose], fundo: () => <><Chao /><path d="M167 10V170" className="b-parede" /></> },
}
