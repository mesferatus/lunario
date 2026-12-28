import { describe, expect, test } from 'vitest'
import { lerAgenda, enderecoValido } from '../lib/agenda'
import { planejar } from '../lib/avisos'
import { hoje, ler, mais } from '../lib/datas'
import { alternarDia, arrumar, comecou, lerDatas, resumir, terminou, tipoDoDiaCiclo } from '../lib/ciclo'
import { novo, normalizar } from '../lib/estado'
import { notasDaMateria } from '../lib/faculdade'
import { feriados, pascoa } from '../lib/feriados'
import { entender } from '../lib/frase'
import { comMinhaSaude, fotosDe, juntar, semSaude } from '../lib/juntar'
import { alternar, falaRepete, proximaData } from '../lib/pendencias'
import { diaDe, semanaDe, tipoDoDia } from '../lib/rotina'
import type { Estado } from '../lib/tipos'

const H = '2027-02-02' // terça
let n = 0; const id = () => `n${++n}`
describe('pendências', () => {
  const h = new Date(2027, 1, 2)
  test.each([
    ['tirar o lixo toda segunda 20h', 'tirar o lixo', '2027-02-08', '20:00', 'toda semana: segunda'], ['beber água todo dia', 'beber água', H, undefined, 'todo dia'], ['terapia toda terça e quinta às 18h', 'terapia', H, '18:00', 'toda semana: terça e quinta'],
    ['regar as plantas a cada 3 dias', 'regar as plantas', H, undefined, 'a cada 3 dias'], ['pagar o cartão todo mês dia 10/02', 'pagar o cartão', '2027-02-10', undefined, 'todo mês'], ['marmita dias úteis', 'marmita', H, undefined, 'de segunda a sexta'],
  ])('entende "%s"', (frase, texto, data, hora, fala) => { const x = entender(frase, h); expect([x.texto, x.data, x.hora, falaRepete(x.repete!)]).toEqual([texto, data, hora, fala]) })
  test('sem repetição, nada muda', () => { expect(entender('todo mundo na festa sexta', h)).toEqual({ texto: 'todo mundo na festa', data: '2027-02-05', hora: undefined }) })
  test('a próxima data cai sempre depois de hoje', () => {
    expect(proximaData({ cada: 1, unidade: 'semana', dias: [1, 4] }, '2027-02-01', H)).toBe('2027-02-04'); expect(proximaData({ cada: 2, unidade: 'semana', dias: [1] }, '2027-02-01', H)).toBe('2027-02-15')
    expect(proximaData({ cada: 1, unidade: 'mes' }, '2027-01-31', H)).toBe('2027-02-28'); expect(proximaData({ cada: 1, unidade: 'dia' }, '2027-01-10', H)).toBe('2027-02-03')
  })
  test('concluir cria a próxima uma vez; desmarcar tira', () => {
    const e = novo(); e.pendencias = [{ id: 'a', texto: 'x', data: H, hora: '08:00', repete: { cada: 1, unidade: 'dia' }, sub: [{ id: 's', t: 'parte', feito: H }] }]
    alternar(e, 'a', H, id); expect(e.pendencias).toHaveLength(2); expect(e.pendencias[1]).toMatchObject({ data: '2027-02-03', hora: '08:00', sub: [{ id: 's', t: 'parte' }] }); expect(e.pendencias[1].sub![0].feito).toBeUndefined()
    alternar(e, 'a', H, id); expect(e.pendencias).toHaveLength(1); expect(e.pendencias[0].feita).toBeUndefined()
  })
})
describe('feriados', () => {
  test('Páscoa e feriados móveis de 2027', () => { expect(pascoa(2027)).toBe('2027-03-28'); expect(pascoa(2026)).toBe('2026-04-05'); expect(feriados(2027).filter(f => ['Sexta-feira Santa', 'Corpus Christi'].includes(f.nome)).map(f => f.data)).toEqual(['2027-03-26', '2027-05-27']) })
  test('feriado tira o trabalho e mantém o resto; desligado, volta', () => {
    const e = novo(), d = '2027-04-21'; expect(diaDe(e, d).some(b => b.tipo === 'fixo')).toBe(false); expect(diaDe(e, d).some(b => b.marca)).toBe(true); expect(tipoDoDia(e, d)).toBe('Tiradentes')
    e.config.feriados = false; expect(diaDe(e, d).some(b => b.tipo === 'fixo')).toBe(true); e.config.folgas = [{ data: d, nome: 'Folga' }]; expect(tipoDoDia(e, d)).toBe('Folga')
  })
  test('horário de trabalho mudado aparece na semana', () => { const e = novo(); e.config.trabalho.ida = '06:40'; expect(semanaDe(e, H).find(b => b.id === '2:ida')?.ini).toBe('06:40') })
})
describe('ciclo', () => {
  const ps = [['2026-11-03', '2026-11-07'], ['2026-12-01', '2026-12-05'], ['2026-12-31', '2027-01-04'], ['2027-01-28', '2027-02-01']].map(([ini, fim]) => ({ ini, fim }))
  test('média, próxima data e faixa', () => { expect(resumir(ps, H)).toMatchObject({ dias: 29, dura: 5, de: 28, ate: 30, proximo: '2027-02-26', cedo: '2027-02-25', tarde: '2027-02-27', diaDoCiclo: 6, atraso: 0, usados: 3 }) })
  test('sem dados não inventa previsão', () => { expect(resumir([], H).proximo).toBeUndefined() })
  test('dias do calendário', () => { const r = resumir(ps, H); expect(['2027-02-01', '2027-02-26', '2027-02-10', '2027-02-04'].map(d => tipoDoDiaCiclo(ps, r, d, H))).toEqual(['menstruou', 'previsto', 'fertil', null]) })
  test('começar, terminar e tocar no calendário', () => {
    const e = novo(); comecou(e, '2027-01-28'); terminou(e, '2027-02-01'); expect(e.ciclo.periodos).toEqual([{ ini: '2027-01-28', fim: '2027-02-01' }])
    alternarDia(e, '2027-02-02'); expect(e.ciclo.periodos[0].fim).toBe('2027-02-02'); alternarDia(e, '2027-01-31'); expect(e.ciclo.periodos[0].fim).toBe('2027-01-30'); alternarDia(e, '2026-12-30'); expect(e.ciclo.periodos).toHaveLength(2); alternarDia(e, '2026-12-30'); expect(e.ciclo.periodos).toHaveLength(1)
  })
  test('lê vários jeitos de escrever as datas', () => {
    const t = '2026\n03/11 - 07/11\n01/12/2026 a 05/12/2026\n2026-12-31, 5 dias\n28 de janeiro de 2027 (5 dias)\nmédia 29 dias\nNov 3, 2025 - Nov 8, 2025', r = lerDatas(t, H)
    expect(r.periodos).toEqual([{ ini: '2025-11-03', fim: '2025-11-08' }, ...ps]); expect(r.ignoradas).toEqual(['média 29 dias'])
  })
  test('sem ano, usa o passado; virada de ano fecha certo', () => { expect(lerDatas('03/11\n30/12 a 03/01', H).periodos).toEqual([{ ini: '2026-11-03' }, { ini: '2026-12-30', fim: '2027-01-03' }]) })
  test('períodos encostados viram um só', () => { expect(arrumar([{ ini: '2027-01-03' }, { ini: '2027-01-01', fim: '2027-01-02' }, { ini: '2027-01-01' }])).toEqual([{ ini: '2027-01-01', fim: '2027-01-03' }]) })
})
describe('agenda', () => {
  const ics = (x: string) => `BEGIN:VCALENDAR\r\n${x.split('|').map(e => `BEGIN:VEVENT\r\n${e.trim().replace(/ ~ /g, '\r\n')}\r\nEND:VEVENT`).join('\r\n')}\r\nEND:VCALENDAR`
  test('evento simples, dia inteiro, texto com vírgula e linha dobrada', () => {
    const r = lerAgenda(ics('UID:1 ~ DTSTART:20270203T140000 ~ DTEND:20270203T150000 ~ SUMMARY:Dentista\\, revi\r\n são ~ LOCATION:Centro | UID:2 ~ DTSTART;VALUE=DATE:20270205 ~ DTEND;VALUE=DATE:20270207 ~ SUMMARY:Viagem'), H)
    expect(r.map(x => [x.data, x.ini, x.nome, x.onde])).toEqual([['2027-02-03', '14:00', 'Dentista, revisão', 'Centro'], ['2027-02-05', undefined, 'Viagem', undefined], ['2027-02-06', undefined, 'Viagem', undefined]])
  })
  test('repete toda semana, com um dia pulado e outro remarcado', () => {
    const r = lerAgenda(ics('UID:3 ~ DTSTART:20270104T100000 ~ DTEND:20270104T110000 ~ RRULE:FREQ=WEEKLY;BYDAY=MO,WE;UNTIL=20270217T235959 ~ EXDATE:20270208T100000 ~ SUMMARY:Reunião | UID:3 ~ RECURRENCE-ID:20270210T100000 ~ DTSTART:20270211T160000 ~ DTEND:20270211T170000 ~ SUMMARY:Reunião'), H)
    expect(r.map(x => `${x.data} ${x.ini}`)).toEqual(['2027-02-03 10:00', '2027-02-11 16:00', '2027-02-15 10:00', '2027-02-17 10:00'])
  })
  test('mensal na segunda terça, COUNT e cancelado', () => { expect(lerAgenda(ics('UID:4 ~ DTSTART:20270112T090000 ~ RRULE:FREQ=MONTHLY;BYDAY=2TU;COUNT=2 ~ SUMMARY:M | UID:5 ~ DTSTART:20270204T090000 ~ STATUS:CANCELLED ~ SUMMARY:C'), H).map(x => x.data)).toEqual(['2027-02-09']) })
  test('fuso de outro lugar vira a hora daqui', () => { const u = new Date(Date.UTC(2027, 1, 3, 15)), r = lerAgenda(ics('UID:6 ~ DTSTART;TZID=America/Sao_Paulo:20270203T120000 ~ SUMMARY:F'), H); expect(r[0].ini).toBe(`${String(u.getHours()).padStart(2, '0')}:00`) })
  test('só o endereço do Google, e recusa página comum', () => { expect(enderecoValido('https://calendar.google.com/calendar/ical/x%40gmail.com/private-1/basic.ics')).toBe(true); expect(enderecoValido('https://exemplo.com/a.ics')).toBe(false); expect(() => lerAgenda('<html>', H)).toThrow() })
})
describe('juntar celular e PC', () => {
  const base = () => { const e = novo(); e.pendencias = [{ id: 'a', texto: 'a' }, { id: 'b', texto: 'b' }]; return e }, J = (b: Estado, m: Estado, o: Estado) => juntar(b, m, o) as Estado
  test('o que cada um mudou aparece nos dois', () => {
    const b = base(), m = base(), o = base(); m.pendencias[0].feita = H; m.pendencias.push({ id: 'c', texto: 'c' }); o.pendencias.push({ id: 'd', texto: 'd' }); o.pendencias.splice(1, 1); o.checks.x = H; m.config.tema = 'aurora'; m.dias[H] = { feitos: ['2:ita'] }; o.dias[H] = { feitos: ['2:skincare'] }
    const r = J(b, m, o); expect(r.pendencias.map(p => p.id + (p.feita ? '!' : ''))).toEqual(['a!', 'c', 'd']); expect(r.checks.x).toBe(H); expect(r.config.tema).toBe('aurora'); expect(r.dias[H].feitos.sort()).toEqual(['2:ita', '2:skincare'])
    expect(J(b, o, m).pendencias.map(p => p.id).sort()).toEqual(['a', 'c', 'd'])
  })
  test('juntar de novo não muda nada, e editar vence apagar', () => { const b = base(), m = base(), o = base(); m.pendencias[0].texto = 'novo'; o.pendencias.shift(); const r = J(b, m, o); expect(r.pendencias.map(p => p.texto)).toEqual(['novo', 'b']); expect(J(r, r, r)).toEqual(r); expect(J(b, r, m)).toEqual(r) })
  test('sem base comum, soma os dois', () => { const m = novo(), o = novo(); m.erros.push({ id: 'e1' } as never); o.erros.push({ id: 'e2' } as never); expect((juntar(undefined, m, o) as Estado).erros).toHaveLength(2) })
  test('dados de saúde só vão se a pessoa ligar', () => {
    const e = novo(); e.corpo.altura = 100; e.ciclo.periodos = [{ ini: H }]; e.diario[H] = { humor: 3 }; e.notas.plano = { html: 'x', fotos: ['f1'] }; e.treinos = [{ id: 't', letra: 'A', data: H, ex: {}, sentiu: { onde: 'geral', quanto: 1 } }]; e.corpo.medidas = [{ data: H, foto: 'f2' }]; e.erros.push({ id: 'z', foto: 'f3' } as never)
    const s = semSaude(e); expect(JSON.stringify(s)).not.toMatch(/altura|periodos|humor|"plano"|sentiu/); expect(fotosDe(s)).toEqual(['f3']); expect(fotosDe(e).sort()).toEqual(['f1', 'f2', 'f3']); expect(comMinhaSaude(normalizar(s), e)).toEqual(e)
  })
})
test('nota que falta para passar', () => { const p = (valor?: number, peso?: number) => ({ id: id(), nome: '', data: H, tipo: 'prova' as const, valor, peso }), m = { id: 'm', nome: '', faltas: 0, prazos: [p(5, 4), p(undefined, 6)] }; expect(notasDaMateria(m)).toMatchObject({ media: 5, faltam: 1 }); expect(notasDaMateria(m)!.precisa).toBeCloseTo(6.667, 2); expect(notasDaMateria({ ...m, prazos: [p()] })).toBeNull() })

