import { expect, test } from 'vitest'
import { TEMAS } from '../dados/temas'
import { DATAS, METAS } from '../dados/metas'
import { CARTAS } from '../dados/taro'
import { planejar } from '../lib/avisos'
import { novo, normalizar } from '../lib/estado'
import { entender } from '../lib/frase'
import { contraste } from '../lib/tema'
import { temVersaoNova } from '../lib/versao'
import { diasDoWidget } from '../lib/widget'

test('todos os temas têm contraste de leitura', () => {
  for (const { id, cor: c } of TEMAS) { for (const f of [c.fundo, c.papel, c.papel2]) { expect(contraste(c.tinta, f), `${id} tinta`).toBeGreaterThan(7); expect(contraste(c.tinta2, f), `${id} tinta2`).toBeGreaterThan(4.5) } for (const f of [c.fundo, c.papel]) expect(contraste(c.acento, f), `${id} acento`).toBeGreaterThan(4.5); expect(contraste(c.sobre, c.acento), `${id} botão`).toBeGreaterThan(4.5) }
})
test('atualizar completa o que falta e não apaga nada', () => {
  const antigo = { v: 1, checks: { 'topico:ita-1.1': '2027-01-10' }, notas: { x: { html: 'oi', fotos: [] } }, config: { nomeLuma: 'Lua' }, pendencias: [], campoDoFuturo: { a: 1 } }, e = normalizar(antigo)
  expect(e.checks).toEqual(antigo.checks); expect(e.notas).toEqual(antigo.notas); expect(e.config.nomeLuma).toBe('Lua'); expect(e.config.temaEscuro).toBe('bosque'); expect(e.pendencias).toEqual([]); expect((e as unknown as typeof antigo).campoDoFuturo).toEqual({ a: 1 }); expect(e.metas.length).toBe(METAS.length)
})
test('entende dia e hora no texto', () => {
  const h = new Date(2027, 1, 2) // terça
  expect(entender('Ligar para a clínica sexta 14h', h)).toMatchObject({ texto: 'Ligar para a clínica', data: '2027-02-05', hora: '14:00' }); expect(entender('comprar pão amanhã', h)).toMatchObject({ data: '2027-02-03' }); expect(entender('estudar capítulo 3', h).data).toBeUndefined(); expect(entender('consulta 15/03 às 9h30', h)).toMatchObject({ data: '2027-03-15', hora: '09:30' })
})
test('no máximo 4 lembretes por dia, todos desligáveis', () => {
  const e = novo(), agora = new Date(2027, 1, 1, 5); e.config.lembretes.ligado = true; e.config.inicio = '2020-01-06'
  const xs = planejar(e, agora), porDia = Object.values(xs.reduce<Record<string, number>>((s, x) => { const d = x.quando.toDateString(); s[d] = (s[d] ?? 0) + 1; return s }, {}))
  expect(Math.max(0, ...porDia)).toBeLessThanOrEqual(4); expect(new Set(xs.map(x => x.id)).size).toBe(xs.length); e.config.lembretes.ligado = false; expect(planejar(e, agora)).toEqual([])
})
test('versões se comparam por número', () => { expect(temVersaoNova('v0.1.10', '0.1.9')).toBe(true); expect(temVersaoNova('v0.1.9', '0.1.9')).toBe(false); expect(temVersaoNova('v0.2.0', '0.10.0')).toBe(false) })
test('widget tem os próximos 7 dias', () => { const w = diasDoWidget(novo(), '2027-02-01'); expect(Object.keys(w)).toHaveLength(7); expect(w['2027-02-01'].linhas).toContain('19h  ITA') })
test('78 cartas e datas do pedido', () => { expect(new Set(CARTAS.map(c => c.nome)).size).toBe(78); expect(DATAS.find(d => d.id === 'd-matricula')?.data).toBe('2027-01-04') })
