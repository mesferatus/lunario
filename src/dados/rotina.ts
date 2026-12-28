import type { Pendencia } from '../lib/tipos'

/** os horários que a pessoa pode mudar em Ajustes */
export const TRABALHO = { ida: '07:10', entrada: '08:00', almoco: '12:00', volta: '13:00', saida: '17:00', casa: '18:00' }
/** segunda a sexta, igual toda semana */
export const fixosDe = (t = TRABALHO) => [
  { slug: 'manha', ini: '06:00', fim: t.ida, nome: 'Acordar, me arrumar e café' },
  { slug: 'ida', ini: t.ida, fim: t.entrada, nome: 'Fretado' },
  { slug: 'trabalho1', ini: t.entrada, fim: t.almoco, nome: 'Trabalho' },
  { slug: 'almoco', ini: t.almoco, fim: t.volta, nome: 'Almoço' },
  { slug: 'trabalho2', ini: t.volta, fim: t.saida, nome: 'Trabalho' },
  { slug: 'volta', ini: t.saida, fim: t.casa, nome: 'Volta para casa' },
]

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
