export interface Exercicio { id: string; nome: string; desenho: string; series: number; min: number; max: number; unidade?: 's'; lado?: string; descanso: number; dica: string; alternativa: { nome: string; desenho: string } }
export interface Ficha { letra: string; nome: string; ex: Exercicio[] }
const e = (id: string, nome: string, desenho: string, series: number, min: number, max: number, descanso: number, dica: string, alternativa: [string, string], extra: Partial<Exercicio> = {}): Exercicio => ({ id, nome, desenho, series, min, max, descanso, dica, alternativa: { nome: alternativa[0], desenho: alternativa[1] }, ...extra })

/** antes de todo treino: acorda o glúteo e prepara os pés, sem cansar */
export interface Preparo { id: string; nome: string; desenho: string; quanto: string; /** segundos e vezes para o cronômetro */ seg?: number; vezes?: number }
export const PREPARO: Preparo[] = [
  { id: 'pr-sola', nome: 'Alongar a sola do pé', desenho: 'sola', quanto: '5 × 10 s cada pé', seg: 10, vezes: 10 },
  { id: 'pr-parede', nome: 'Alongar a panturrilha', desenho: 'parede', quanto: '2 × 30 s cada lado', seg: 30, vezes: 4 },
  { id: 'pr-ponte', nome: 'Ponte de glúteo', desenho: 'ponte', quanto: '2 × 12, segurando 2 s' },
  { id: 'pr-lado', nome: 'Abdução deitada de lado', desenho: 'abducaolado', quanto: '2 × 12 cada lado' },
  { id: 'pr-coice', nome: 'Coice ajoelhado', desenho: 'coice', quanto: '1 × 12 cada lado' },
]

