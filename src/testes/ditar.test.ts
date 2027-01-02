import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { Fala } from '../lib/nativo'
import { escutar, somar, type Ouvido, type Ouvinte } from '../lib/ditar'

/** um serviço de voz de mentira: o teste diz o que ele ouviu */
function palco(longo: boolean, extra: Partial<Ouvinte> = {}) {
  let f: (x: Fala) => void = () => { /* ainda não abriu */ }; const vistos: Ouvido[] = [], conta = { turnos: 0, cancelou: 0, encerrou: 0 }
  const quem: Ouvinte = { async comecar(g) { conta.turnos++; f = g }, encerrar: () => { conta.encerrou++ }, cancelar: () => { conta.cancelou++ }, ...extra }
  const s = escutar({ longo, dica: 'fale' }, x => vistos.push(x), quem), diz = (que: Fala['que'], texto = '', nivel = 0) => f({ que, texto, nivel })
  return { s, diz, conta, ultimo: () => vistos[vistos.length - 1], solta: () => new Promise<void>(ok => queueMicrotask(() => queueMicrotask(ok))) }
}
describe('ditado', () => {
  beforeEach(() => void vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })); afterEach(() => void vi.useRealTimers())
  it('junta o dito ao que já estava escrito', () => { expect(somar('', 'oi')).toBe('Oi'); expect(somar('Oi ', 'tudo')).toBe('Oi tudo'); expect(somar('Oi', '')).toBe('Oi') })
  it('campo curto: mostra enquanto ouve e termina na primeira frase', () => {
    const p = palco(false); p.diz('pronto'); expect(p.ultimo().estado).toBe('ouvindo'); p.diz('parte', 'ligar para'); expect(p.ultimo().texto).toBe('Ligar para')
    p.diz('texto', 'ligar para a clínica às 14 horas'); expect(p.ultimo()).toMatchObject({ estado: 'fim', texto: 'Ligar para a clínica às 14h' }); expect(p.conta.turnos).toBe(1)
  })
  it('texto longo: segue ouvindo nas pausas e só acaba em Pronto', () => {
    const p = palco(true); p.diz('pronto'); p.diz('texto', 'primeira frase'); expect(p.conta.turnos).toBe(2); p.diz('texto', ''); p.diz('parte', 'segunda'); p.s.pronto(); expect(p.conta.encerrou).toBe(1); expect(p.ultimo().estado).toBe('terminando')
    p.diz('texto', 'segunda frase'); expect(p.ultimo()).toMatchObject({ estado: 'fim', texto: 'Primeira frase segunda frase' })
  })
  it('o serviço que não devolve a última frase não perde o que estava na tela', () => { const p = palco(true); p.diz('pronto'); p.diz('parte', 'só isto'); p.s.pronto(); vi.advanceTimersByTime(2600); expect(p.ultimo()).toMatchObject({ estado: 'fim', texto: 'Só isto' }) })
  it('dois silêncios seguidos encerram sem texto', () => { const p = palco(false); p.diz('pronto'); p.diz('texto'); expect(p.conta.turnos).toBe(2); p.diz('texto'); expect(p.ultimo()).toMatchObject({ estado: 'fim', texto: '' }) })
  it('cada erro é dito pelo nome, e o que já foi falado fica', () => {
    const p = palco(true); p.diz('erro', 'rede'); expect(p.ultimo()).toMatchObject({ estado: 'falha', falha: 'rede' })
    const q = palco(true); q.diz('texto', 'guarde isto'); q.diz('erro', 'rede'); expect(q.ultimo()).toMatchObject({ estado: 'fim', texto: 'Guarde isto' })
  })
  it('microfone negado', async () => { const p = palco(false, { comecar: () => Promise.reject(new Error('negado')) }); await p.solta(); expect(p.ultimo()).toMatchObject({ estado: 'falha', falha: 'negado' }) })
  it('sem serviço dentro do app, usa a janela do Android', async () => {
    const p = palco(false, { janela: async () => 'veio da janela' }); p.diz('erro', 'servico'); await p.solta(); expect(p.ultimo()).toMatchObject({ estado: 'fim', texto: 'Veio da janela' })
    const q = palco(false, { janela: async () => '' }); q.diz('erro', 'servico'); await q.solta(); expect(q.ultimo()).toMatchObject({ estado: 'falha', falha: 'servico' })
  })
  it('sair do app no meio guarda o que foi dito', () => { const p = palco(true); p.diz('parte', 'meia frase'); p.diz('saiu'); expect(p.ultimo()).toMatchObject({ estado: 'fim', texto: 'Meia frase' }); const n = p.conta.turnos; p.diz('texto', 'tarde demais'); expect(p.conta.turnos).toBe(n) })
})
