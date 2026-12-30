import { Capacitor, registerPlugin } from '@capacitor/core'
import { estado } from './estado'

export const nativo = Capacitor.isNativePlatform()
interface Aparelho { widget(o: { dias: string }): Promise<void>; telaAcesa(o: { ligado: boolean }): Promise<void>; temDigital(): Promise<{ tem: boolean }>; digital(): Promise<{ ok: boolean }>; esconder(o: { ligado: boolean }): Promise<void>; imprimir(o: { nome: string }): Promise<void> }
const plugin = registerPlugin<Aparelho>('Aparelho')
const quieto = (p: Promise<unknown>) => void p.catch(() => { /* recurso que este aparelho não tem */ })
export const atualizarWidget = (dias: () => Record<string, { titulo: string; linhas: string }>) => { if (nativo) quieto(plugin.widget({ dias: JSON.stringify(dias()) })) }

export const temDigital = async () => { if (!nativo) return false; try { return (await plugin.temDigital()).tem } catch { return false } }
export const digital = async () => { try { return (await plugin.digital()).ok } catch { return false } }
/** tira o conteúdo da lista de apps recentes e bloqueia prints enquanto há algo protegido na tela */
export const esconder = (ligado: boolean) => { if (nativo) quieto(plugin.esconder({ ligado })) }
/** abre a tela de impressão, onde dá para salvar em PDF */
export const imprimir = (nome: string) => { if (nativo) quieto(plugin.imprimir({ nome })); else { const antes = document.title; document.title = nome; print(); document.title = antes } }

let trava: { release(): Promise<void> } | undefined
const acesos = new Set<string>()
/** cada relógio diz o seu nome: um que termina não apaga a tela de outro que ainda corre */
export function telaAcesa(quer: boolean, quem = 'foco') {
  const antes = acesos.size > 0; if (quer) acesos.add(quem); else acesos.delete(quem)
  const ligado = acesos.size > 0; if (ligado === antes) return
  if (nativo) return quieto(plugin.telaAcesa({ ligado }))
  const w = (navigator as Navigator & { wakeLock?: { request(t: 'screen'): Promise<{ release(): Promise<void> }> } }).wakeLock
  if (ligado) w?.request('screen').then(t => { trava = t }, () => { /* sem suporte */ })
  else { quieto(trava?.release() ?? Promise.resolve()); trava = undefined }
}
export const vibrar = (p: number | number[] = 12) => { if (estado().config.vibra) try { navigator.vibrate?.(p) } catch { /* sem motor */ } }

export async function entregarArquivo(nome: string, texto: string) {
  if (nativo) {
    const [{ Filesystem, Directory, Encoding }, { Share }] = await Promise.all([import('@capacitor/filesystem'), import('@capacitor/share')])
    const { uri } = await Filesystem.writeFile({ path: nome, data: texto, directory: Directory.Cache, encoding: Encoding.UTF8 })
    await Share.share({ title: nome, files: [uri] }).catch(() => { /* a pessoa fechou a janela */ })
    return
  }
  const a = document.createElement('a'), u = URL.createObjectURL(new Blob([texto], { type: 'application/json' }))
  a.href = u; a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000)
}
