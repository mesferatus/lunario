import type { Estado, Tese } from './tipos'
import { chaves, guardar, pegar } from './idb'
import { estado, mudar, normalizar, trocarTudo } from './estado'
import { hoje } from './datas'
import { daqui } from './aparelho'
import { entregarArquivo, nativo } from './nativo'
import { pc } from './versao'

const GUARDA = 7
export interface Copia { data: string; estado: Estado }
interface Arquivo { tipo: 'lunario'; v: 1; quando: string; estado: Estado; fotos: Record<string, string> }
interface Particular { tipo: 'lunario-particular'; tese?: Tese; cuidados?: Record<string, string>; datas?: Estado['datas'] }

export const copias = async () => (await pegar<Copia[]>('copias')) ?? []
/** uma cópia por dia, das últimas 7, no próprio aparelho */
export async function copiaDoDia(forcar = false) {
  const xs = await copias(), h = hoje()
  if (!forcar && xs[0]?.data.slice(0, 10) === h) return
  await guardar('copias', [{ data: new Date().toISOString(), estado: estado() }, ...xs].slice(0, GUARDA))
}
export async function montarBackup(): Promise<string> {
  const fotos: Record<string, string> = {}
  for (const k of await chaves('foto:')) fotos[k] = (await pegar<string>(k))!
  return JSON.stringify({ tipo: 'lunario', v: 1, quando: new Date().toISOString(), estado: estado(), fotos } satisfies Arquivo)
}
const NOME = /^lunario-\d{4}-\d{2}-\d{2}\.json$/
/** uma por dia, das últimas 3, na pasta Documentos/Lunario: sobrevive mesmo se o app for desinstalado */
export async function copiaNaPasta(forcar = false): Promise<void> {
  if (!daqui().copia && !forcar) return
  const nome = `lunario-${hoje()}.json`; if (!forcar && localStorage.getItem('lunario:copiado') === nome) return
  if (pc?.copiar) await pc.copiar(nome, await montarBackup())
  else if (nativo) {
    const { Filesystem: F, Directory: D, Encoding } = await import('@capacitor/filesystem'), directory = D.Documents
    await F.writeFile({ path: `Lunario/${nome}`, data: await montarBackup(), directory, encoding: Encoding.UTF8, recursive: true })
    const { files } = await F.readdir({ path: 'Lunario', directory })
    // cópias de antes de reinstalar não são mais deste app, e o Android não deixa apagar: ficam lá
    for (const v of files.map(f => f.name).filter(n => NOME.test(n)).sort().slice(0, -3)) await F.deleteFile({ path: `Lunario/${v}`, directory }).catch(() => { /* idem */ })
  } else return
  localStorage.setItem('lunario:copiado', nome)
}
export const exportar = async () => entregarArquivo(`lunario-backup-${hoje()}.json`, await montarBackup())

const segura = (s: unknown) => typeof s === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(s)
/** Lê um arquivo do Lunário: backup completo ou conteúdo particular (que só soma). */
export async function importar(texto: string): Promise<'backup' | 'particular'> {
  let x: Partial<Arquivo> | Particular
  try { x = JSON.parse(texto) } catch { throw new Error('Este arquivo não é um backup do Lunário.') }
  if (x?.tipo === 'lunario-particular') {
    const p = x as Particular
    mudar(e => {
      if (p.tese) e.tese = p.tese
      for (const c of e.cuidados) { const u = p.cuidados?.[c.id]; if (u && (!c.ultima || c.ultima < u) && u <= hoje()) c.ultima = u }
      for (const d of p.datas ?? []) if (!e.datas.some(y => y.id === d.id)) e.datas.push(d)
    })
    return 'particular'
  }
  if (x?.tipo !== 'lunario' || !x.estado || typeof x.estado !== 'object') throw new Error('Este arquivo não é um backup do Lunário.')
  await copiaDoDia(true)
  for (const [k, v] of Object.entries((x as Arquivo).fotos ?? {})) if (k.startsWith('foto:') && segura(v)) await guardar(k, v)
  await trocarTudo(normalizar(x.estado)); return 'backup'
}
export const voltarCopia = async (c: Copia) => { await copiaDoDia(true); await trocarTudo(normalizar(c.estado)) }
