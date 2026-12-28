import { nativo } from './nativo'
declare const __VERSAO__: string
export const VERSAO = __VERSAO__
const maior = (a: string, b: string) => { const [x, y] = [a, b].map(s => s.replace(/^v/, '').split('.').map(Number)); for (let i = 0; i < 3; i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) > (y[i] ?? 0); return false }
export const temVersaoNova = maior
/** Pergunta ao GitHub se saiu versão nova. Não manda nenhum dado do app. */
export async function procurarVersao(): Promise<{ versao: string; link: string } | null> {
  const r = await fetch('https://api.github.com/repos/mesferatus/lunario/releases/latest', { headers: { Accept: 'application/vnd.github+json' } })
  if (r.status === 404) return null
  if (!r.ok) throw new Error('sem resposta')
  const x = await r.json() as { tag_name: string; html_url: string; assets: { name: string; browser_download_url: string }[] }
  if (!maior(x.tag_name, VERSAO)) return null
  const a = x.assets.find(y => y.name.endsWith(nativo ? '.apk' : '.exe')), link = a?.browser_download_url ?? x.html_url
  return link.startsWith('https://github.com/mesferatus/lunario/') ? { versao: x.tag_name.replace(/^v/, ''), link } : null
}
