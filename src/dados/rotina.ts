import type { Pendencia } from '../lib/tipos'

/** segunda a sexta, igual toda semana */
export const FIXOS = [
  { slug: 'manha', ini: '06:00', fim: '07:10', nome: 'Acordar, me arrumar e café' },
  { slug: 'ida', ini: '07:10', fim: '08:00', nome: 'Fretado' },
  { slug: 'trabalho1', ini: '08:00', fim: '12:00', nome: 'Trabalho' },
  { slug: 'almoco', ini: '12:00', fim: '13:00', nome: 'Almoço' },
  { slug: 'trabalho2', ini: '13:00', fim: '17:00', nome: 'Trabalho' },
  { slug: 'volta', ini: '17:00', fim: '18:00', nome: 'Volta para casa' },
] as const

export const PENDENCIAS: Pendencia[] = [
  { id: 'p-taro', texto: 'Tiragem de tarô para 2027' },
  { id: 'p-rituais', texto: 'Definir e fazer os rituais de Ano Novo', data: '2026-12-31' },
  { id: 'p-progressiva', texto: 'Informar a data da última progressiva' },
  { id: 'p-noites', texto: 'Informar as noites de aula, depois da matrícula' },
  { id: 'p-visao', texto: 'Colocar no app a imagem do vision board e o link da planilha de desejos' },
  { id: 'p-roupa', texto: 'Comprar top e short, quando o salário cair' },
  { id: 'p-academia', texto: 'Escolher a academia' },
  { id: 'p-checkup', texto: 'Fazer um check-up' },
  { id: 'p-nutri', texto: 'Marcar nutricionista, se possível (o posto de saúde também pode encaminhar)' },
]
