import type { Estado } from './tipos'
import { normalizar, novo } from './estado'
import { comMinhaSaude, emOrdem, fotosDe, juntar, semSaude } from './juntar'

/** Celular e computador conversam direto, no Wi‑Fi de casa. Tudo vai cifrado com a chave do código de pareamento, e nada passa por servidor. */
type Bytes = Uint8Array
const LETRAS = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', soma = (b: Bytes) => b.reduce((s, x) => (s * 31 + x) % 251, 7)
export interface Par { chave: Bytes; ip: string; porta: number }
/** 4 bytes de endereço, 2 de porta, 16 de chave e 1 para pegar erro de digitação */
export function codigoDe({ chave, ip, porta }: Par) {
  const b = new Uint8Array(23); b.set(ip.split('.').map(Number)); b[4] = porta >> 8; b[5] = porta & 255; b.set(chave, 6); b[22] = soma(b.slice(0, 22))
  let r = '', v = 0, n = 0; for (const x of b) { v = (v << 8 | x) & 0xffff; n += 8; while (n >= 5) { n -= 5; r += LETRAS[v >> n & 31] } } if (n) r += LETRAS[v << 5 - n & 31]
  return r.match(/.{1,4}/g)!.join('-')
}
export function lerCodigo(t: string): Par | null {
  const s = t.toUpperCase().replace(/[\s-]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1'), b = new Uint8Array(23); if (s.length !== 37) return null
  let v = 0, n = 0, i = 0; for (const c of s) { const k = LETRAS.indexOf(c); if (k < 0) return null; v = (v << 5 | k) & 0xffff; n += 5; if (n >= 8 && i < 23) { n -= 8; b[i++] = v >> n & 255 } }
  return soma(b.slice(0, 22)) === b[22] ? { ip: b.slice(0, 4).join('.'), porta: b[4] << 8 | b[5], chave: b.slice(6, 22) } : null
}
const txt = new TextEncoder(), une = (...xs: Bytes[]) => { const r = new Uint8Array(xs.reduce((s, x) => s + x.length, 0)); let i = 0; for (const x of xs) { r.set(x, i); i += x.length } return r }
/** como o par se reconhece na rede, sem mostrar a chave */
export const idDe = async (chave: Bytes) => new Uint8Array(await crypto.subtle.digest('SHA-256', une(txt.encode('lunario:id:'), chave))).slice(0, 8)
const chaveiro = async (chave: Bytes) => crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(0), info: txt.encode('lunario:sinc:1') }, await crypto.subtle.importKey('raw', chave, 'HKDF', false, ['deriveKey']), { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'])
/** o desafio da conversa entra no selo: um pedido gravado na rede não serve para outra hora, e resposta não vale como pedido */
const selo = (lado: 'pedido' | 'resposta', desafio: Bytes) => une(txt.encode(lado), desafio)
export async function fechar(chave: Bytes, lado: 'pedido' | 'resposta', desafio: Bytes, o: unknown): Promise<Bytes> {
  const iv = crypto.getRandomValues(new Uint8Array(12)); return une(iv, new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: selo(lado, desafio) }, await chaveiro(chave), txt.encode(JSON.stringify(o)))))
}
export async function abrir(chave: Bytes, lado: 'pedido' | 'resposta', desafio: Bytes, b: Bytes): Promise<unknown> {
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12), additionalData: selo(lado, desafio) }, await chaveiro(chave), b.slice(12))))
}

