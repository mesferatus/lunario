import { Capacitor, registerPlugin } from '@capacitor/core'
import { estado } from './estado'

export const nativo = Capacitor.isNativePlatform()
interface Aparelho { widget(o: { dias: string }): Promise<void>; telaAcesa(o: { ligado: boolean }): Promise<void>; temDigital(): Promise<{ tem: boolean }>; digital(): Promise<{ ok: boolean }>; esconder(o: { ligado: boolean }): Promise<void>; imprimir(o: { nome: string }): Promise<void>
  falar(o: { trechos: string[]; de: number; ritmo: number; titulo: string }): Promise<void>; calar(): Promise<void>; ouvir(o: { dica: string }): Promise<{ texto: string }>; escutar(): Promise<void>; encerrarEscuta(): Promise<void>; cancelarEscuta(): Promise<void>; abrirPermissoes(): Promise<void>; entrada(): Promise<Entrada>; atalho(o: { png: string; so?: boolean }): Promise<{ ok: boolean; tem?: boolean }>
  addListener(e: 'fala', f: (x: Fala) => void): Promise<{ remove(): Promise<void> }>; addListener(e: 'voz', f: (x: { que: string; trecho: number }) => void): Promise<{ remove(): Promise<void> }>; addListener(e: 'entrada', f: () => void): Promise<{ remove(): Promise<void> }> }
/** o que veio de fora: um widget tocado, ou algo que outro app mandou */
export interface Entrada { ir?: string; texto?: string; titulo?: string; foto?: string }
/** o que o serviço de voz conta enquanto ouve uma frase */
export interface Fala { que: 'pronto' | 'parte' | 'nivel' | 'texto' | 'erro' | 'saiu'; texto: string; nivel: number }
const plugin = registerPlugin<Aparelho>('Aparelho')
const quieto = (p: Promise<unknown>) => void p.catch(() => { /* recurso que este aparelho não tem */ })
export const atualizarWidget = (dias: () => object) => { if (nativo) quieto(plugin.widget({ dias: JSON.stringify(dias()) })) }

let deVoz: ((que: string, n: number) => void) | undefined, escutaVoz: Promise<unknown> | undefined
/** a leitura mora num serviço do Android, para continuar com a tela apagada */
export const vozNativa = {
  async falar(trechos: string[], de: number, ritmo: number, titulo: string, f: (que: string, n: number) => void) { deVoz = f; await (escutaVoz ??= plugin.addListener('voz', x => deVoz?.(x.que, x.trecho))); await plugin.falar({ trechos, de, ritmo, titulo }) },
  calar: () => quieto(plugin.calar()),
}
let deFala: ((x: Fala) => void) | undefined, escutaFala: Promise<unknown> | undefined
/** o ditado dentro do app; `janela` é a do próprio Android, que fica de reserva */
export const falaNativa = nativo ? {
  async comecar(f: (x: Fala) => void) { deFala = f; await (escutaFala ??= plugin.addListener('fala', x => deFala?.(x))); await plugin.escutar() },
  encerrar: () => quieto(plugin.encerrarEscuta()),
  cancelar() { deFala = undefined; quieto(plugin.cancelarEscuta()) },
  async janela(dica: string) { return (await plugin.ouvir({ dica })).texto },
} : undefined
export const abrirPermissoes = () => { if (nativo) quieto(plugin.abrirPermissoes()) }
/** o atalho da tela inicial com o desenho recebido; `so` troca o desenho de um que já existe e nunca pergunta nada */
export const iconeNativo = nativo ? async (png: string, so = false) => { try { return await plugin.atalho({ png, so }) } catch { return { ok: false } } } : undefined
/** avisa quando chega algo de fora, e também o que chegou antes de o app abrir */
export function aoEntrar(f: (x: Entrada) => void) {
  if (!nativo) return () => { /* só no celular */ }
  const pega = () => void plugin.entrada().then(x => { if (Object.keys(x).length) f(x) }, () => { /* app instalado ainda sem esta parte */ })
  const h = plugin.addListener('entrada', pega); h.catch(() => { /* idem */ }); pega()
  return () => void h.then(x => x.remove(), () => { /* idem */ })
}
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

/** abre a janela de compartilhar; onde ela não existe, copia */
export async function mandarTexto(titulo: string, texto: string): Promise<'aberto' | 'copiado'> {
  if (nativo) { const { Share } = await import('@capacitor/share'); await Share.share({ title: titulo, text: texto }).catch(() => { /* a pessoa fechou a janela */ }); return 'aberto' }
  if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ title: titulo, text: texto }); return 'aberto' } catch (x) { if ((x as Error).name === 'AbortError') return 'aberto' } }
  await navigator.clipboard.writeText(texto); return 'copiado'
}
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
