/*
 * Atualização sozinha. O app procura a versão nova num endereço público, confere a assinatura e o hash de cada
 * arquivo, guarda na pasta dele e passa a abrir de lá. Só recebe arquivos: nada do aparelho é enviado.
 * A chave que assina fica fora do GitHub; aqui está só a parte pública. Se a versão nova não abrir, volta a anterior.
 */
import { registerPlugin } from '@capacitor/core'
import { nativo } from './nativo'

declare const __VERSAO__: string
export const VERSAO = __VERSAO__
/** 1.2.3 vira 1002003, o mesmo número que o Android usa */
export const numeroDa = (v: string) => v.split('.').reduce((t, n) => t * 1000 + Number(n), 0)
export const nomeDa = (n: number) => `${Math.floor(n / 1e6)}.${Math.floor(n / 1000) % 1000}.${n % 1000}`
const MINHA = numeroDa(VERSAO), env = import.meta.env as Record<string, string | undefined>
const CHAVE = env.VITE_ATUALIZA_CHAVE ?? 'MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEgf5APC5xDzdOKzR4eeT8oPHgkK0yJpjSpde/VKvpLDAZVTyh3bT8dN74HNtTQAeqwKWuR9h3M+pXc5M2foQzCg=='
export const FONTE = env.VITE_ATUALIZA_URL ?? 'https://raw.githubusercontent.com/mesferatus/lunario/publicado/'
const PRONTA = 'lunario:versao-pronta', MANUAL = 'lunario:atualiza-manual'

export interface Pacote { v: number; nativo: number; arquivos: { n: string; h: string }[] }
export type Achado = { r: 'pronta' | 'apk'; v: number } | { r: 'atual' | 'erro' }
interface PontePC { icone?(png: string): void; sinc?: { ligar(id: Uint8Array): Promise<{ ip?: string; porta: number }>; desligar(): Promise<void>; aoPedir(f: (desafio: Uint8Array, corpo: Uint8Array) => Promise<Uint8Array | null>): void }; copiar?(nome: string, texto: string): Promise<string>; avisos?(xs: { quando: number; titulo: string; texto: string; ir: string }[], ligado: boolean): Promise<void>; aoIr?(f: (r: string) => void): void; agenda?(url: string): Promise<string>; procurar(): Promise<Achado>; aplicar(): Promise<boolean>; pronto(v: number): void }
export const pc = typeof window === 'undefined' ? undefined : (window as unknown as { lunarioPC?: PontePC }).lunarioPC
export const seAtualiza = nativo || !!pc
const Versao = registerPlugin<{ usar(o: { v: string }): Promise<void>; pronto(): Promise<{ ruim?: string }> }>('Versao')

const bytes = (b64: string) => Uint8Array.from(atob(b64), c => c.charCodeAt(0)), hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')
const ler = (k: string) => { try { return localStorage.getItem(k) } catch { return null } }
const por = (k: string, v: string | null) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v) } catch { /* sem acesso: vale só agora */ } }

/** lê o anúncio de versão; devolve null se a assinatura não for a nossa ou se algo estiver fora do formato */
export async function lerAnuncio(txt: string, chave = CHAVE): Promise<Pacote | null> {
  try {
    const { dados, ass } = JSON.parse(txt) as { dados: string; ass: string }
    const k = await crypto.subtle.importKey('spki', bytes(chave), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify'])
    if (!await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, k, bytes(ass), new TextEncoder().encode(dados))) return null
    const p = JSON.parse(dados) as Pacote
    const ok = Number.isInteger(p.v) && p.v > 0 && Number.isInteger(p.nativo) && p.arquivos.some(a => a.n === 'index.html') && p.arquivos.every(a => /^[\w-][\w.-]*(\/[\w-][\w.-]*)*$/.test(a.n) && /^[0-9a-f]{64}$/.test(a.h))
    return ok ? p : null
  } catch { return null }
}

// ---------- o que a tela mostra ----------
let achado: Achado | null = null
const fs = new Set<() => void>()
const mostrar = (a: Achado | null) => { achado = a; fs.forEach(f => f()) }
export const assinarVersao = (f: () => void) => { fs.add(f); return () => { fs.delete(f) } }
export const achadoAgora = () => achado
export const sozinha = () => ler(MANUAL) !== '1'
export const ligarSozinha = (on: boolean) => por(MANUAL, on ? null : '1')

let ruim: string | undefined
/** a tela abriu: esta versão está boa */
export async function abriuBem() {
  document.documentElement.dataset.versao = VERSAO
  pc?.pronto(MINHA)
  if (nativo) ruim = (await Versao.pronto().catch(() => ({ ruim: undefined }))).ruim
}

