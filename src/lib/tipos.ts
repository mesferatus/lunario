import type { MeuTema } from '../dados/temas'
export type TipoBloco = 'fixo' | 'aula' | 'treino' | 'leve' | 'ita' | 'estudos' | 'facul' | 'livre' | 'cuidado' | 'casa' | 'espirito' | 'pausa'
export interface Bloco { id: string; dia: number; ini: string; fim: string; nome: string; tipo: TipoBloco; /** tem check */ marca?: boolean; /** pode mudar de lugar */ solto?: boolean; opcional?: boolean; mudou?: boolean }
export interface Troca { dia?: number; ini?: string; fim?: string; cancelado?: boolean }

export interface Repete { cada: number; unidade: 'dia' | 'semana' | 'mes'; /** dias da semana, 0 = domingo; só vale para semana */ dias?: number[]; /** no mensal, o dia combinado: 31 vira 28 em fevereiro e volta a 31 em março */ diaMes?: number }
export interface Pendencia { id: string; texto: string; data?: string; hora?: string; feita?: string; largada?: string; de?: string; repete?: Repete; /** a repetição que criou esta */ veio?: string; sub?: { id: string; t: string; feito?: string }[]; /** minutos antes da hora; -1 não avisa */ avisar?: number; /** passo de meta que esta pendência conclui: "meta:passo" */ passo?: string; /** lista que ela abre */ lista?: string }
/** lista que se usa mais de uma vez */
export interface Lista { id: string; nome: string; itens: { id: string; t: string; feito?: string }[] }
export type Motivo = 'teoria' | 'conta' | 'leitura' | 'tempo'
export interface Erro { id: string; questao: string; tema: string; motivo: Motivo; resolucao: string; foto?: string; criado: string; volta?: string; refeito?: string; origem?: string }
export interface Serie { carga?: number; reps?: number; ok?: boolean; /** repetições que ainda sobravam */ sobra?: number }
export interface Treino { id: string; letra: string; data: string; fim?: string; curto?: boolean; /** ajustado ao dia: tempo que tinha e como estava */ ajuste?: { min?: number; como?: 'cansada' | 'apoiada' }; ex: Record<string, { nome: string; series: Serie[] }>; /** como o corpo ficou depois, de 0 a 3 */ sentiu?: { onde: string; quanto: number; nota?: string } }
export interface Peso { data: string; kg: number }
export interface Medida { data: string; cintura?: number; quadril?: number; coxa?: number; foto?: string }
export interface Prazo { id: string; nome: string; data: string; tipo: 'prova' | 'trabalho'; feito?: string; nota?: string; valor?: number; peso?: number }
export interface Aula { dia: number; hora?: string; local?: string }
export interface Materia { id: string; nome: string; dia?: number; hora?: string; local?: string; /** outros dias da mesma matéria */ outras?: Aula[]; media?: number; faltas: number; limiteFaltas?: number; prazos: Prazo[] }
export interface Cuidado { id: string; nome: string; cada: number | null; unidade: 'dias' | 'meses'; ultima?: string; fds?: boolean; grupo: 'casa' | 'corpo'; historico?: string[]; marcado?: { data: string; hora?: string; onde?: string } }
export interface Tiragem { id: string; data: string; tipo?: string; pergunta: string; cartas: string[]; leitura: string }
export interface Ritual { id: string; nome: string; quando?: string; feito?: string; /** fase da lua em que volta: 0 nova, 1 crescente, 2 cheia, 3 minguante */ fase?: number }
export interface Meta { id: string; nome: string; nota?: string; prazo?: string; passos: { id: string; t: string; feito?: string }[] }
export interface DataImportante { id: string; nome: string; data?: string; quando?: string; link?: string }
export interface MeuExercicio { id: string; p: string; r: string; foto?: string }
export interface Artigo { id: string; grupo: string; titulo: string; autores: string; link: string; nota: string }
export interface Tese { intro: string; pergunta: string; comoLer: string; notas: string; artigos: Artigo[]; checks: { id: string; t: string }[]; colunas: string[]; campos: string[] }

