import { useSyncExternalStore } from 'react'
import { apagar, guardar, pegar } from './idb'

/** Senha do app. Ela esconde as telas neste aparelho e não entra no backup nem na sincronização. */
export type Escopo = 'app' | 'corpo'
interface Ficha { sal: string; hash: string; volta: string; escopo: Escopo; digital: boolean }
let f: Ficha | null = null, aberto = false, saiu = 0, erros = 0, ate = 0
const fs = new Set<() => void>(); let foto: { f: Ficha | null; aberto: boolean } = { f, aberto }
const toca = () => { foto = { f, aberto }; fs.forEach(x => x()) }
export const useTrava = () => useSyncExternalStore(x => { fs.add(x); return () => { fs.delete(x) } }, () => foto)
export const trancado = (p: Escopo) => !!f && !aberto && (f.escopo === 'app' || f.escopo === p)
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')
async function espalhar(senha: string, sal: string) { const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(senha), 'PBKDF2', false, ['deriveBits']); return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(sal), iterations: 200_000 }, k, 256)) }
const PAUSA = 60_000
export async function carregarTrava() {
  f = (await pegar<Ficha>('trava')) ?? null; toca()
  addEventListener('visibilitychange', () => { if (document.hidden) saiu = Date.now(); else if (f && aberto && saiu && Date.now() - saiu > PAUSA) { aberto = false; toca() } })
}
const LETRAS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
/** cria a senha e devolve o código de volta, mostrado uma única vez */
export async function criarSenha(senha: string, escopo: Escopo): Promise<string> {
  const sal = hex(crypto.getRandomValues(new Uint8Array(16)).buffer), codigo = [...crypto.getRandomValues(new Uint8Array(12))].map(n => LETRAS[n % LETRAS.length]).join('')
  f = { sal, hash: await espalhar(senha, sal), volta: await espalhar(codigo, sal), escopo, digital: false }; aberto = true; await guardar('trava', f); toca()
  return codigo.match(/.{4}/g)!.join('-')
}
export const esperar = () => Math.max(0, Math.ceil((ate - Date.now()) / 1000))
/** aceita a senha ou o código de volta */
export async function tentar(senha: string): Promise<boolean> {
  if (!f || esperar()) return false
  const h = await espalhar(senha.trim(), f.sal), ok = h === f.hash || await espalhar(senha.toUpperCase().replace(/[^A-Z0-9]/g, ''), f.sal) === f.volta
  if (ok) { erros = 0; aberto = true; toca() } else if (++erros >= 5) { erros = 0; ate = Date.now() + 30_000 }
  return ok
}
export function abrirComDigital() { aberto = true; erros = 0; toca() }
export function trancarAgora() { aberto = false; toca() }
export async function mudarTrava(m: Partial<Pick<Ficha, 'escopo' | 'digital'>>) { if (!f || !aberto) return; f = { ...f, ...m }; await guardar('trava', f); toca() }
export async function tirarSenha() { if (!aberto) return; f = null; await apagar('trava'); toca() }
