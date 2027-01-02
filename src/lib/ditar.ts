import { falaNativa, type Fala } from './nativo'

/** o que a voz escreve por extenso vira o jeito que o app entende: "às 14 horas e 30" vira "às 14h30" */
export function arrumarFala(s: string): string {
  return s.trim().replace(/\b([01]?\d|2[0-3]) horas?\b(?: e (meia|[0-5]?\d)(?: minutos)?)?(?! (?:de|por|seguidas)\b)/gi, (_, h, m) => `${h}h${m ? m.toLowerCase() === 'meia' ? '30' : m.padStart(2, '0') : ''}`)
    .replace(/(?:ao |às |as )?meio[- ]dia( e meia)?(?=$|[\s,.])/gi, (_, m) => `às 12h${m ? '30' : ''}`).replace(/\bdia (\d{1,2}) de (janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)\b/gi, (_, d, m) => `${d}/${String(['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'].indexOf(m.toLowerCase()) + 1).padStart(2, '0')}`)
}
/** junta o que foi dito ao que já estava escrito */
export const somar = (antes: string, t: string) => !t ? antes : antes.trim() ? `${antes.trimEnd()} ${t}` : t[0].toUpperCase() + t.slice(1)

// ---------- quem ouve: uma frase por vez ----------
interface Resultado { isFinal: boolean; 0: { transcript: string } }
interface DoNavegador { lang: string; interimResults: boolean; maxAlternatives: number; onstart: () => void; onresult: (x: { results: ArrayLike<Resultado> }) => void; onerror: (x: { error: string }) => void; onend: () => void; start(): void; stop(): void; abort(): void }
export interface Ouvinte { comecar(f: (x: Fala) => void): Promise<void>; encerrar(): void; cancelar(): void; janela?(dica: string): Promise<string> }
function daWeb(): Ouvinte | undefined {
  const w = window as unknown as Record<string, new () => DoNavegador>, Feito = w.SpeechRecognition ?? w.webkitSpeechRecognition
  // no Windows o programa traz a peça, mas não quem transcreva: lá o próprio sistema dita com Win + H
  if (!Feito || navigator.userAgent.includes('Electron')) return
  let r: DoNavegador | undefined
  return {
    async comecar(f) {
      const eu = r = new Feito(); let t = '', erro = ''; eu.lang = 'pt-BR'; eu.interimResults = true; eu.maxAlternatives = 1
      const conta = (que: Fala['que'], texto = '') => { if (r === eu) f({ que, texto, nivel: 0 }) }
      eu.onstart = () => conta('pronto'); eu.onresult = x => { t = Array.from(x.results, y => y[0].transcript).join(' ').replace(/\s+/g, ' ').trim(); conta('parte', t) }
      eu.onerror = x => { erro = x.error }
      eu.onend = () => !t && erro && erro !== 'no-speech' && erro !== 'aborted' ? conta('erro', erro === 'not-allowed' ? 'negado' : erro === 'network' ? 'rede' : erro === 'audio-capture' ? 'ocupado' : 'servico') : conta('texto', t)
      eu.start()
    },
    encerrar: () => r?.stop(), cancelar() { const x = r; r = undefined; x?.abort() },
  }
}
export type Falha = 'negado' | 'rede' | 'servico' | 'ocupado' | 'sem'
export interface Ouvido { estado: 'abrindo' | 'ouvindo' | 'terminando' | 'fim' | 'falha'; texto: string; /** 0 a 1, para a Luma acompanhar a voz */ nivel: number; falha?: Falha }
export interface Sessao { pronto(): void; cancelar(): void }
const FALHAS: Falha[] = ['negado', 'rede', 'servico', 'ocupado']
/**
 * Ouve até a pessoa terminar. Num campo curto, a primeira frase já basta; num texto longo, segue ouvindo frase atrás de frase,
 * até ela tocar em Pronto ou ficar dois turnos calada.
 */
export function escutar({ longo, dica }: { longo: boolean; dica: string }, conta: (x: Ouvido) => void, quem: Ouvinte | undefined = falaNativa ?? daWeb()): Sessao {
  let agora: Ouvido = { estado: 'abrindo', texto: '', nivel: 0 }, feito = '', parte = '', calada = 0, vivo = true, naJanela = false, prazo: ReturnType<typeof setTimeout> | undefined
  const junto = () => parte ? somar(feito, arrumarFala(parte)) : feito, poe = (x: Partial<Ouvido>) => { agora = { ...agora, ...x }; conta(agora) }
  const acabar = (x: Partial<Ouvido> = { estado: 'fim' }) => { if (!vivo) return; const texto = junto(); vivo = false; clearTimeout(prazo); quem?.cancelar(); poe({ nivel: 0, ...x, texto }) }
  // o que já foi dito não se perde por um erro no fim
  const falhar = (f: Falha) => junto() ? acabar() : acabar({ estado: 'falha', falha: f })
  const reserva = async () => {
    if (!quem?.janela || junto()) return falhar('servico')
    naJanela = true; try { parte = await quem.janela(dica); if (parte) acabar(); else falhar('servico') } catch { falhar('servico') }
  }
  const ouviu = (x: Fala) => {
    if (!vivo || naJanela) return
    if (x.que === 'pronto') { if (agora.estado === 'abrindo') poe({ estado: 'ouvindo' }) }
    else if (x.que === 'nivel') { if (Math.abs(x.nivel - agora.nivel) > .08) poe({ nivel: x.nivel }) }
    else if (x.que === 'parte') { parte = x.texto; poe({ texto: junto() }) }
    else if (x.que === 'saiu') acabar()
    else if (x.que === 'erro') { const f = FALHAS.includes(x.texto as Falha) ? x.texto as Falha : 'servico'; if (f === 'servico') void reserva(); else falhar(f) }
    else {
      if (x.texto) parte = x.texto
      calada = parte ? 0 : calada + 1; feito = junto(); parte = ''; poe({ texto: feito, nivel: 0 })
      if (agora.estado === 'terminando' || calada > 1 || !longo && feito) acabar(); else turno()
    }
  }
  const turno = () => void quem!.comecar(ouviu).catch((x: Error) => { if (vivo) { if (/negado|not-allowed/.test(String(x?.message))) falhar('negado'); else void reserva() } })
  if (quem) turno(); else queueMicrotask(() => falhar('sem'))
  return {
    // o serviço ainda devolve a última frase; se não vier logo, vale o que já está na tela
    pronto() { if (!vivo || agora.estado === 'terminando') return; if (agora.estado === 'abrindo') return acabar(); poe({ estado: 'terminando' }); quem?.encerrar(); prazo = setTimeout(() => acabar(), 2500) },
    cancelar() { vivo = false; clearTimeout(prazo); quem?.cancelar() },
  }
}
