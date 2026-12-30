import { ouvirNativo } from './nativo'

/** o que a voz escreve por extenso vira o jeito que o app entende: "às 14 horas e 30" vira "às 14h30" */
export function arrumarFala(s: string): string {
  return s.trim().replace(/\b([01]?\d|2[0-3]) horas?\b(?: e (meia|[0-5]?\d)(?: minutos)?)?(?! (?:de|por|seguidas)\b)/gi, (_, h, m) => `${h}h${m ? m.toLowerCase() === 'meia' ? '30' : m.padStart(2, '0') : ''}`)
    .replace(/(?:ao |às |as )?meio[- ]dia( e meia)?(?=$|[\s,.])/gi, (_, m) => `às 12h${m ? '30' : ''}`).replace(/\bdia (\d{1,2}) de (janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)\b/gi, (_, d, m) => `${d}/${String(['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'].indexOf(m.toLowerCase()) + 1).padStart(2, '0')}`)
}
interface Escuta { lang: string; interimResults: boolean; maxAlternatives: number; onresult: (x: { results: { [i: number]: { [j: number]: { transcript: string } } } }) => void; onerror: (x: { error: string }) => void; onend: () => void; start(): void }
const daWeb = () => { const w = window as unknown as Record<string, new () => Escuta>; return w.SpeechRecognition ?? w.webkitSpeechRecognition }
/** no Windows o programa não tem quem transcreva a fala; lá o próprio sistema dita com Win + H */
export const dita = () => !!ouvirNativo || !navigator.userAgent.includes('Electron') && !!daWeb()
export async function ouvir(dica: string): Promise<string> {
  if (ouvirNativo) return arrumarFala(await ouvirNativo(dica))
  return arrumarFala(await new Promise<string>((ok, nao) => { const r = new (daWeb())(); let t = ''; r.lang = 'pt-BR'; r.interimResults = false; r.maxAlternatives = 1; r.onresult = x => { t = x.results[0][0].transcript }; r.onerror = x => x.error === 'no-speech' || x.error === 'aborted' ? ok('') : nao(new Error(x.error)); r.onend = () => ok(t); r.start() }))
}
