import type { ReactNode } from 'react'
import type { Corpo, P, Pose } from '../lib/boneco'

export type Musculo = 'gluteo' | 'medio' | 'posterior' | 'quadriceps' | 'panturrilha' | 'pe' | 'lombar' | 'costas' | 'peito' | 'ombro' | 'biceps' | 'triceps' | 'abdomen'
export const NOME_MUSCULO: Record<Musculo, string> = { gluteo: 'glúteo máximo', medio: 'glúteo médio', posterior: 'posterior da coxa', quadriceps: 'quadríceps', panturrilha: 'panturrilha', pe: 'sola do pé', lombar: 'lombar', costas: 'costas', peito: 'peito', ombro: 'ombros', biceps: 'bíceps', triceps: 'tríceps', abdomen: 'abdômen' }
export interface Movimento { forte: Musculo[]; junto?: Musculo[]; /** o que fazer na ida e na volta */ ida: string; volta: string
  poses?: [Pose, Pose]; fundo?: (c: Corpo, t: number) => ReactNode; frente?: (c: Corpo, t: number) => ReactNode
  /** vista de frente: sentada abrindo os joelhos, deitada de lado, ou em pé abrindo a perna, os braços ou o passo */ vista?: 'sentada' | 'sentada-frente' | 'deitada' | 'pe-perna' | 'pe-braco' | 'pe-passo'; /** segundos de um ciclo */ ciclo?: number; /** menor que 1 quando em pé não cabe no quadro */ escala?: number }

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
  pullthrough: { escala: 0.93, forte: ['gluteo'], junto: ['posterior', 'lombar'], ida: 'De costas para o cabo, leve o quadril à frente até ficar em pé.', volta: 'Deixe o cabo puxar o quadril para trás.', ...dobra(true) },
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
  parede: { escala: 0.95, forte: ['panturrilha'], junto: ['pe'], ciclo: 6, ida: 'Calcanhar de trás no chão, joelho esticado. Leve o quadril à frente e segure 30 s.', volta: 'Troque de lado.',
    poses: [0, 1].map(i => ({ ancora: 'quadril' as const, em: (i ? [116, 86] : [106, 85]) as P, tronco: i ? 16 : 8, cabeca: 6, perna: { em: [72, 163] as P, pe: 0 }, perna2: { em: [142, 163] as P, pe: 0 }, braco: { em: [159, 60] as P } })) as [Pose, Pose], fundo: () => <><Chao /><path d="M167 10V170" className="b-parede" /></> },
  // ---------- opções para trocar ----------
  ponte1: { forte: ['gluteo'], junto: ['posterior', 'medio', 'abdomen'], ida: 'Com um pé no chão e a outra perna esticada, suba o quadril sem deixar girar.', volta: 'Desça devagar. Troque de perna no fim da série.', ...ponte(false), poses: ponte(false).poses!.map(p => ({ ...p, perna2: { a: [124, 122] as P, pe: 112 } })) as [Pose, Pose] },
  coicepe: { escala: 0.9, forte: ['gluteo'], junto: ['posterior', 'medio'], ida: 'Segure no aparelho e leve a perna para trás, com o tronco parado.', volta: 'Volte devagar, sem encostar o pé no chão.',
    poses: [[2, -4], [-34, -42]].map((a, i) => ({ ancora: 'quadril' as const, em: [104, 75] as P, tronco: 14, cabeca: 8, perna: { a: a as P, pe: i ? -36 : -6 }, perna2: { a: [2, -2] as P, pe: 0 }, braco: { em: [148, 66] as P } })) as [Pose, Pose],
    fundo: () => <><Chao /><path d="M176 170V34M148 66H176" className="b-metal" /></>, frente: c => <Cabo de={[176, 160]} ate={c.perna.fim} /> },
  agachabanco: { escala: 0.9, forte: ['gluteo', 'quadriceps'], junto: ['posterior', 'abdomen'], ida: 'Empurre o chão com o pé inteiro e fique em pé, apertando o glúteo.', volta: 'Leve o quadril para trás e sente devagar, sem se jogar no banco.',
    poses: [{ ancora: 'pe', em: [142, 163], tronco: 30, cabeca: 18, perna: { a: [86, -8], pe: 0 }, braco: { a: [70, 82] } }, { ancora: 'pe', em: [142, 163], tronco: 1, cabeca: 1, perna: { a: [2, -2], pe: 0 }, braco: { a: [26, 50] } }] as [Pose, Pose], fundo: () => <><Chao /><Est d="M66 133H116" x="M76 135V170M106 135V170" /></> },
  subida: { escala: 0.8, forte: ['gluteo', 'quadriceps'], junto: ['medio', 'posterior'], ida: 'Pé inteiro no banco baixo. Suba empurrando com a perna de cima, sem impulso da outra.', volta: 'Desça devagar, controlando com a mesma perna.',
    poses: [{ ancora: 'pe', em: [134, 141], tronco: 20, cabeca: 10, perna: { a: [68, -12], pe: 0 }, perna2: { em: [92, 163], pe: -8 }, braco: { a: [6, 10] } }, { ancora: 'pe', em: [134, 141], tronco: 3, cabeca: 2, perna: { a: [3, -2], pe: 0 }, perna2: { em: [118, 137], pe: -14 }, braco: { a: [2, 8] } }] as [Pose, Pose], fundo: () => <><Chao /><Est d="M104 152H172" x="M112 154V170M164 154V170" /></>, frente: c => <Halter p={c.braco.fim} /> },
  deslize: { forte: ['posterior'], junto: ['gluteo', 'abdomen'], ida: 'De quadril alto, deslize os calcanhares para longe até quase esticar.', volta: 'Puxe os calcanhares de volta sem deixar o quadril cair.',
    poses: [140, 184].map(x => ({ ancora: 'ombro' as const, em: [58, 151] as P, tronco: x > 150 ? -108 : -120, cabeca: -92, perna: { em: [x, 158] as P, pe: 24 }, braco: { a: [82, 86] as P } })) as [Pose, Pose], fundo: c => <><Chao /><path d="M20 167H112" className="b-colchao" /><path d={`M${c.perna.fim[0] - 11} 168h24`} className="b-estofado" /></> },
  pulldown: { escala: 0.9, forte: ['costas'], junto: ['triceps', 'abdomen'], ida: 'Braços quase esticados. Leve a barra até a coxa, puxando com as costas.', volta: 'Suba devagar até a altura da cabeça.',
    poses: [[122, 118], [22, 16]].map(a => ({ ancora: 'pe' as const, em: [98, 163] as P, tronco: 16, cabeca: 6, perna: { a: [8, -8] as P, pe: 0 }, braco: { a: a as P } })) as [Pose, Pose], fundo: c => <><Chao /><path d="M206 170V12H186" className="b-metal" /><Cabo de={[188, 14]} ate={c.braco.fim} /></>, frente: c => <path d={`M${c.braco.fim[0] - 7} ${c.braco.fim[1] - 7}l14 14`} className="b-metal" /> },
  serrote: { forte: ['costas'], junto: ['biceps', 'ombro'], ida: 'Um joelho e uma mão no banco. Puxe o halter na direção do quadril.', volta: 'Desça até esticar o braço, sem girar o tronco.',
    poses: [[4, 4], [-68, 12]].map(a => ({ ancora: 'quadril' as const, em: [94, 86] as P, tronco: 76, cabeca: 62, perna: { em: [84, 163] as P, pe: 0 }, perna2: { a: [2, -86] as P, pe: -166 }, braco: { a: a as P }, braco2: { em: [147, 126] as P } })) as [Pose, Pose], fundo: () => <><Chao /><Est d="M40 136H176" x="M58 138V170M158 138V170" /></>, frente: c => <Halter p={c.braco.fim} /> },
  remadamaquina: { forte: ['costas'], junto: ['biceps', 'ombro'], ida: 'Peito no apoio. Puxe os cotovelos para trás e junte as escápulas.', volta: 'Estique os braços devagar, sem soltar o peito do apoio.', poses: sentada([[150, 84], [120, 92]], { tronco: 3 }),
    fundo: () => <><Chao /><Est d="M88 133H134M124 78V108" x="M112 137V170M94 170H188M124 100H176M176 170V60" /></>, frente: c => <path d={`M${c.braco.fim[0]} ${c.braco.fim[1] - 8}v16M${c.braco.fim[0]} ${c.braco.fim[1]}L176 66`} className="b-metal" /> },
  flexao: { forte: ['peito'], junto: ['triceps', 'ombro', 'abdomen'], ida: 'Mãos no banco e corpo em linha. Empurre até esticar os braços.', volta: 'Desça o peito na direção do banco, sem deixar o quadril cair.',
    poses: [{ om: [160, 95], a: 63 }, { om: [146, 71], a: 51.500 }].map(x => ({ ancora: 'ombro' as const, em: x.om as P, tronco: x.a, cabeca: x.a - 8, perna: { a: [-x.a, -x.a] as P, pe: -50 }, braco: { em: [152, 122] as P } })) as [Pose, Pose], fundo: () => <><Chao /><Est d="M134 130H206" x="M146 132V170M194 132V170" /></> },
  supinoinclinado: { forte: ['peito', 'ombro'], junto: ['triceps'], ida: 'Banco inclinado. Empurre os halteres para cima, na linha do ombro.', volta: 'Desça com controle até a altura do peito.',
    poses: [[90, 84], [80, 45]].map(m => ({ ancora: 'quadril' as const, em: [116, 124] as P, tronco: -52, cabeca: -40, perna: { em: [158, 163] as P, pe: 0 }, braco: { em: m as P } })) as [Pose, Pose], fundo: () => <><Chao /><Est d="M58 92L108 131M108 137H138" x="M92 122V170M128 139V170M80 170H140" /></>, frente: c => <Halter p={c.braco.fim} /> },
  frontal: { forte: ['ombro'], junto: ['peito'], ida: 'Suba os halteres à frente até a altura do ombro.', volta: 'Desça em 3 s, sem balançar.', poses: sentada([{ a: [6, 10] }, { a: [86, 90] }]), fundo: Cadeira, frente: c => <Halter p={c.braco.fim} /> },
  rosca: { forte: ['biceps'], ida: 'Cotovelos parados ao lado do corpo. Dobre os braços.', volta: 'Desça devagar, até esticar.', poses: sentada([{ a: [2, 10] }, { a: [12, 146] }]), fundo: Cadeira, frente: c => <Halter p={c.braco.fim} /> },
  tricepscorda: { escala: 0.92, forte: ['triceps'], ida: 'Cotovelos colados no corpo. Empurre a corda para baixo até esticar.', volta: 'Suba só até o antebraço passar da linha do chão.',
    poses: [[4, 112], [2, 6]].map(a => ({ ancora: 'pe' as const, em: [104, 163] as P, tronco: 10, cabeca: 4, perna: { a: [7, -7] as P, pe: 0 }, braco: { a: a as P } })) as [Pose, Pose], fundo: c => <><Chao /><path d="M188 170V12H156" className="b-metal" /><Cabo de={[158, 14]} ate={c.braco.fim} /></>, frente: c => <path d={`M${c.braco.fim[0] - 3} ${c.braco.fim[1] - 6}v14`} className="b-estofado" /> },
  panturrilhape: { escala: 0.86, forte: ['panturrilha'], junto: ['pe'], ida: 'Segure num apoio. Suba na ponta dos pés e segure 1 s.', volta: 'Desça em 3 s, até onde for confortável.',
    poses: [0, 1].map(i => ({ ancora: 'quadril' as const, em: [104, i ? 65 : 76] as P, tronco: 2, perna: { em: [104, i ? 152.500 : 163] as P, pe: i ? -38 : 0 }, braco: { em: [142, i ? 58 : 62] as P } })) as [Pose, Pose], fundo: () => <><Chao /><path d="M150 170V40M138 62H160" className="b-metal" /></> },
  pranchareta: { forte: ['abdomen'], junto: ['gluteo', 'ombro', 'quadriceps'], ciclo: 6, ida: 'Cotovelos embaixo dos ombros, joelhos fora do chão. Aperte glúteo e abdômen.', volta: 'O corpo fica em linha, dos calcanhares à cabeça. Respire.',
    poses: [80, 81].map(t => ({ ancora: 'ombro' as const, em: [172, 131] as P, tronco: t, cabeca: t - 4, perna: { a: [-t, -t] as P, pe: -62 }, braco: { a: [0, 90] as P } })) as [Pose, Pose], fundo: () => <><Chao /><path d="M20 168H220" className="b-colchao" /></> },
  perdigueiro: { forte: ['abdomen', 'gluteo'], junto: ['lombar', 'ombro'], ciclo: 5, ida: 'De quatro, estique o braço e a perna de lados opostos, sem girar o quadril.', volta: 'Volte devagar e troque de lado.',
    poses: [0, 1].map(i => ({ ancora: 'quadril' as const, em: [104, 112] as P, tronco: 87, cabeca: 74, perna: { a: (i ? [-84, -86] : [0, -88]) as P, pe: i ? -96 : -166 }, perna2: { a: [0, -88] as P, pe: -166 }, braco2: { a: (i ? [96, 94] : [6, 2]) as P }, braco: { a: [4, 2] as P } })) as [Pose, Pose], fundo: () => <><Chao /><path d="M30 167H200" className="b-colchao" /></> },
  abdominal: { forte: ['abdomen'], ida: 'Suba só as escápulas, soltando o ar. O queixo fica longe do peito.', volta: 'Desça devagar, sem soltar o abdômen.',
    poses: [-89, -66].map(t => ({ ancora: 'quadril' as const, em: [118, 156] as P, tronco: t, cabeca: t + 8, perna: { em: [156, 163] as P, pe: 0 }, braco: { a: [70 - (t + 89) * .3, 100] as P } })) as [Pose, Pose], fundo: () => <><Chao /><path d="M24 168H200" className="b-colchao" /></> },
  abducaope: { forte: ['medio'], junto: ['gluteo'], ida: 'Segure num apoio e abra a perna para o lado, com a ponta do pé para a frente.', volta: 'Volte em 3 s, sem encostar o pé.', vista: 'pe-perna' },
  passolateral: { forte: ['medio', 'gluteo'], junto: ['quadriceps'], ida: 'Elástico acima dos joelhos e joelhos um pouco dobrados. Dê um passo para o lado.', volta: 'Traga o outro pé devagar, mantendo o elástico esticado.', vista: 'pe-passo' },
  lateral: { forte: ['ombro'], ida: 'Suba os halteres para os lados até a altura do ombro.', volta: 'Desça em 3 s, sem balançar.', vista: 'pe-braco' },
}
