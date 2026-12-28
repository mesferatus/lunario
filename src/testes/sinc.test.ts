import { createRequire } from 'node:module'
import net from 'node:net'
import { describe, expect, test } from 'vitest'
import { normalizar, novo } from '../lib/estado'
import { abrir, atender, codigoDe, fechar, idDe, lerCodigo, sincronizar, type Base, type Casa } from '../lib/sinc'
import type { Estado } from '../lib/tipos'

interface Servico { porta: number; desligar(): void }
const { ligar } = createRequire(import.meta.url)('../../pc/rede.cjs') as { ligar(o: { id: Uint8Array; porta?: number; responder(d: Uint8Array, c: Uint8Array): Promise<Uint8Array | null> }): Promise<Servico> }
const chave = Uint8Array.from({ length: 16 }, (_, i) => i * 7), copia = <T,>(x: T): T => JSON.parse(JSON.stringify(x)) as T, FOTO = 'data:image/png;base64,AAAA'
/** um aparelho de mentira, com estado, fotos e a última versão em comum */
function aparelho(muda: (e: Estado) => void, saude = false) {
  const a = { e: normalizar(novo()), bases: [] as Base[], fotos: new Map<string, string>(), saude, casa: (): Casa => ({ saude: a.saude, bases: a.bases, ler: () => a.e, trocar: x => { a.e = copia(x); return Promise.resolve() }, guardarBases: b => { a.bases = copia(b); return Promise.resolve() }, foto: k => Promise.resolve(a.fotos.get(k)), guardarFoto: (k, v) => { a.fotos.set(k, v); return Promise.resolve() } }) }
  muda(a.e); return a
}
type Ap = ReturnType<typeof aparelho>
const direto = (cel: Ap, pc: Ap) => sincronizar(cel.casa(), async p => copia(await atender(pc.casa(), copia(p))))
const pend = (id: string, texto = id) => ({ id, texto })

