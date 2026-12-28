import { useSyncExternalStore } from 'react'
import { registerPlugin } from '@capacitor/core'
import { copiaDoDia } from './backup'
import { assinar, estado, trocarTudo } from './estado'
import { apagar, guardar, pegar } from './idb'
import { nativo } from './nativo'
import { abrir, atender, codigoDe, fechar, idDe, lerCodigo, sincronizar, type Base, type Casa, type Par } from './sinc'
import { pc } from './versao'

/** A chave fica numa gaveta só deste aparelho: não vai no backup nem para o outro lado. */
interface Gaveta extends Par { saude: boolean; bases: Base[]; ultima?: string }
interface Rede { achar(o: { porta: number; id: string }): Promise<{ ip?: string }>; conectar(o: { ip: string; porta: number }): Promise<{ n: number; desafio: string }>; trocar(o: { n: number; corpo: string }): Promise<{ corpo: string }> }
const rede = registerPlugin<Rede>('Rede'), b64 = (b: Uint8Array) => { let s = ''; for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode(...b.subarray(i, i + 32768)); return btoa(s) }, de64 = (s: string) => Uint8Array.from(atob(s), c => c.charCodeAt(0))
let g: Gaveta | null = null, lido = false, erro = '', indo = false, codigo = ''
export interface Situacao { par: Pick<Gaveta, 'saude' | 'ultima' | 'ip'> | null; erro: string; indo: boolean; codigo: string }
let foto: Situacao = { par: null, erro: '', indo: false, codigo: '' }
const fs = new Set<() => void>(), toca = () => { foto = { par: g && { saude: g.saude, ultima: g.ultima, ip: g.ip }, erro, indo, codigo }; fs.forEach(f => f()) }
export const temPar = nativo || !!pc?.sinc
export const errinho = () => foto.erro
export const usePar = () => useSyncExternalStore(f => { fs.add(f); return () => { fs.delete(f) } }, () => foto)
const salvar = async () => { if (g) await guardar('par', g); toca() }
const abrirGaveta = async () => { if (!lido) { g = (await pegar<Gaveta>('par')) ?? null; lido = true; toca() } }
const casa = (): Casa => ({
  saude: g!.saude, bases: g!.bases, ler: estado, trocar: trocarTudo,
  guardarBases: async bases => { if (g) { g = { ...g, bases, ultima: new Date().toISOString() }; await salvar() } },
  foto: k => pegar<string>(`foto:${k}`), guardarFoto: (k, v) => guardar(`foto:${k}`, v),
})
export async function mudarSaude(saude: boolean) { if (g) { g = { ...g, saude }; await salvar() } }
export async function separar() { g = null; codigo = ''; erro = ''; await pc?.sinc?.desligar(); await apagar('par'); toca() }

// ---------- computador ----------
let ouvindo = false, fila: Promise<unknown> = Promise.resolve()
async function esperar() {
  if (!g || !pc?.sinc) return
  if (!ouvindo) { ouvindo = true; pc.sinc.aoPedir((desafio, corpo) => {
    // um pedido por vez: juntar lê e troca os dados inteiros
    const r = fila.then(async () => { if (!g) return null; const { chave } = g, d = new Uint8Array(desafio); try { return await fechar(chave, 'resposta', d, await atender(casa(), await abrir(chave, 'pedido', d, new Uint8Array(corpo)) as never)) } catch { return null } })
    fila = r.catch(() => null); return r
  }) }
  const { ip, porta } = await pc.sinc.ligar(await idDe(g.chave)); g = { ...g, ip: ip ?? g.ip, porta }; codigo = ip ? codigoDe(g) : ''; erro = ip ? '' : 'Este computador não está em nenhuma rede agora.'; await salvar()
}
export async function parearPC() { await copiaDoDia(true); g = { chave: crypto.getRandomValues(new Uint8Array(16)), ip: '0.0.0.0', porta: 0, saude: false, bases: [] }; lido = true; await esperar() }

// ---------- celular ----------
async function pedir(p: unknown) {
  const { chave, ip, porta } = g!, { n, desafio } = await rede.conectar({ ip, porta }), d = de64(desafio)
  return abrir(chave, 'resposta', d, de64((await rede.trocar({ n, corpo: b64(await fechar(chave, 'pedido', d, p)) })).corpo))
}
export async function parearCelular(texto: string) {
  const par = lerCodigo(texto); if (!par) throw new Error('Este código não confere. Veja se copiou todas as letras.')
  await copiaDoDia(true); g = { ...par, saude: false, bases: [] }; lido = true; await sincronizarAgora()
  if (erro) { const e = erro; await separar(); throw new Error(e) }
}
export async function sincronizarAgora() {
  await abrirGaveta(); if (!nativo || !g || indo) return
  indo = true; toca()
  try {
    try { await pedir({ t: 'oi' }) } catch (x) { const { ip } = await rede.achar({ porta: g.porta, id: b64(await idDe(g.chave)) }); if (!ip || ip === g.ip) throw x; g = { ...g, ip } }
    await sincronizar(casa(), pedir as never); erro = ''
  } catch { erro = 'Não achei o computador. Deixe o Lunário aberto nele, com os dois no mesmo Wi‑Fi.' } finally { indo = false; await salvar() }
}
/** ao abrir, ao voltar para o app e um pouco depois de cada mudança */
export function manterJunto() {
  if (!temPar) return () => { /* no navegador não há com quem falar */ }
  if (pc) { void abrirGaveta().then(esperar).catch(() => { erro = 'Outro programa está usando a porta da sincronização. Reinicie o computador.'; toca() }); return () => { /* fica até fechar */ } }
  let t: ReturnType<typeof setTimeout> | undefined, veio = false
  const logo = (ms: number) => { clearTimeout(t); t = setTimeout(() => { if (document.hidden || !g) return; veio = true; void sincronizarAgora().finally(() => { clearTimeout(t); setTimeout(() => { veio = false }, 0) }) }, ms) }
  void abrirGaveta().then(() => logo(1500)); const solta = assinar(() => { if (!veio) logo(20_000) }), volta = () => { if (!document.hidden) logo(1500) }
  // o que mudou no computador também chega com o app aberto e parado
  const r = setInterval(() => { if (!veio) logo(0) }, 90_000)
  addEventListener('visibilitychange', volta); return () => { solta(); clearTimeout(t); clearInterval(r); removeEventListener('visibilitychange', volta) }
}
