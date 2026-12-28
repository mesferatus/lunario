import type { MeuTema } from '../dados/temas'
export type TipoBloco = 'fixo' | 'aula' | 'treino' | 'leve' | 'ita' | 'estudos' | 'facul' | 'livre' | 'cuidado' | 'casa' | 'espirito' | 'pausa'
export interface Bloco { id: string; dia: number; ini: string; fim: string; nome: string; tipo: TipoBloco; /** tem check */ marca?: boolean; /** pode mudar de lugar */ solto?: boolean; opcional?: boolean; mudou?: boolean }
export interface Troca { dia?: number; ini?: string; fim?: string; cancelado?: boolean }

export interface Pendencia { id: string; texto: string; data?: string; hora?: string; feita?: string; largada?: string; de?: string }
export type Motivo = 'teoria' | 'conta' | 'leitura' | 'tempo'
export interface Erro { id: string; questao: string; tema: string; motivo: Motivo; resolucao: string; foto?: string; criado: string; volta?: string; refeito?: string; origem?: string }
export interface Serie { carga?: number; reps?: number; ok?: boolean }
export interface Treino { id: string; letra: string; data: string; fim?: string; curto?: boolean; ex: Record<string, { nome: string; series: Serie[] }> }
export interface Peso { data: string; kg: number }
export interface Medida { data: string; cintura?: number; quadril?: number; coxa?: number; foto?: string }
export interface Prazo { id: string; nome: string; data: string; tipo: 'prova' | 'trabalho'; feito?: string; nota?: string }
export interface Materia { id: string; nome: string; dia?: number; hora?: string; local?: string; faltas: number; limiteFaltas?: number; prazos: Prazo[] }
export interface Cuidado { id: string; nome: string; cada: number | null; unidade: 'dias' | 'meses'; ultima?: string; fds?: boolean; grupo: 'casa' | 'corpo' }
export interface Tiragem { id: string; data: string; pergunta: string; cartas: string[]; leitura: string }
export interface Ritual { id: string; nome: string; quando?: string; feito?: string }
export interface Meta { id: string; nome: string; nota?: string; passos: { id: string; t: string; feito?: string }[] }
export interface DataImportante { id: string; nome: string; data?: string; quando?: string; link?: string }
export interface MeuExercicio { id: string; p: string; r: string; foto?: string }
export interface Artigo { id: string; grupo: string; titulo: string; autores: string; link: string; nota: string }
export interface Tese { intro: string; pergunta: string; comoLer: string; notas: string; artigos: Artigo[]; checks: { id: string; t: string }[]; colunas: string[]; campos: string[] }

export interface Estado {
  v: number
  boasVindas?: string
  config: {
    nomeLuma: string; esconderLuma: boolean; pouco: boolean
    temaModo: 'sistema' | 'horario' | 'lua' | 'fixo'; temaEscuro: string; temaClaro: string; tema: string; meuTema?: MeuTema
    /** o que flutua no fundo: só no céu de Hoje, em todas as telas ou em nenhuma */
    ar: 'ceu' | 'tudo' | 'nada'; sons: boolean; vibra: boolean
    letra: number; roupa: string
    noites: number[]; ferias: boolean; inicio: string
    horas: { acordar: string; dormir: string; skincare: string }
    lembretes: { ligado: boolean; manha: boolean; noite: boolean; preparar: boolean; dormir: boolean }
    provaIta?: string; planilha?: string; visao?: string
    ordem: string[]
  }
  /** check de vídeo, item de lista, tópico concluído: id → data */
  checks: Record<string, string>
  notas: Record<string, { html: string; fotos: string[] }>
  respostas: Record<string, { texto?: string; ok?: boolean }>
  meusEx: Record<string, MeuExercicio[]>
  /** cartão ou exercício em revisão: passo na escada e dia em que volta */
  revisao: Record<string, { passo: number; vence: string }>
  revistos: Record<string, number>
  erros: Erro[]
  provas: Record<string, { nota?: string; tempo?: string; data?: string }>
  ultimoTopico?: string
  pendencias: Pendencia[]
  dias: Record<string, { feitos: string[]; corrido?: boolean; largados?: string[] }>
  trocas: { sempre: Record<string, Troca>; semanas: Record<string, Record<string, Troca>> }
  noitesDaSemana: Record<string, number[]>
  /** minutos estudados com o cronômetro */
  tempo: { data: string; min: number; area: 'ita' | 'estudos' | 'facul' }[]
  prontoTreino: { roupa?: string; academia?: string }
  treinos: Treino[]
  treinoAberto?: Treino
  corpo: { altura?: number; meta?: number; pesos: Peso[]; medidas: Medida[]; plano: string }
  materias: Materia[]
  cuidados: Cuidado[]
  tiragens: Tiragem[]; rituais: Ritual[]; kali: string; cartaDoDia: Record<string, { carta: string; virada?: boolean }>
  metas: Meta[]; datas: DataImportante[]
  tese?: Tese
  fichas: Record<string, Record<string, string>>
  matriz: Record<string, string>[]
  artigosMeus: Artigo[]
}