test('o código de pareamento vai e volta, e um erro de digitação não passa', () => {
  const c = codigoDe({ chave, ip: '192.168.0.23', porta: 47815 }); expect(lerCodigo(c.toLowerCase().replace(/-/g, ' '))).toEqual({ chave, ip: '192.168.0.23', porta: 47815 })
  expect(lerCodigo(c.slice(0, -1))).toBeNull(); expect(lerCodigo((c[0] === '7' ? '8' : '7') + c.slice(1))).toBeNull()
})
test('só abre com a chave certa, no lado certo e na conversa certa', async () => {
  const d = new Uint8Array(16).fill(3), b = await fechar(chave, 'pedido', d, { a: 'é' }); expect(await abrir(chave, 'pedido', d, b)).toEqual({ a: 'é' })
  await expect(abrir(chave, 'resposta', d, b)).rejects.toThrow(); await expect(abrir(chave, 'pedido', new Uint8Array(16), b)).rejects.toThrow(); await expect(abrir(new Uint8Array(16), 'pedido', d, b)).rejects.toThrow()
})
describe('juntar celular e computador', () => {
  test('computador novo recebe tudo; depois cada lado soma, edita e apaga', async () => {
    const cel = aparelho(e => { e.config.temaModo = 'fixo'; e.config.letra = 1.2; e.pendencias = [pend('a'), pend('b')]; e.materias.push({ id: 'm', nome: 'Redes', faltas: 0, prazos: [] }) }), pc = aparelho(() => { /* recém-instalado */ })
    await direto(cel, pc); expect(pc.e.config.temaModo).toBe('fixo'); expect(pc.e.pendencias).toEqual(cel.e.pendencias); expect(pc.e.config.letra).toBe(1)
    cel.e.pendencias = cel.e.pendencias.filter(p => p.id !== 'a'); cel.e.materias[0].faltas = 2; pc.e.pendencias.push(pend('c')); pc.e.materias[0].nome = 'Redes 1'
    await direto(cel, pc); for (const x of [cel, pc]) { expect(x.e.pendencias.map(p => p.id).sort()).toEqual(['b', 'c']); expect(x.e.materias[0]).toMatchObject({ nome: 'Redes 1', faltas: 2 }) }
  })
  test('resposta que se perde no caminho não desfaz nada na próxima vez', async () => {
    const cel = aparelho(e => { e.pendencias = [pend('a')] }), pc = aparelho(e => { e.pendencias = [] }); await direto(cel, pc)
    pc.e.pendencias.push(pend('x')); cel.e.pendencias.push(pend('y'))
    await expect(sincronizar(cel.casa(), async p => { const r = copia(await atender(pc.casa(), copia(p))); if (p.t === 'junta') throw new Error('caiu'); return r })).rejects.toThrow('caiu')
    await direto(cel, pc); for (const z of [cel, pc]) expect(z.e.pendencias.map(p => p.id).sort()).toEqual(['a', 'x', 'y'])
  })
  test('o que muda durante a conversa não se perde', async () => {
    const cel = aparelho(e => { e.pendencias = [pend('a')] }), pc = aparelho(() => { /* vazio */ })
    await sincronizar(cel.casa(), async p => { const r = copia(await atender(pc.casa(), copia(p))); if (p.t === 'junta') cel.e = { ...cel.e, pendencias: [...cel.e.pendencias, pend('no-meio')] }; return r })
    expect(cel.e.pendencias.map(p => p.id)).toContain('no-meio')
  })
  test('saúde e fotos do corpo só viajam com os dois lados ligados', async () => {
    const enche = (e: Estado) => { e.corpo.pesos.push({ data: '2027-01-01', kg: 1 }); e.corpo.medidas.push({ data: '2027-01-01', foto: 'corpo1' }); e.ciclo.periodos.push({ ini: '2027-01-01' }); e.diario['2027-01-01'] = { humor: 3 }; e.erros.push({ id: 'q', questao: 'q', tema: 't', motivo: 'conta', resolucao: '', criado: '2027-01-01', foto: 'erro1' }) }
    for (const [a, b] of [[false, false], [true, false], [false, true]]) {
      const cel = aparelho(enche, a), pc = aparelho(() => { /* vazio */ }, b), idas: string[] = []; cel.fotos.set('corpo1', FOTO).set('erro1', FOTO)
      await sincronizar(cel.casa(), async p => { idas.push(JSON.stringify(p)); return copia(await atender(pc.casa(), copia(p))) })
      expect(idas.join()).not.toMatch(/"pesos"|"periodos"|humor|corpo1/); expect(pc.e.corpo.pesos).toEqual([]); expect(pc.e.diario).toEqual({}); expect([...pc.fotos.keys()]).toEqual(['erro1']); expect(cel.e.corpo.pesos).toHaveLength(1); expect(cel.e.ciclo.periodos).toHaveLength(1)
    }
    const cel = aparelho(enche, true), pc = aparelho(() => { /* vazio */ }, true); cel.fotos.set('corpo1', FOTO).set('erro1', FOTO)
    await direto(cel, pc); expect(pc.e.corpo).toEqual(cel.e.corpo); expect([...pc.fotos.keys()].sort()).toEqual(['corpo1', 'erro1'])
    cel.saude = false; cel.e.corpo.pesos.push({ data: '2027-01-02', kg: 2 }); await direto(cel, pc); expect(pc.e.corpo.pesos).toHaveLength(1)
    cel.saude = true; await direto(cel, pc); expect(pc.e.corpo.pesos).toHaveLength(2)
  })
})
test('pela rede de verdade: conversa inteira, chave errada e lixo não entram', async () => {
  const pc = aparelho(() => { /* vazio */ }), cel = aparelho(e => { e.pendencias = [pend('rede')] })
  const s = await ligar({ id: await idDe(chave), porta: 0, responder: async (d0, c) => { const d = new Uint8Array(d0); try { return await fechar(chave, 'resposta', d, await atender(pc.casa(), await abrir(chave, 'pedido', d, new Uint8Array(c)) as never)) } catch { return null } } })
  const conversa = (k: typeof chave) => (p: unknown) => new Promise<unknown>((ok, nao) => {
    const c = net.connect(s.porta, '127.0.0.1'); let b = Buffer.alloc(0), d: Uint8Array | undefined
    c.on('error', nao); c.on('data', x => { b = Buffer.concat([b, Buffer.from(x)]); if (!d && b.length >= 16) { d = new Uint8Array(b.subarray(0, 16)); b = b.subarray(16); void fechar(k, 'pedido', d, p).then(m => { const t = Buffer.alloc(4); t.writeUInt32BE(m.length); c.write(t); c.write(m) }) } })
    c.on('close', () => { if (!d || b.length < 5) nao(new Error('recusado')); else abrir(k, 'resposta', d, new Uint8Array(b.subarray(4))).then(ok, nao) })
  })
  try {
    await expect(conversa(new Uint8Array(16))({ t: 'oi' })).rejects.toThrow('recusado')
    await new Promise<void>(ok => { const c = net.connect(s.porta, '127.0.0.1', () => c.write('GET / HTTP/1.1\r\n\r\n')); c.on('data', () => { /* desafio */ }); c.on('error', () => { /* derrubado */ }); c.on('close', () => ok()) })
    await sincronizar(cel.casa(), conversa(chave)); expect(pc.e.pendencias.map(p => p.id)).toContain('rede')
  } finally { s.desligar() }
})
