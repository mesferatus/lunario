import { expect, test } from 'vitest'
import { novo } from '../lib/estado'
import { abrirProvas, dominada, gabaritoDe, ordemDasProvas, passoDe, proximaQuestao, questoesDe, semOlhar, trancada, type Provas } from '../lib/provas'

const q = (n: number, letra = 'b') => ({ n, tema: 't', topicos: [], letra, pede: 'p', md: 'm', copiar: 'c' })
const ps: Provas = { '2023-1': { url: 'u', matematica: [q(1), q(4, 'd')], ingles: [q(1)] }, '2024-2': { url: 'u', matematica: [q(2)], ingles: [] }, '2025-1': { url: 'u', trava: true, matematica: [q(1)], ingles: [] } }
test('a resolução de um simulado só abre depois de feito, ou com a pessoa mandando', () => {
  const e = novo(); expect(trancada(e, '2024-2', ps['2024-2'])).toBe(false); expect(trancada(e, '2025-1', ps['2025-1'])).toBe(true)
  e.simulados = [{ id: 's', prova: '2025-1', data: '2027-01-04', min: 90, comecou: 'x', fim: 'y', marcou: [], gabarito: [] }]; expect(trancada(e, '2025-1', ps['2025-1'])).toBe(false)
  const f = novo(); f.provas['2025-1'] = { aberta: '2027-01-01' }; expect(trancada(f, '2025-1', ps['2025-1'])).toBe(false)
})
test('a fila segue da prova livre mais nova, pula a trancada e continua de onde parou', () => {
  const e = novo(); expect(ordemDasProvas(ps)).toEqual(['2025-1', '2024-2', '2023-1']); expect(proximaQuestao(e, ps)?.id).toBe('2024-2/2')
  semOlhar(e, '2024-2/2', true, '2027-02-02'); expect(proximaQuestao(e, ps)?.id).toBe('2023-1/1'); e.ultimaQuestao = '2023-1/4'; expect(proximaQuestao(e, ps)?.id).toBe('2023-1/4'); expect(proximaQuestao(e, ps, '2023-1/4')?.id).toBe('2023-1/i1')
  for (const x of questoesDe('2023-1', ps['2023-1'])) semOlhar(e, x.id, true, '2027-02-02'); expect(proximaQuestao(e, ps)).toBeUndefined()
})
test('os três passos, e responder sem olhar entra na revisão', () => {
  const e = novo(), id = '2024-2/2'; expect(passoDe(e, id)).toBe('ler'); e.metodo[id] = { leu: 'x' }; expect(passoDe(e, id)).toBe('copiar'); e.metodo[id].copias = 1; expect(passoDe(e, id)).toBe('sozinho')
  semOlhar(e, id, false, '2027-02-02'); expect(dominada(e, id)).toBe(false); expect(e.revisao[`prova:${id}`]).toEqual({ passo: 0, vence: '2027-02-03' }); semOlhar(e, id, true, '2027-02-03'); expect(dominada(e, id)).toBe(true); expect(e.revisao[`prova:${id}`].passo).toBe(1)
})
test('o gabarito do app cai na posição certa e deixa em branco o que não sabe', async () => {
  expect(gabaritoDe(ps['2023-1'], 5)).toEqual(['B', '', '', 'D', '']); const reais = (await abrirProvas()).default; for (const [id, p] of Object.entries(reais)) expect(gabaritoDe(p, 40).filter(Boolean), id).toHaveLength(p.matematica.length)
})
