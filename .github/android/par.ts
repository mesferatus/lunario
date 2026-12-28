// Faz o papel do computador para o emulador: o mesmo servidor e a mesma lógica do app do Windows, com um estado de mentira.
import { createRequire } from 'node:module'
import { writeFileSync } from 'node:fs'
import { normalizar, novo } from '../../src/lib/estado'
import { abrir, atender, codigoDe, fechar, idDe, type Base, type Casa } from '../../src/lib/sinc'

const { ligar } = createRequire(process.cwd() + '/')('./pc/rede.cjs') as { ligar(o: object): Promise<{ porta: number }> }
let e = normalizar(novo()), bases: Base[] = []; e.pendencias = [...e.pendencias, { id: 'do-pc', texto: 'Veio do computador' }]
const chave = crypto.getRandomValues(new Uint8Array(16)), casa = (): Casa => ({ saude: false, bases, ler: () => e, trocar: x => { e = x; return Promise.resolve() }, guardarBases: b => { bases = b; return Promise.resolve() }, foto: () => Promise.resolve(undefined), guardarFoto: () => Promise.resolve() })
void (async () => {
  const s = await ligar({ id: await idDe(chave), responder: async (d0: Uint8Array, c: Uint8Array) => { const d = new Uint8Array(d0); try { const r = await atender(casa(), await abrir(chave, 'pedido', d, new Uint8Array(c)) as never); writeFileSync('teste/recebido.json', JSON.stringify(e)); return await fechar(chave, 'resposta', d, r) } catch { return null } } })
  writeFileSync('teste/codigo.txt', codigoDe({ chave, ip: '10.0.2.2', porta: s.porta }))
})()
