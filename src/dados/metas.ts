import type { DataImportante, Meta } from '../lib/tipos'

const passos = (id: string, ...ts: string[]) => ts.map((t, i) => ({ id: `${id}-${i}`, t }))
export const METAS: Meta[] = [
  { id: 'm-ita', nome: 'Entrar no mestrado do ITA', passos: passos('m-ita', 'Diagnóstico', 'Estudo', 'Proposta com o orientador', 'Edital', 'Inscrição', 'Prova') },
  { id: 'm-facul', nome: 'Concluir as 3 matérias da faculdade', passos: passos('m-facul', 'Matrícula', 'Aulas', 'Aprovação') },
  { id: 'm-univesp', nome: 'Prestar o vestibular da Univesp para IA', passos: passos('m-univesp', 'Acompanhar as datas', 'Inscrição', 'Prova') },
  { id: 'm-corpo', nome: 'Voltar a treinar e cuidar do corpo', passos: passos('m-corpo', 'Roupas', 'Academia', 'Primeiro mês', 'Constância') },
  { id: 'm-moto', nome: 'Comprar a moto elétrica', nota: 'O dinheiro fica na Algibeira. Aqui, só os passos.', passos: passos('m-moto', 'Pesquisar modelos', 'Pesquisar regras e custos', 'Comprar') },
  { id: 'm-espirito', nome: 'Voltar à espiritualidade', passos: passos('m-espirito', 'Estudar tarô', 'Conhecer mais sobre Kali') },
]
export const DATAS: DataImportante[] = [
  { id: 'd-anonovo', nome: 'Rituais de Ano Novo', data: '2026-12-31' },
  { id: 'd-matricula', nome: 'Abre a matrícula das 3 matérias', data: '2027-01-04' },
  { id: 'd-diagnostico', nome: 'Prova diagnóstica do ITA', data: '2027-01-09', quando: 'na semana de 04/01' },
  { id: 'd-univesp', nome: 'Acompanhar o vestibular da Univesp para IA', quando: 'fevereiro e março, a confirmar. Em 2026, as inscrições terminaram em 11 de março', link: 'https://vestibular.univesp.br' },
  { id: 'd-ita-insc', nome: 'Inscrição do mestrado do ITA', quando: 'abril, a confirmar no edital' },
  { id: 'd-ita-prova', nome: 'Prova do ITA', quando: 'abril ou maio, a confirmar' },
]
