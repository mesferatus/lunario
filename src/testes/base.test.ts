import { expect, test } from 'vitest'
import { ARES, CENAS, DA_LUA, MEU, montar, MOTIVOS, PASTAS, ROUPAS, TEMAS } from '../dados/temas'
import { DATAS, METAS } from '../dados/metas'
import { CARTAS } from '../dados/taro'
import { planejar } from '../lib/avisos'
import { novo, normalizar } from '../lib/estado'
import { entender } from '../lib/frase'
import { contraste, temaAtual } from '../lib/tema'
import { generateKeyPairSync, sign } from 'node:crypto'
import { lerAnuncio, nomeDa, numeroDa } from '../lib/versao'
import { diasDoWidget } from '../lib/widget'

test('todos os temas têm contraste de leitura', () => {
  for (const { id, cor: c } of TEMAS) { for (const f of [c.fundo, c.papel, c.papel2]) { expect(contraste(c.tinta, f), `${id} tinta`).toBeGreaterThan(7); expect(contraste(c.tinta2, f), `${id} tinta2`).toBeGreaterThan(4.5) } for (const f of [c.fundo, c.papel]) expect(contraste(c.acento, f), `${id} acento`).toBeGreaterThan(4.5); expect(contraste(c.sobre, c.acento), `${id} botão`).toBeGreaterThan(4.5) }
})
test('cada tema tem pasta, cenário, desenho, ar e roupa que existem', () => {
  const tem = (xs: [string, string][], id?: string) => xs.some(x => x[0] === id)
  for (const t of TEMAS) expect([tem(PASTAS, t.pasta), tem(CENAS, t.cena), tem(MOTIVOS, t.motivo), tem(ARES, t.ar), tem(ROUPAS, t.roupa)], t.id).toEqual(Array(5).fill(true))
  expect(new Set(TEMAS.map(t => t.id)).size).toBe(TEMAS.length); for (const [p] of PASTAS) expect(TEMAS.some(t => t.pasta === p), p).toBe(true); for (const id of DA_LUA) expect(TEMAS.some(t => t.id === id), id).toBe(true)
})
test('o tema segue o aparelho, o horário, a lua ou fica fixo', () => {
  const c = novo().config, dia = new Date(2027, 1, 2, 10), noite = new Date(2027, 1, 2, 21), com = (temaModo: typeof c.temaModo, claro: boolean, h: Date) => temaAtual({ ...c, temaModo, tema: 'gatopreto' }, claro, h).id
  expect(com('sistema', true, noite)).toBe(c.temaClaro); expect(com('sistema', false, dia)).toBe(c.temaEscuro); expect(com('horario', false, dia)).toBe(c.temaClaro); expect(com('horario', true, noite)).toBe(c.temaEscuro); expect(com('fixo', true, dia)).toBe('gatopreto'); expect(com('lua', true, new Date(2027, 0, 22, 12))).toBe('luacheia')
})
test('no "Meu tema" qualquer cor escolhida continua legível', () => {
  for (const [fundo, tinta, acento] of [['#ffffff', '#ffffff', '#ffff00'], ['#000000', '#000000', '#111111'], ['#808080', '#888888', '#7f7f7f'], ['#ff0000', '#00ff00', '#ff0000']]) { const { cor: c } = montar({ ...MEU, fundo, tinta, acento }); expect(contraste(c.tinta, c.fundo), fundo).toBeGreaterThan(4.5); expect(contraste(c.tinta2, c.papel), fundo).toBeGreaterThan(4.5); expect(contraste(c.acento, c.fundo), fundo).toBeGreaterThan(4.5); expect(contraste(c.sobre, c.acento), fundo).toBeGreaterThan(4.5) }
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
test('a versão vira número e volta', () => { for (const v of ['0.1.0', '0.10.2', '2.0.13']) expect(nomeDa(numeroDa(v))).toBe(v); expect(numeroDa('0.10.0')).toBeGreaterThan(numeroDa('0.9.9')) })
test('só aceita pacote assinado com a nossa chave e com caminhos seguros', async () => {
  const par = () => generateKeyPairSync('ec', { namedCurve: 'prime256v1' }), { privateKey, publicKey } = par(), pub = publicKey.export({ type: 'spki', format: 'der' }).toString('base64'), h = 'a'.repeat(64)
  const anuncio = (p: unknown, k = privateKey) => { const dados = JSON.stringify(p); return JSON.stringify({ dados, ass: sign('sha256', Buffer.from(dados), { key: k, dsaEncoding: 'ieee-p1363' }).toString('base64') }) }
  const bom = { v: 2000, nativo: 2000, arquivos: [{ n: 'index.html', h }, { n: 'assets/a-1.js', h }] }
  expect(await lerAnuncio(anuncio(bom), pub)).toEqual(bom); expect(await lerAnuncio(anuncio(bom))).toBeNull(); expect(await lerAnuncio(anuncio(bom, par().privateKey), pub)).toBeNull(); expect(await lerAnuncio(anuncio(bom).replace('2000', '3000'), pub)).toBeNull(); expect(await lerAnuncio('<html>', pub)).toBeNull()
  for (const n of ['../fora.js', '/etc/x', 'a/../../b', 'a//b', '.oculto']) expect(await lerAnuncio(anuncio({ ...bom, arquivos: [...bom.arquivos, { n, h }] }), pub), n).toBeNull()
})
test('widget tem os próximos 7 dias', () => { const w = diasDoWidget(novo(), '2027-02-01'); expect(Object.keys(w)).toHaveLength(7); expect(w['2027-02-01'].linhas).toContain('19h  ITA') })
test('78 cartas e datas do pedido', () => { expect(new Set(CARTAS.map(c => c.nome)).size).toBe(78); expect(DATAS.find(d => d.id === 'd-matricula')?.data).toBe('2027-01-04') })