export interface Periodo { ini: string; fim?: string }
export interface DiaCiclo { fluxo?: number; sinais?: string[]; nota?: string }
export interface Evento { id: string; nome: string; data: string; ini?: string; fim?: string; onde?: string }
export interface Simulado { id: string; prova: string; data: string; min: number; comecou: string; fim?: string; /** letra marcada em cada questão */ marcou: string[]; gabarito: string[] }
/** trecho marcado numa aula, apostila ou resolução; "onde" é o endereço da tela */
export interface Grifo { id: string; onde: string; texto: string; data: string; /** o mesmo trecho sem expoentes nem frações, como está na página: serve para achar onde pintar */ bruto?: string }
export interface Duvida { id: string; texto: string; data: string; onde?: string; foto?: string; resolvida?: string; resposta?: string }
/** uma rodada de questões de um tema só */
export interface PraticaAberta { id: string; nome: string; tema: string; qs: string[]; marcou: Record<string, string>; comecou: string; /** minutos combinados; sem isto, sem relógio */ min?: number }
export interface Pratica { id: string; nome: string; tema: string; data: string; min: number; qs: string[]; marcou: Record<string, string>; certas: string[] }
export interface ExercicioMeu { id: string; nome: string; desenho: string; series: number; min: number; max: number; unidade?: 's'; lado?: string; descanso: number; dica: string; alternativa: { nome: string; desenho: string } }

/** uma sessão de cardio: dado de saúde, só sai do aparelho se a pessoa ligar */
export interface Cardio { id: string; tipo: string; data: string; /** segundos em movimento, sem as pausas */ seg: number; km?: number; /** de 1, bem leve, a 5, no limite */ esforco?: number; bpm?: number; bpmMax?: number; nota?: string; /** o plano de que esta sessão faz parte */ plano?: string }
export interface PlanoCardio { id: string; obj: 'folego' | 'intervalos' | 'correr'; semanas: number; vezes: number; tipo: string; desde: string }
export interface CardioAberto { id: string; tipo: string; data: string; corrido: number; /** quando voltou a correr; sem isto está em pausa */ desde?: number; /** minutos combinados */ meta?: number; /** segundos forte e leve, repetidos até o fim */ ritmo?: [number, number]; /** pulso medido no meio do caminho */ bpms?: number[]; plano?: string; /** distância pelo GPS; o caminho não é guardado */ km?: number }

export interface Remedio { id: string; nome: string; dose?: string; horas: string[]; /** 0 = domingo; vazio é todo dia */ dias?: number[]; desde: string; ate?: string; avisar?: boolean }
export interface Refeicao { id: string; data: string; qual: 'cafe' | 'almoco' | 'lanche' | 'jantar' | 'ceia'; texto: string; /** gramas, aproximado */ prot?: number }
/** água, remédios e refeições: dado de saúde, só sai do aparelho se a pessoa ligar */
export interface Bem { /** ml por dia */ agua: Record<string, number>; metaAgua: number; copo: number; lembraAgua?: { ini: string; fim: string; cada: number }; remedios: Remedio[]; /** dia → "remédio hora" → hora em que tomou */ tomados: Record<string, Record<string, string>>; refeicoes: Refeicao[]; metaProt?: number }
export interface Gasto { id: string; data: string; nome: string; valor: number; cat: string; /** repete todo mês */ fixo?: boolean; /** último mês do fixo, "2027-05" */ ate?: string }

