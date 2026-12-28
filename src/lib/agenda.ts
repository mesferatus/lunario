import type { Evento } from './tipos'
import { iso, mais } from './datas'

/** Lê um calendário no formato iCal (o "endereço secreto" do Google Agenda). Só leitura. */
interface Bruto { uid: string; nome: string; onde?: string; ini: Date; dura: number; dia: boolean; regra?: Record<string, string>; fora: Set<string>; refaz?: string; cancelado: boolean }
const texto = (s: string) => s.replace(/\\n/gi, ' ').replace(/\\([,;\\])/g, '$1').trim()
/** a hora de parede de um fuso vira instante */
function noFuso(a: number, m: number, d: number, h: number, mi: number, fuso?: string): Date {
  if (!fuso) return new Date(a, m - 1, d, h, mi)
  try {
    const alvo = Date.UTC(a, m - 1, d, h, mi), f = new Intl.DateTimeFormat('en-US', { timeZone: fuso, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' })
    const parede = (t: number) => { const p = Object.fromEntries(f.formatToParts(t).map(x => [x.type, +x.value])); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) }
    let t = alvo; for (let i = 0; i < 2; i++) t += alvo - parede(t)
    return new Date(t)
  } catch { return new Date(a, m - 1, d, h, mi) }
}
function quando(v: string, fuso?: string): { d: Date; dia: boolean } | null {
  const m = v.match(/^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)?(Z)?)?$/); if (!m) return null
  if (!m[4]) return { d: new Date(+m[1], +m[2] - 1, +m[3]), dia: true }
  return { d: noFuso(+m[1], +m[2], +m[3], +m[4], +m[5], m[7] ? 'UTC' : fuso), dia: false }
}
const DIA = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA']
const chave = (d: Date) => `${iso(d)}T${d.getHours()}:${d.getMinutes()}`
function* datas(b: Bruto, ate: Date): Generator<Date> {
  const r = b.regra; if (!r) { yield b.ini; return }
  const passo = Math.max(1, +(r.INTERVAL ?? 1)), fim = r.UNTIL ? quando(r.UNTIL)?.d : undefined, limite = fim && fim < ate ? new Date(fim.getTime() + (r.UNTIL.length === 8 ? 864e5 - 1 : 0)) : ate, dias = r.BYDAY?.split(',') ?? []
  let conta = 0; const max = r.COUNT ? +r.COUNT : Infinity
  for (let i = 0; i < 6000 && conta < max; i++) {
    const c = new Date(b.ini), xs: Date[] = []
    if (r.FREQ === 'DAILY') { c.setDate(c.getDate() + i * passo); if (!dias.length || dias.includes(DIA[c.getDay()])) xs.push(c) }
    else if (r.FREQ === 'WEEKLY') { const ds = dias.length ? dias.map(d => DIA.indexOf(d)) : [b.ini.getDay()]; c.setDate(c.getDate() - (c.getDay() + 6) % 7 + i * passo * 7); for (const d of ds.map(x => (x + 6) % 7).sort((x, y) => x - y)) { const y = new Date(c); y.setDate(y.getDate() + d); xs.push(y) } }
    else if (r.FREQ === 'MONTHLY') {
      const m = new Date(b.ini.getFullYear(), b.ini.getMonth() + i * passo, 1, b.ini.getHours(), b.ini.getMinutes()), n = dias[0]?.match(/^(-?\d)([A-Z]{2})$/), ultimo = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate()
      if (n) { const todos = Array.from({ length: ultimo }, (_, k) => k + 1).filter(k => new Date(m.getFullYear(), m.getMonth(), k).getDay() === DIA.indexOf(n[2])), k = +n[1] < 0 ? todos.at(+n[1]) : todos[+n[1] - 1]; if (k) { m.setDate(k); xs.push(m) } }
      else for (const k of (r.BYMONTHDAY?.split(',').map(Number) ?? [b.ini.getDate()])) { const z = k < 0 ? ultimo + k + 1 : k; if (z <= ultimo) { const y = new Date(m); y.setDate(z); xs.push(y) } }
      if (new Date(m.getFullYear(), m.getMonth(), 1) > limite) return
    } else if (r.FREQ === 'YEARLY') { c.setFullYear(c.getFullYear() + i * passo); if (c.getDate() === b.ini.getDate()) xs.push(c) } else { yield b.ini; return }
    for (const x of xs) { if (x < b.ini) continue; if (x > limite) return; if (++conta > max) return; yield x }
    if (c > limite && r.FREQ !== 'MONTHLY') return
  }
}
export function lerAgenda(ics: string, hoje: string, dias = 42): Evento[] {
  if (!/BEGIN:VCALENDAR/.test(ics)) throw new Error('Este endereço não é de um calendário.')
  const brutos: Bruto[] = [], de = new Date(`${hoje}T00:00`), ate = new Date(`${mais(hoje, dias)}T00:00`)
  for (const bloco of ics.replace(/\r?\n[ \t]/g, '').split('BEGIN:VEVENT').slice(1)) {
    const c: Record<string, { v: string; fuso?: string }[]> = {}
    for (const l of bloco.split('END:VEVENT')[0].split(/\r?\n/)) { const m = l.match(/^([A-Z-]+)((?:;[^:"]*(?:"[^"]*")?)*):(.*)$/); if (m) (c[m[1]] ??= []).push({ v: m[3], fuso: m[2].match(/TZID="?([^";]+)/)?.[1] }) }
    const i = c.DTSTART && quando(c.DTSTART[0].v, c.DTSTART[0].fuso); if (!i) continue
    const f = c.DTEND && quando(c.DTEND[0].v, c.DTEND[0].fuso), r = c.RECURRENCE_ID ?? c['RECURRENCE-ID'], rd = r && quando(r[0].v, r[0].fuso)
    brutos.push({ uid: c.UID?.[0].v ?? '', nome: texto(c.SUMMARY?.[0].v ?? '') || 'Sem título', onde: texto(c.LOCATION?.[0].v ?? '') || undefined, ini: i.d, dia: i.dia, dura: f ? f.d.getTime() - i.d.getTime() : i.dia ? 864e5 : 0, regra: c.RRULE && Object.fromEntries(c.RRULE[0].v.split(';').map(x => x.split('=') as [string, string])), fora: new Set((c.EXDATE ?? []).flatMap(x => x.v.split(',').map(v => quando(v, x.fuso)).flatMap(y => y ? [chave(y.d)] : []))), refaz: rd ? chave(rd.d) : undefined, cancelado: c.STATUS?.[0].v === 'CANCELLED' })
  }
  const refeitos = new Set(brutos.filter(b => b.refaz).map(b => `${b.uid}|${b.refaz}`)), out: Evento[] = [], hm = (d: Date) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
  for (const b of brutos) {
    if (b.cancelado) continue
    for (const d of b.refaz ? [b.ini] : datas(b, ate)) {
      if (b.fora.has(chave(d)) || !b.refaz && refeitos.has(`${b.uid}|${chave(d)}`)) continue
      const fim = new Date(d.getTime() + b.dura); if (d >= ate || fim < de || b.dia && fim <= de) continue
      const n = b.dia ? Math.max(1, Math.round(b.dura / 864e5)) : 1
      for (let k = 0; k < n; k++) { const data = mais(iso(d), k); if (data < hoje || data >= iso(ate)) continue; out.push({ id: `${b.uid}|${data}|${hm(d)}`, nome: b.nome, data, ...(b.dia ? {} : { ini: hm(d), fim: hm(fim) }), ...(b.onde ? { onde: b.onde } : {}) }) }
    }
  }
  return out.sort((a, b) => (a.data + (a.ini ?? '')).localeCompare(b.data + (b.ini ?? ''))).slice(0, 400)
}
/** só aceita o endereço secreto do Google Agenda */
export const enderecoValido = (u: string) => /^https:\/\/calendar\.google\.com\/calendar\/ical\/[^\s]+\.ics$/.test(u.trim())
