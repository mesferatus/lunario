import type { Exercicio } from './treino'

/** Tudo o que dá para pôr no lugar de um exercício, separado pelo trabalho que ele faz. O id do grupo não muda: a troca depende dele. */
export type Grupo = 'quadril' | 'dobradica' | 'coxa' | 'gluteo' | 'abdutor' | 'posterior' | 'puxar' | 'remar' | 'empurrar' | 'ombro' | 'biceps' | 'triceps' | 'panturrilha' | 'centro'
export type Jeito = 'sentada' | 'deitada' | 'de pé' | 'no chão'
export interface Opcao { nome: string; desenho: string; grupo: Grupo; jeito: Jeito; /** dá para fazer sem aparelho de academia */ casa?: true; dica: string; min?: number; max?: number; unidade?: 's'; lado?: string }
export const NOME_GRUPO: Record<Grupo, string> = { quadril: 'Subir o quadril', dobradica: 'Dobrar no quadril', coxa: 'Empurrar com as pernas', gluteo: 'Glúteo, uma perna por vez', abdutor: 'Abrir as pernas', posterior: 'Dobrar o joelho', puxar: 'Puxar de cima', remar: 'Remar', empurrar: 'Empurrar à frente', ombro: 'Ombros', biceps: 'Bíceps', triceps: 'Tríceps', panturrilha: 'Panturrilha', centro: 'Abdômen' }