export interface Estado {
  v: number
  boasVindas?: string
  config: {
    nome?: string; letraTema?: boolean; menuCurto?: boolean; nomeLuma: string; esconderLuma: boolean; pouco: boolean
    temaModo: 'sistema' | 'horario' | 'lua' | 'fixo'; temaEscuro: string; temaClaro: string; tema: string; meuTema?: MeuTema
    /** o que flutua no fundo: só no céu de Hoje, em todas as telas ou em nenhuma */
    ar: 'ceu' | 'tudo' | 'nada'; sons: boolean; vibra: boolean
    letra: number; roupa: string; /** a Luma não troca de roupa nas datas festivas */ semDatas?: boolean
    noites: number[]; ferias: boolean; inicio: string
    horas: { acordar: string; dormir: string; skincare: string }
    trabalho: { ida: string; entrada: string; almoco: string; volta: string; saida: string; casa: string }
    feriados: boolean; folgas: { data: string; nome: string }[]
    lembretes: { ligado: boolean; manha: boolean; noite: boolean; preparar: boolean; dormir: boolean; hora: string; pendencias: boolean; ciclo: boolean }
    provaIta?: string; /** questões por semana até a prova */ metaQuestoes?: number; planilha?: string; visao?: string
    ordem: string[]
  }
  /** check de vídeo, item de lista, tópico concluído: id → data */
  checks: Record<string, string>
  notas: Record<string, { html: string; fotos: string[] }>
  respostas: Record<string, { texto?: string; ok?: boolean; foto?: string }>
  meusEx: Record<string, MeuExercicio[]>
  /** cartão ou exercício em revisão: passo na escada e dia em que volta */
  revisao: Record<string, { passo: number; vence: string }>
  revistos: Record<string, number>
  erros: Erro[]
  provas: Record<string, { nota?: string; tempo?: string; data?: string; /** a pessoa abriu a resolução antes do simulado */ aberta?: string }>
  /** ler, copiar e responder sem olhar: em que passo está cada questão de prova, como "2024-2/5" */
  metodo: Record<string, { leu?: string; copias?: number; ok?: boolean; vezes?: number; data?: string; /** a conta feita no papel */ foto?: string }>
  ultimaQuestao?: string
  ultimoTopico?: string
  pendencias: Pendencia[]
  listas: Lista[]
  dias: Record<string, { feitos: string[]; corrido?: boolean; largados?: string[] }>
  trocas: { sempre: Record<string, Troca>; semanas: Record<string, Record<string, Troca>> }
  noitesDaSemana: Record<string, number[]>
  /** minutos estudados com o cronômetro */
  tempo: { data: string; min: number; area: 'ita' | 'estudos' | 'facul' }[]
  prontoTreino: { roupa?: string; academia?: string }
  treinos: Treino[]
  treinoAberto?: Treino
  /** treinos por semana, de 1 a 6. `desde` e `era` guardam a troca, para a semana passada não mudar; `minha` usa o plano da pessoa */
  escala: { vezes: number; desde?: string; era?: number; minha?: boolean }
  /** as fichas do plano da pessoa, na ordem; os exercícios moram em minhasFichas */
  planoMeu: { id: string; nome: string }[]
  planoCardio?: PlanoCardio
  cardio: Cardio[]
  cardioAberto?: CardioAberto
  /** minutos de cardio por semana que a pessoa escolheu */
  metaCardio: number
  corpo: { altura?: number; nasceu?: number; meta?: number; pesos: Peso[]; medidas: Medida[]; plano: string }
  materias: Materia[]
  cuidados: Cuidado[]
  tiragens: Tiragem[]; rituais: Ritual[]; kali: string; cartaDoDia: Record<string, { carta: string; virada?: boolean }>
  metas: Meta[]; datas: DataImportante[]
  tese?: Tese
  fichas: Record<string, Record<string, string>>
  matriz: Record<string, string>[]
  artigosMeus: Artigo[]
  /** segundos já vistos de cada vídeo */
  pontos: Record<string, number>
  simulados: Simulado[]
  simuladoAberto?: Simulado
  praticas: Pratica[]
  grifos: Grifo[]
  duvidas: Duvida[]
  /** cartões feitos pela pessoa, por tópico */
  meusCartoes: Record<string, { id: string; f: string; v: string }[]>
  praticaAberta?: PraticaAberta
  /** semana nova de cada módulo do ITA, quando a data da prova muda o plano */
  planoIta: Record<string, string>
  /** fichas de treino mudadas pela pessoa: letra → exercícios na ordem */
  minhasFichas: Record<string, ExercicioMeu[]>
  fechos: Record<string, { bom?: string; mudar?: string }>
  ciclo: { periodos: Periodo[]; dias: Record<string, DiaCiclo> }
  diario: Record<string, { sono?: number; humor?: number }>
  bem: Bem
  /** as páginas do diário, por dia; segue a mesma regra da saúde */
  paginas: Record<string, { texto: string; fotos: string[] }>
  gastos: Gasto[]
  tetoGastos?: number
}