/** passa a usar a versão que já foi baixada. O app recarrega e os dados não mudam de lugar. */
export async function aplicar(): Promise<boolean> {
  if (pc) return pc.aplicar()
  const v = ler(PRONTA); if (!nativo || !v || Number(v) <= MINHA) return false
  por(PRONTA, null) // se der errado, baixa de novo na próxima busca, sem ficar em círculo
  try { await Versao.usar({ v }); return true } catch { mostrar(null); return false }
}

let emCurso: Promise<Achado> | undefined
/** quem toca no botão durante a busca automática espera a mesma resposta */
export const procurar = () => emCurso ??= buscar().catch((): Achado => ({ r: 'erro' })).then(x => { mostrar(x); return x }).finally(() => { emCurso = undefined })

async function baixar(url: string, path: string, cache = false) {
  const { Filesystem: F, Directory: D } = await import('@capacitor/filesystem'), directory = cache ? D.Cache : D.Data
  await F.downloadFile({ url, path, directory, connectTimeout: 15_000, readTimeout: 60_000 })
  return bytes((await F.readFile({ path, directory })).data as string)
}
async function buscar(): Promise<Achado> {
  if (pc) return pc.procurar()
  if (!nativo) return { r: 'atual' }
  const p = await lerAnuncio(new TextDecoder().decode(await baixar(`${FONTE}versao.json?t=${Date.now()}`, 'versao.json', true)))
  if (!p) return { r: 'erro' }
  if (p.v <= MINHA || String(p.v) === ruim) { await limpar(); return { r: 'atual' } }
  if (p.nativo > Number((await (await import('@capacitor/app')).App.getInfo()).build)) return { r: 'apk', v: p.v }
  if (ler(PRONTA) === String(p.v)) return { r: 'pronta', v: p.v }
  const { Filesystem: F, Directory: D } = await import('@capacitor/filesystem'), pasta = `versoes/${p.v}`
  await F.rmdir({ path: pasta, directory: D.Data, recursive: true }).catch(() => { /* ainda não existe */ })
  // o download não cria pastas
  for (const d of new Set(p.arquivos.map(a => `${pasta}/${a.n}`.replace(/\/[^/]+$/, '')))) await F.mkdir({ path: d, directory: D.Data, recursive: true }).catch(() => { /* já existe */ })
  for (let i = 0; i < p.arquivos.length; i += 4) await Promise.all(p.arquivos.slice(i, i + 4).map(async a => {
    if (hex(await crypto.subtle.digest('SHA-256', await baixar(`${FONTE}arquivos/${a.h}`, `${pasta}/${a.n}`))) !== a.h) throw new Error(`arquivo ${a.n} veio diferente`)
  }))
  por(PRONTA, String(p.v)); return { r: 'pronta', v: p.v }
}
/** apaga versões baixadas que não estão em uso */
async function limpar() {
  const { Filesystem: F, Directory: D } = await import('@capacitor/filesystem')
  try { for (const x of (await F.readdir({ path: 'versoes', directory: D.Data })).files) if (x.name !== String(MINHA)) await F.rmdir({ path: `versoes/${x.name}`, directory: D.Data, recursive: true }) } catch { /* nenhuma baixada */ }
}

/** procura ao abrir, ao voltar e a cada 30 min. Com a versão pronta, troca quando o app sai da tela. */
export function atualizarSozinho() {
  if (!seAtualiza) return () => { /* no navegador quem cuida é o service worker */ }
  let ultima = 0, fora: ReturnType<typeof setTimeout> | undefined
  const ver = async () => { if (!sozinha() || Date.now() - ultima < 1_800_000) return; ultima = Date.now(); if ((await procurar()).r === 'erro') ultima -= 1_500_000 }
  const muda = () => {
    clearTimeout(fora)
    if (!document.hidden) void ver()
    // com algo pela metade ou o tempo correndo, espera a próxima saída
    else fora = setTimeout(() => { if (sozinha() && document.hidden && achado?.r === 'pronta' && !document.querySelector('dialog[open], .faixa-tempo')) void aplicar() }, 15_000)
  }
  const t = setTimeout(() => void ver(), 4000), i = setInterval(() => { if (!document.hidden) void ver() }, 300_000)
  document.addEventListener('visibilitychange', muda)
  return () => { clearTimeout(t); clearInterval(i); clearTimeout(fora); document.removeEventListener('visibilitychange', muda) }
}
