import { describe, expect, it } from 'vitest'
import { SELOS, desenhoDaRoda, desenhoDoSimbolo, fileteDe } from '../dados/selos'
import { ROUPAS, TEMAS } from '../dados/temas'
import { epocaDe, roupaHoje } from '../lib/epoca'
import { desenhoDoIcone } from '../lib/icone'

describe('selo dos temas', () => {
  it('todo tema tem símbolo só dele, roda, sentido e truque, menos os de alto contraste', () => {
    const com = TEMAS.filter(t => t.pasta !== 'acesso')
    for (const t of com) { expect(SELOS[t.id], t.id).toBeTruthy(); expect(SELOS[t.id].sentido.length, t.id).toBeGreaterThan(12); for (const d of [desenhoDoSimbolo(t.id), desenhoDaRoda(t.id), desenhoDoIcone(t)]) expect(d, t.id).not.toMatch(/undefined|NaN/) }
    expect(new Set(com.map(t => SELOS[t.id].simbolo)).size).toBe(com.length)
    for (const t of TEMAS.filter(x => x.pasta === 'acesso')) expect([SELOS[t.id], fileteDe(t)]).toEqual([undefined, 'none'])
  })
})
describe('roupinha da época', () => {
  it('reconhece datas festivas e estações do Brasil', () => {
    expect(['2026-12-25', '2026-12-31', '2027-01-01', '2027-02-09', '2027-03-28', '2027-06-24', '2026-10-31'].map(d => epocaDe(d).nome)).toEqual(['Natal', 'Virada do ano', 'Virada do ano', 'Carnaval', 'Páscoa', 'Festa junina', 'Dia das Bruxas'])
    expect(['2027-01-20', '2027-04-20', '2027-07-20', '2027-10-10'].map(d => epocaDe(d).nome)).toEqual(['Verão', 'Outono', 'Inverno', 'Primavera'])
  })
  it('a festa troca a roupa do tema, mas nunca a que a pessoa escolheu', () => {
    const nomes = new Set(ROUPAS.map(r => r[0]))
    for (let m = 1; m <= 12; m++) expect(nomes.has(epocaDe(`2027-${String(m).padStart(2, '0')}-15`).roupa)).toBe(true)
    expect(roupaHoje({ roupa: 'tema' }, 'broto', '2026-12-25')).toBe('natal')
    expect(roupaHoje({ roupa: 'tema', semDatas: true }, 'broto', '2026-12-25')).toBe('broto')
    expect(roupaHoje({ roupa: 'tema' }, 'broto', '2027-07-20')).toBe('broto')
    expect(roupaHoje({ roupa: 'epoca' }, 'broto', '2027-07-20')).toBe('cachecol')
    expect(roupaHoje({ roupa: 'gato' }, 'broto', '2026-12-25')).toBe('gato')
  })
})