export interface Base { id: string; estado: Estado }
type Pedido = { t: 'oi' } | { t: 'junta'; saude: boolean; base?: string; estado: Estado } | { t: 'pega'; k: string } | { t: 'poe'; k: string; v: string }
/** de onde cada lado lê e onde guarda; os testes usam um de mentira */
export interface Casa { saude: boolean; bases: Base[]; ler(): Estado; trocar(e: Estado): Promise<void>; guardarBases(b: Base[], saude: boolean): Promise<void>; foto(id: string): Promise<string | undefined>; guardarFoto(id: string, v: string): Promise<void> }
const vai = (e: Estado, saude: boolean) => saude ? e : semSaude(e), imagem = (v: unknown): v is string => typeof v === 'string' && /^data:image\/(jpeg|png|webp);base64,[\w+/=]+$/.test(v), nomeOk = (k: unknown): k is string => typeof k === 'string' && /^[\w-]{1,40}$/.test(k)
/** o que é gosto de cada aparelho não viaja */
const DAQUI = ['menuCurto', 'letra', 'sons', 'vibra', 'pouco', 'ar'] as const
function receber(junto: Estado, meu: Estado, saude: boolean): Estado {
  const n = normalizar(junto), r = saude ? structuredClone(n) : comMinhaSaude(n, meu), c = r.config as unknown as Record<string, unknown>, m = meu.config as unknown as Record<string, unknown>
  for (const k of DAQUI) if (m[k] === undefined) delete c[k]; else c[k] = m[k]
  if (meu.simuladoAberto && !r.simuladoAberto && !r.simulados.some(s => s.id === meu.simuladoAberto!.id)) r.simuladoAberto = meu.simuladoAberto
  return emOrdem(r)
}
const faltando = async (casa: Casa, e: Estado) => { const xs: string[] = []; for (const k of fotosDe(e)) if (!await casa.foto(k)) xs.push(k); return xs }

/** lado do computador: responde a um pedido já aberto */
export async function atender(casa: Casa, p: Pedido): Promise<unknown> {
  if (p?.t === 'oi') return { saude: casa.saude }
  if (p?.t === 'junta' && p.estado && typeof p.estado === 'object' && Array.isArray(p.estado.pendencias)) {
    const saude = casa.saude && p.saude === true, base = casa.bases.find(b => b.id === p.base)?.estado ?? novo(), agora = casa.ler()
    const junto = juntar(vai(base, saude), vai(agora, saude), vai(p.estado, saude)) as Estado, id = crypto.randomUUID()
    await casa.trocar(receber(junto, agora, saude)); await casa.guardarBases([{ id, estado: junto }, ...casa.bases].slice(0, 4), saude)
    return { id, estado: junto, faltam: await faltando(casa, junto) }
  }
  if (p?.t === 'pega' && nomeOk(p.k)) return fotosDe(vai(casa.ler(), casa.saude)).includes(p.k) ? { v: await casa.foto(p.k) } : {}
  if (p?.t === 'poe' && nomeOk(p.k) && imagem(p.v)) { if (fotosDe(casa.ler()).includes(p.k) && !await casa.foto(p.k)) await casa.guardarFoto(p.k, p.v); return { ok: true } }
  throw new Error('pedido estranho')
}
/** lado do celular: manda o que tem, recebe o que ficou dos dois e completa as fotos */
export async function sincronizar(casa: Casa, pede: (p: Pedido) => Promise<unknown>): Promise<{ saude: boolean; fotos: number }> {
  const oi = await pede({ t: 'oi' }) as { saude?: boolean }, saude = casa.saude && oi.saude === true, mandei = vai(casa.ler(), saude)
  const r = await pede({ t: 'junta', saude, base: casa.bases[0]?.id, estado: mandei }) as { id: string; estado: Estado; faltam: string[] }
  if (!r?.estado || !Array.isArray(r.estado.pendencias)) throw new Error('resposta estranha')
  // o que mudou aqui enquanto a resposta vinha continua valendo
  const agora = casa.ler(); await casa.trocar(receber(juntar(mandei, vai(agora, saude), vai(r.estado, saude)) as Estado, agora, saude)); await casa.guardarBases([{ id: r.id, estado: r.estado }], saude)
  let fotos = 0; const minhas = new Set(fotosDe(vai(casa.ler(), saude)))
  for (const k of r.faltam ?? []) { const v = minhas.has(k) ? await casa.foto(k) : undefined; if (v) { await pede({ t: 'poe', k, v }); fotos++ } }
  for (const k of await faltando(casa, r.estado)) { const { v } = await pede({ t: 'pega', k }) as { v?: string }; if (nomeOk(k) && imagem(v)) { await casa.guardarFoto(k, v); fotos++ } }
  return { saude, fotos }
}