test('pendência com hora, horário marcado e ciclo viram aviso; o do ciclo não diz o assunto', () => {
  const e = novo(), h = hoje(), agora = ler(h); e.config.lembretes = { ...e.config.lembretes, ligado: true, manha: false, noite: false, preparar: false, dormir: false }
  e.pendencias = [{ id: 'a', texto: 'Ligar', data: mais(h, 1), hora: '14:00', avisar: 10 }, { id: 'b', texto: 'Sem aviso', data: mais(h, 1), hora: '15:00', avisar: -1 }, { id: 'c', texto: 'Feita', data: mais(h, 1), hora: '16:00', feita: h }]
  e.cuidados[0].marcado = { data: mais(h, 2), hora: '10:00' }; e.ciclo.periodos = [{ ini: mais(h, -20) }]
  const xs = planejar(e, agora); expect(xs.map(x => x.titulo)).toEqual(['Ligar', e.cuidados[0].nome, `Um recado da ${e.config.nomeLuma}`])
  expect([xs[0].quando.getHours(), xs[0].quando.getMinutes(), xs[1].quando.getHours()]).toEqual([13, 50, 9]); expect(xs[2].texto).not.toMatch(/ciclo|menstru/i); expect(new Set(xs.map(x => x.id)).size).toBe(3)
})