export const FICHAS: Ficha[] = [
  { letra: 'A', nome: 'Glúteo pesado', ex: [
    e('a-pelvica', 'Elevação pélvica', 'pelvica', 4, 8, 10, 120, 'Ajuste a distância dos pés para a canela ficar reta lá em cima. Sem arquear a lombar', ['Máquina de elevação pélvica', 'pelvica']),
    e('a-leg', 'Leg press, pés mais altos', 'legpress', 3, 10, 12, 120, 'Banco mais afastado e pés altos: mais glúteo e menos joelho', ['Leg press, uma perna por vez', 'legpress1']),
    e('a-stiff', 'Stiff com halteres', 'stiff', 3, 8, 10, 120, 'Desça só até meia canela, sem buscar o chão', ['Mesa flexora', 'flexora']),
    e('a-puxada', 'Puxada na frente', 'puxada', 3, 10, 12, 90, 'Puxar com os cotovelos', ['Puxada com triângulo', 'puxada']),
    e('a-abdutora', 'Cadeira abdutora', 'abdutora', 3, 15, 20, 60, 'Devagar na volta', ['Abdução deitada de lado', 'abducaolado']),
    e('a-prancha', 'Prancha com joelhos', 'prancha', 3, 20, 40, 45, 'Glúteo e abdômen firmes', ['Dead bug', 'deadbug'], { unidade: 's' }),
  ] },
  { letra: 'B', nome: 'Superior e glúteo', ex: [
    e('b-extensao', 'Extensão de quadril no banco 45°', 'extensao45', 3, 10, 12, 120, 'Almofada abaixo do osso do quadril, para ele dobrar livre', ['Quadril no cabo (pull-through)', 'pullthrough']),
    e('b-remada', 'Remada baixa', 'remada', 3, 10, 12, 90, 'Peito aberto', ['Remada com apoio no peito', 'remadaapoio']),
    e('b-supino', 'Supino com halteres', 'supino', 3, 8, 12, 90, 'Descer com controle', ['Chest press', 'chestpress']),
    e('b-coice', 'Máquina de glúteo (coice)', 'coicemaquina', 3, 12, 15, 60, 'Sem balançar o tronco', ['Coice ajoelhado no cabo', 'coicecabo'], { lado: 'por perna' }),
    e('b-ombro', 'Desenvolvimento sentado com halteres', 'ombro', 3, 10, 12, 90, 'Costas apoiadas, sem arquear', ['Máquina de ombro', 'ombro']),
    e('b-deadbug', 'Dead bug', 'deadbug', 3, 8, 8, 45, 'Lombar no chão', ['Prancha com joelhos', 'prancha'], { lado: 'por lado' }),
  ] },
  { letra: 'C', nome: 'Glúteo e posterior', ex: [
    e('c-pelvica', 'Elevação pélvica', 'pelvica', 3, 10, 12, 120, 'Um pouco mais leve que no A, segurando 1 s em cima', ['Máquina de elevação pélvica', 'pelvica']),
    e('c-leg1', 'Leg press, uma perna por vez', 'legpress1', 3, 10, 12, 90, 'Pé alto na plataforma e carga menor que a das duas pernas', ['Cadeira extensora', 'extensora'], { lado: 'por perna' }),
    e('c-flexora', 'Mesa flexora', 'flexora', 3, 10, 12, 90, 'Quadril colado no banco', ['Cadeira flexora', 'flexorasentada']),
    e('c-remada', 'Remada com apoio no peito', 'remadaapoio', 3, 10, 12, 90, 'Sem usar impulso', ['Remada baixa', 'remada']),
    e('c-abdutora', 'Cadeira abdutora, tronco à frente', 'abdutorafrente', 3, 15, 20, 60, 'Segurar 1 s aberto', ['Abdução deitada de lado', 'abducaolado']),
    e('c-panturrilha', 'Panturrilha sentada', 'panturrilha', 3, 12, 15, 60, 'Comece leve, bem devagar', ['Panturrilha no leg press', 'panturrilhapress']),
  ] },
]
/** a escala de 4 dias alterna perna e parte de cima, então dá para treinar em dias seguidos. Os números separam o histórico das fichas A, B e C */
export const FICHAS4: Ficha[] = [
  { letra: '1', nome: 'Glúteo pesado', ex: [
    e('1-pelvica', 'Elevação pélvica', 'pelvica', 4, 6, 10, 120, 'A mais pesada da semana. Canela reta lá em cima, sem arquear a lombar', ['Máquina de elevação pélvica', 'pelvica']),
    e('1-leg', 'Leg press, pés mais altos', 'legpress', 3, 10, 12, 120, 'Banco mais afastado e pés altos: mais glúteo e menos joelho', ['Leg press, uma perna por vez', 'legpress1']),
    e('1-extensao', 'Extensão de quadril no banco 45°', 'extensao45', 3, 10, 12, 90, 'Almofada abaixo do osso do quadril, para ele dobrar livre', ['Quadril no cabo (pull-through)', 'pullthrough']),
    e('1-abdutora', 'Cadeira abdutora', 'abdutora', 3, 15, 20, 60, 'Devagar na volta', ['Abdução deitada de lado', 'abducaolado']),
    e('1-prancha', 'Prancha com joelhos', 'prancha', 3, 20, 40, 45, 'Glúteo e abdômen firmes', ['Dead bug', 'deadbug'], { unidade: 's' }),
  ] },
  { letra: '2', nome: 'Costas e ombros', ex: [
    e('2-puxada', 'Puxada na frente', 'puxada', 3, 8, 12, 90, 'Puxar com os cotovelos', ['Puxada com triângulo', 'puxada']),
    e('2-remada', 'Remada com apoio no peito', 'remadaapoio', 3, 10, 12, 90, 'Sem usar impulso', ['Remada na máquina', 'remadamaquina']),
    e('2-supino', 'Supino com halteres', 'supino', 3, 8, 12, 90, 'Descer com controle', ['Chest press', 'chestpress']),
    e('2-lateral', 'Elevação lateral', 'lateral', 3, 12, 15, 60, 'Carga leve e sem balanço. Dá para fazer sentada', ['Elevação frontal sentada', 'frontal']),
    e('2-rosca', 'Rosca sentada', 'rosca', 2, 10, 12, 60, 'Cotovelo parado', ['Rosca martelo sentada', 'rosca']),
    e('2-deadbug', 'Dead bug', 'deadbug', 3, 8, 10, 45, 'Lombar no chão', ['Perdigueiro', 'perdigueiro'], { lado: 'por lado' }),
  ] },
  { letra: '3', nome: 'Glúteo e posterior', ex: [
    e('3-stiff', 'Stiff com halteres', 'stiff', 3, 8, 10, 120, 'Desça só até meia canela, sem buscar o chão', ['Extensão de quadril no banco 45°', 'extensao45']),
    e('3-leg1', 'Leg press, uma perna por vez', 'legpress1', 3, 10, 12, 90, 'Pé alto na plataforma e carga menor que a das duas pernas', ['Cadeira extensora', 'extensora'], { lado: 'por perna' }),
    e('3-flexora', 'Mesa flexora', 'flexora', 3, 10, 12, 90, 'Quadril colado no banco', ['Cadeira flexora', 'flexorasentada']),
    e('3-coice', 'Máquina de glúteo (coice)', 'coicemaquina', 3, 12, 15, 60, 'Sem balançar o tronco', ['Coice ajoelhado no cabo', 'coicecabo'], { lado: 'por perna' }),
    e('3-panturrilha', 'Panturrilha sentada', 'panturrilha', 3, 12, 15, 60, 'Comece leve, bem devagar', ['Panturrilha no leg press', 'panturrilhapress']),
  ] },
  { letra: '4', nome: 'Superior e glúteo leve', ex: [
    e('4-pelvica', 'Elevação pélvica', 'pelvica', 3, 12, 15, 90, 'Mais leve que no treino 1, segurando 1 s em cima', ['Máquina de elevação pélvica', 'pelvica']),
    e('4-remada', 'Remada baixa', 'remada', 3, 10, 12, 90, 'Peito aberto', ['Remada na máquina', 'remadamaquina']),
    e('4-ombro', 'Desenvolvimento sentado com halteres', 'ombro', 3, 10, 12, 90, 'Costas apoiadas, sem arquear', ['Máquina de ombro', 'ombro']),
    e('4-abdutora', 'Cadeira abdutora, tronco à frente', 'abdutorafrente', 3, 15, 20, 60, 'Segurar 1 s aberto', ['Abdução deitada de lado', 'abducaolado']),
    e('4-triceps', 'Tríceps na corda', 'tricepscorda', 2, 10, 12, 60, 'Cotovelo colado no corpo', ['Tríceps na barra', 'tricepscorda']),
    e('4-perdigueiro', 'Perdigueiro', 'perdigueiro', 3, 8, 10, 45, 'Devagar, sem girar o quadril', ['Prancha com joelhos', 'prancha'], { lado: 'por lado' }),
  ] },
]
export const LEVE = { letra: 'D', nome: 'Movimento leve', texto: '30 a 40 min de bicicleta, elíptico ou natação, em ritmo que permita conversar.' }
export const ORIENTACOES = [
  'Aquecimento: 5 min de bicicleta, o preparo de glúteo e pés e 1 ou 2 séries leves do primeiro exercício.',
  'O preparo é leve: a ideia é sentir o glúteo trabalhar, não chegar no treino com ele cansado.',
  'Semanas 1 e 2: só 2 séries por exercício, com folga, para adaptar.',
  'Depois: terminar cada série sentindo que ainda faria 1 a 3 repetições.',
  'Progressão: ao chegar no topo das repetições em todas as séries, subir a menor carga disponível.',
  'A cada 8 semanas, uma semana leve, com metade das séries.',
  'Cardio: 10 a 15 min de bicicleta no fim do treino, quando der tempo.',
  'Se um exercício incomodar durante, ou piorar o incômodo no dia seguinte, reduza a carga ou use a alternativa.',
  'Na primeira semana, pedir ao professor da academia para conferir a execução e os ajustes das máquinas.',
  'Dor aguda, tontura ou falta de ar fora do normal: parar e procurar ajuda.',
]