const o = (grupo: Grupo, nome: string, desenho: string, jeito: Jeito, dica: string, x: Partial<Opcao> = {}): Opcao => ({ grupo, nome, desenho, jeito, dica, ...x }), C = { casa: true } as const
const PERNA = 'por perna', LADO = 'por lado'
export const OPCOES: Opcao[] = [
  o('quadril', 'Elevação pélvica', 'pelvica', 'deitada', 'Ajuste a distância dos pés para a canela ficar reta lá em cima'),
  o('quadril', 'Máquina de elevação pélvica', 'pelvica', 'deitada', 'O cinto fica no osso do quadril, não na barriga'),
  o('quadril', 'Elevação pélvica no Smith', 'pelvica', 'deitada', 'A barra presa no trilho dá mais firmeza. Use a almofada'),
  o('quadril', 'Elevação pélvica com halter', 'pelvica', 'deitada', 'Costas no sofá ou banco e o halter apoiado no quadril', C),
  o('quadril', 'Ponte de glúteo', 'ponte', 'no chão', 'Segure 2 s em cima. Um peso no quadril deixa mais difícil', { ...C, min: 12, max: 20 }),
  o('quadril', 'Ponte com uma perna', 'ponte1', 'no chão', 'Quadril reto, sem girar para o lado da perna esticada', { ...C, lado: PERNA, min: 8, max: 12 }),

  o('dobradica', 'Stiff com halteres', 'stiff', 'de pé', 'Desça só até meia canela, sem buscar o chão', C),
  o('dobradica', 'Stiff com barra', 'stiff', 'de pé', 'Barra perto da perna o tempo todo'),
  o('dobradica', 'Extensão de quadril no banco 45°', 'extensao45', 'deitada', 'Almofada abaixo do osso do quadril, para ele dobrar livre'),
  o('dobradica', 'Quadril no cabo (pull-through)', 'pullthrough', 'de pé', 'O movimento é do quadril, os braços só seguram'),

  o('coxa', 'Leg press, pés mais altos', 'legpress', 'sentada', 'Banco mais afastado e pés altos: mais glúteo e menos joelho'),
  o('coxa', 'Leg press, uma perna por vez', 'legpress1', 'sentada', 'Pé alto na plataforma e carga menor que a das duas pernas', { lado: PERNA }),
  o('coxa', 'Cadeira extensora', 'extensora', 'sentada', 'Só o quadríceps. Sem tranco no fim'),
  o('coxa', 'Sentar e levantar do banco', 'agachabanco', 'de pé', 'Quanto mais alto o banco, mais fácil. Um halter no peito deixa mais difícil', C),
  o('coxa', 'Subida no banco baixo', 'subida', 'de pé', 'Comece com um degrau baixo e segure em algo se precisar', { ...C, lado: PERNA }),

  o('gluteo', 'Máquina de glúteo (coice)', 'coicemaquina', 'de pé', 'Sem balançar o tronco', { lado: PERNA }),
  o('gluteo', 'Coice ajoelhado no cabo', 'coicecabo', 'no chão', 'Quadril parado, só a perna anda', { lado: PERNA }),
  o('gluteo', 'Coice em pé no cabo', 'coicepe', 'de pé', 'Segure firme no aparelho e leve a perna para trás sem arquear', { lado: PERNA }),
  o('gluteo', 'Coice ajoelhado', 'coice', 'no chão', 'Uma caneleira ou elástico deixa mais difícil', { ...C, lado: PERNA, min: 15, max: 20 }),

  o('abdutor', 'Cadeira abdutora', 'abdutora', 'sentada', 'Devagar na volta'),
  o('abdutor', 'Cadeira abdutora, tronco à frente', 'abdutorafrente', 'sentada', 'Segurar 1 s aberto'),
  o('abdutor', 'Abdução deitada de lado', 'abducaolado', 'deitada', 'Ponta do pé para a frente. Uma caneleira deixa mais difícil', { ...C, lado: LADO }),
  o('abdutor', 'Abdução em pé no cabo', 'abducaope', 'de pé', 'Tronco parado, a perna abre sem jogar o corpo', { lado: PERNA }),
  o('abdutor', 'Passo lateral com elástico', 'passolateral', 'de pé', 'Elástico acima dos joelhos, passos curtos', { ...C, lado: LADO }),

  o('posterior', 'Mesa flexora', 'flexora', 'deitada', 'Quadril colado no banco'),
  o('posterior', 'Cadeira flexora', 'flexorasentada', 'sentada', 'Encosto ajustado para o joelho ficar na linha do eixo'),
  o('posterior', 'Flexora deslizando no chão', 'deslize', 'no chão', 'De meia ou com um pano embaixo dos calcanhares', { ...C, min: 6, max: 12 }),
  o('posterior', 'Mesa flexora, uma perna por vez', 'flexora', 'deitada', 'Comece pela perna mais fraca e repita o mesmo número na outra', { lado: PERNA }),

  o('puxar', 'Puxada na frente', 'puxada', 'sentada', 'Puxar com os cotovelos'),
  o('puxar', 'Puxada com triângulo', 'puxada', 'sentada', 'Mãos próximas, peito alto'),
  o('puxar', 'Puxada com a palma para você', 'puxada', 'sentada', 'Mãos na largura do ombro. Trabalha mais o bíceps'),
  o('puxar', 'Puxada com braços retos', 'pulldown', 'de pé', 'Carga leve: quem puxa são as costas'),

  o('remar', 'Remada baixa', 'remada', 'sentada', 'Peito aberto'),
  o('remar', 'Remada com apoio no peito', 'remadaapoio', 'deitada', 'Sem usar impulso'),
  o('remar', 'Remada na máquina', 'remadamaquina', 'sentada', 'Ajuste o apoio para o braço esticar inteiro'),
  o('remar', 'Remada com um halter', 'serrote', 'no chão', 'Costas retas e o cotovelo passando rente ao corpo', { ...C, lado: LADO }),

  o('empurrar', 'Supino com halteres', 'supino', 'deitada', 'Descer com controle', C),
  o('empurrar', 'Supino inclinado com halteres', 'supinoinclinado', 'deitada', 'Banco pouco inclinado, perto de 30 graus'),
  o('empurrar', 'Chest press', 'chestpress', 'sentada', 'Alças na linha do peito'),
  o('empurrar', 'Flexão com as mãos no banco', 'flexao', 'no chão', 'Quanto mais alto o apoio das mãos, mais fácil', C),

  o('ombro', 'Desenvolvimento sentado com halteres', 'ombro', 'sentada', 'Costas apoiadas, sem arquear', C),
  o('ombro', 'Máquina de ombro', 'ombro', 'sentada', 'Costas coladas no encosto'),
  o('ombro', 'Elevação lateral', 'lateral', 'de pé', 'Carga leve e sem balanço. Dá para fazer sentada', { ...C, min: 12, max: 15 }),
  o('ombro', 'Elevação frontal sentada', 'frontal', 'sentada', 'Só até a altura do ombro', { ...C, min: 12, max: 15 }),

  o('biceps', 'Rosca sentada', 'rosca', 'sentada', 'Cotovelo parado', C),
  o('biceps', 'Rosca martelo sentada', 'rosca', 'sentada', 'Palmas viradas uma para a outra o tempo todo', C),
  o('biceps', 'Rosca alternada sentada', 'rosca', 'sentada', 'Um braço por vez, sem jogar o ombro', { ...C, lado: 'por braço' }),
  o('biceps', 'Rosca sentada com elástico', 'rosca', 'sentada', 'Pise no meio do elástico e desça devagar', C),
  o('triceps', 'Tríceps na corda', 'tricepscorda', 'de pé', 'Cotovelo colado no corpo'),
  o('triceps', 'Tríceps na barra', 'tricepscorda', 'de pé', 'Punho reto e só o antebraço mexe'),
  o('triceps', 'Tríceps no cabo, um braço por vez', 'tricepscorda', 'de pé', 'Carga menor, com a outra mão apoiada na cintura', { lado: 'por braço' }),
  o('triceps', 'Tríceps com elástico preso no alto', 'tricepscorda', 'de pé', 'Elástico bem preso acima da cabeça', C),

  o('panturrilha', 'Panturrilha sentada', 'panturrilha', 'sentada', 'Comece leve, bem devagar'),
  o('panturrilha', 'Panturrilha sentada, uma perna por vez', 'panturrilha', 'sentada', 'Metade da carga das duas pernas, subindo devagar', { lado: PERNA }),
  o('panturrilha', 'Panturrilha no leg press', 'panturrilhapress', 'sentada', 'Só a ponta dos pés na plataforma, joelho quase reto'),
  o('panturrilha', 'Panturrilha em pé', 'panturrilhape', 'de pé', 'Com apoio para as mãos, sem pressa', C),

  o('centro', 'Prancha com joelhos', 'prancha', 'no chão', 'Glúteo e abdômen firmes', { ...C, unidade: 's', min: 20, max: 40 }),
  o('centro', 'Prancha completa', 'pranchareta', 'no chão', 'Pare quando o quadril começar a cair', { ...C, unidade: 's', min: 15, max: 40 }),
  o('centro', 'Dead bug', 'deadbug', 'no chão', 'Lombar no chão', { ...C, lado: LADO, min: 8, max: 10 }),
  o('centro', 'Perdigueiro', 'perdigueiro', 'no chão', 'Devagar, sem girar o quadril', { ...C, lado: LADO, min: 8, max: 10 }),
  o('centro', 'Abdominal curto', 'abdominal', 'no chão', 'Subida pequena, soltando o ar', { ...C, min: 10, max: 15 }),
]
const POR_NOME = new Map(OPCOES.map(x => [x.nome, x])), POR_DESENHO = new Map([...OPCOES].reverse().map(x => [x.desenho, x]))
export const opcaoDe = (nome: string) => POR_NOME.get(nome)
export const grupoDe = (x: { nome: string; desenho: string }): Grupo | undefined => (opcaoDe(x.nome) ?? POR_DESENHO.get(x.desenho))?.grupo
/** o exercício da ficha feito de outro jeito: a contagem acompanha quando a opção conta segundos, ou pede outra faixa */
export function comoFazer(x: Exercicio, nome: string): Exercicio {
  if (nome === x.nome) return x
  const op = opcaoDe(nome), alt = x.alternativa.nome === nome ? x.alternativa : undefined
  if (!op) return { ...x, nome, desenho: alt?.desenho ?? x.desenho, dica: '' }
  const base = { ...x }; delete base.unidade; delete base.lado
  const conta = op.unidade !== x.unidade || op.min !== undefined
  return { ...base, nome, desenho: op.desenho, dica: op.dica, min: conta ? op.min ?? 10 : x.min, max: conta ? op.max ?? 12 : x.max, ...(op.unidade ? { unidade: op.unidade } : {}), ...(op.lado ? { lado: op.lado } : {}) }
}
/** o que serve no lugar deste, começando pela alternativa da ficha */
export function opcoesPara(x: Exercicio): Opcao[] {
  const g = grupoDe(x), xs = OPCOES.filter(o => o.grupo === g && o.nome !== x.nome), alt = xs.find(o => o.nome === x.alternativa.nome)
  if (alt) return [alt, ...xs.filter(o => o !== alt)]
  return x.alternativa.nome && x.alternativa.nome !== 'Outro parecido' && x.alternativa.nome !== x.nome ? [opcaoDe(x.alternativa.nome) ?? { nome: x.alternativa.nome, desenho: x.alternativa.desenho, grupo: g ?? 'centro', jeito: 'de pé', dica: '' }, ...xs] : xs
}
/** troca de vez, na ficha: o que saiu vira a alternativa, e o id fica para o histórico não se perder */
export const trocarDeVez = (x: Exercicio, nome: string): Exercicio => nome === x.nome ? x : { ...comoFazer(x, nome), alternativa: { nome: x.nome, desenho: x.desenho } }
