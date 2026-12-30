import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import { vibrar as treme } from '../lib/nativo'
import { tocar } from '../lib/som'
import { Luma, type DaLuma, type Humor } from './Luma'
import { magia, TRUQUES, type Magia } from './magia'
import { desenhoDoSimbolo, seloDe } from '../dados/selos'

type Po = 'estrela' | 'coracao' | 'nota' | 'poeira'
interface Passo { q: Keyframe[]; ms: number; po?: [Po, number]; rosto?: Humor; magia?: Magia }
const t = (x: number, y: number, giro = 0, sx = 1, sy = sx): Keyframe => ({ transform: `translate(${x}%, ${y}%) rotate(${giro}deg) scale(${sx}, ${sy})` })
const Z = t(0, 0)
/** tudo o que ela sabe fazer no lugar; as distâncias são em % do tamanho dela */
const GESTOS = {
  pulinho: { q: [Z, t(0, -30, 0, .95, 1.08), t(0, 0, 0, 1.12, .88), t(0, -11), Z], ms: 700 },
  giro: { q: [Z, { transform: 'rotate(360deg)' }], ms: 800 },
  aceno: { q: [Z, t(0, 0, -13), t(0, 0, 12), t(0, 0, -10), t(0, 0, 8), Z], ms: 900 },
  geleia: { q: [Z, t(0, 6, 0, 1.22, .8), t(0, -4, 0, .87, 1.14), t(0, 1, 0, 1.08, .94), Z], ms: 800 },
  flutua: { q: [Z, t(4, -32, -5), t(-4, -28, 5), t(3, -32, -2), Z], ms: 2300, po: ['estrela', 4] },
  mortal: { q: [Z, t(0, -52, -170), t(0, -40, -340), { transform: 'translate(0%, 0%) rotate(-360deg) scale(1.1, .85)' }, { transform: 'rotate(-360deg)' }], ms: 950, po: ['estrela', 6], rosto: 'festa' },
  some: { q: [Z, { transform: 'scale(.12)', opacity: 0 }, { transform: 'scale(.12)', opacity: 0 }, t(0, 0, 0, 1.18), Z], ms: 1500, po: ['estrela', 6] },
  espirro: { q: [Z, t(0, -6, -5, .95, 1.1), t(0, -7, -6, .94, 1.12), t(10, 4, 8, 1.1, .86), Z], ms: 1000, po: ['poeira', 5], rosto: 'susto' },
  canta: { q: [Z, t(0, -6, -7), t(0, 0, 7), t(0, -6, -7), t(0, 0, 7), Z], ms: 2000, po: ['nota', 5], rosto: 'festa' },
  estica: { q: [Z, t(0, -10, 0, .88, 1.2), t(0, -9, 0, .9, 1.18), t(0, 3, 0, 1.06, .93), Z], ms: 1400 },
  reverencia: { q: [Z, t(0, 9, 0, 1.08, .84), t(0, 9, 0, 1.08, .84), Z], ms: 1100 },
  passeio: { q: [Z, t(28, -14, 7), t(56, 0), t(84, -14, 7), t(84, 0), t(56, -14, -7), t(28, 0), t(12, -10, -5), Z], ms: 2700 },
  // só dela: a sombra passa na frente e a luz volta
  eclipse: { q: [{ filter: 'brightness(1)' }, { filter: 'brightness(.22) saturate(.6)' }, { filter: 'brightness(.22) saturate(.6)' }, { filter: 'brightness(1.35)' }, { filter: 'brightness(1)' }], ms: 2400, po: ['estrela', 7] },
  carinho: { q: [Z, t(0, -4, -4, 1.14), t(0, -2, 4, 1.08), Z], ms: 1000, po: ['coracao', 6], rosto: 'amor' },
  viva: { q: [Z, t(0, -38, -9), t(0, 0, 0, 1.1, .9), t(0, -22, 9), Z], ms: 900, po: ['estrela', 8], rosto: 'festa' },
  danca: { q: [Z, t(-20, -14, -15), t(0, 0), t(20, -14, 15), t(0, 0), t(-20, -14, -15), t(0, 0), t(20, -14, 15), t(0, 0, 0, 1.14, .86), t(0, -30, 180, 1.08), t(0, 0, 360, 1.14, .86), t(-12, -6, 342), t(12, -6, 378), t(0, -32, 360, 1.1), { transform: 'rotate(360deg)' }], ms: 4300, po: ['nota', 8], rosto: 'festa' },
  cochilo: { q: [Z, t(0, 4, 3, 1.04, .96), t(0, 0, 3), t(0, 4, 3, 1.04, .96), Z], ms: 4200, rosto: 'sono' },
  // com o símbolo do tema em volta (magia.ts)
  circulo: { q: [Z, t(0, -10, 0, 1.06), t(0, -14, 0, 1.08), t(0, -10, 0, 1.06), Z], ms: 2800, magia: 'circulo' },
  orbita: { q: [Z, t(0, -7, -6), t(0, 0, 6), t(0, -7, -6), t(0, 0, 6), Z], ms: 3000, magia: 'orbita' },
  bolha: { q: [Z, t(-5, -22, -6), t(6, -34, 6), t(-4, -24, -4), Z], ms: 2800, magia: 'bolha' },
  chuvinha: { q: [Z, t(0, 0, -8), t(0, -5, 8), t(0, 0, -8), t(0, -5, 8), Z], ms: 2600, magia: 'chuvinha', rosto: 'festa' },
  brota: { q: [Z, t(0, 7, 0, 1.12, .86), t(0, -14, 0, .95, 1.07), t(0, 0, 5), t(0, 0, -5), Z], ms: 2900, magia: 'brota' },
  arco: { q: [Z, t(-9, 0, -14), t(9, 0, 14), t(0, -9), Z], ms: 2900, magia: 'arco', rosto: 'festa' },
  cartas: { q: [Z, t(0, 5, 0, 1.05, .94), t(0, 0, -7), t(0, 0, 7), Z], ms: 2900, magia: 'cartas' },
  malabares: { q: [Z, t(-7, 0, -7), t(7, 0, 7), t(-7, 0, -7), t(7, 0, 7), t(-7, 0, -7), t(7, 0, 7), Z], ms: 3000, magia: 'malabares' },
  caldeirao: { q: [Z, t(0, -20, 0), t(0, -20, -9), t(0, -20, 9), t(0, -20, -9), t(0, -20, 0), Z], ms: 2900, magia: 'caldeirao' },
  fogos: { q: [Z, t(0, -16), Z, t(0, -22), Z, t(0, -16), Z], ms: 2300, magia: 'fogos', rosto: 'festa' },
  gemeas: { q: [Z, t(0, -20), Z, t(0, -20), Z, t(0, -20), Z], ms: 2600, magia: 'gemeas', rosto: 'festa' },
  vassoura: { q: [Z, t(0, -22, -8), t(-60, -34, -10), t(-95, -10, 6), t(-40, -26, 10), t(20, -18, 4), Z], ms: 3000, magia: 'vassoura', rosto: 'festa' },
} satisfies Record<string, Passo>
export type Gesto = keyof typeof GESTOS | 'voo'
const SOZINHA: Gesto[] = ['pulinho', 'giro', 'aceno', 'aceno', 'geleia', 'flutua', 'mortal', 'some', 'espirro', 'canta', 'estica', 'reverencia', 'passeio', 'passeio', 'eclipse', 'danca']
const SURPRESA: Gesto[] = [...SOZINHA, ...TRUQUES.map(x => x[0]), 'carinho', 'viva', 'voo']
const temaNaTela = () => document.documentElement.dataset.tema ?? ''
/** o gesto preferido dela no tema em uso */
export const truqueDoTema = (tema = temaNaTela()): Gesto => seloDe(tema)?.truque ?? 'eclipse'
const um = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)]
/** pede um gesto à Luma de qualquer lugar do app */
export const lumaFaz = (g: Gesto | 'surpresa' | 'tema') => { dispatchEvent(new CustomEvent('lunario:luma', { detail: g === 'surpresa' ? um(SURPRESA) : g === 'tema' ? truqueDoTema() : g })) }

const parada = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('pouco')
interface Lugar { x: number; y: number; w: number }
const lugarDe = (el?: Element | null): Lugar | undefined => { const r = el?.getBoundingClientRect(); return r?.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width } : undefined }
/** as Lumas na tela, da mais antiga à mais nova: só a última visível responde */
const vivas: HTMLElement[] = []
let saida: (Lugar & { em: number }) | undefined

/** camada por cima de tudo, até das folhas: some quando fica vazia */
function camada() {
  let c = document.querySelector<HTMLElement>('.luma-ceu')
  if (!c) { c = document.createElement('div'); c.className = 'luma-ceu'; c.setAttribute('aria-hidden', 'true'); c.setAttribute('popover', 'manual'); document.body.append(c); try { c.showPopover() } catch { c.removeAttribute('popover') } }
  return c
}
const tirar = (x: Element) => { const c = x.parentElement; x.remove(); if (c && !c.childElementCount) c.remove() }
const FORMA: Record<Po, string> = { estrela: 'M12 1l2.600 8.400L23 12l-8.400 2.600L12 23l-2.600-8.400L1 12l8.400-2.600Z', coracao: 'M12 21C2 14 2 5 8 5q3 0 4 3 1-3 4-3c6 0 6 9-4 16Z', nota: 'M9 4l11-2v13a3.500 3 0 1 1-2-2.700V6L11 7.300V18a3.500 3 0 1 1-2-2.700Z', poeira: 'M12 6a6 6 0 1 0 .1 0' }
function soltar(em: Lugar, tipo: Po, n: number) {
  if (parada()) return
  const c = camada()
  for (let i = 0; i < n; i++) {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), a = Math.random() * Math.PI * 2, sobe = tipo === 'coracao' || tipo === 'nota', l = em.w * (.45 + Math.random() * .6), dx = sobe ? (Math.random() - .5) * em.w * 1.3 : Math.cos(a) * l, dy = sobe ? -em.w * (.55 + Math.random() * .6) : Math.sin(a) * l
    const doTema = tipo === 'estrela' && i % 2 === 1 && !!seloDe(temaNaTela())
    p.setAttribute('viewBox', '0 0 24 24'); p.setAttribute('class', `po po-${doTema ? 'tema' : tipo}`); p.style.left = `${em.x}px`; p.style.top = `${em.y}px`; p.innerHTML = doTema ? desenhoDoSimbolo(temaNaTela()) : `<path d="${FORMA[tipo]}"/>`; c.append(p)
    p.animate([{ transform: 'translate(-50%, -50%) scale(.3)', opacity: 0 }, { opacity: 1, offset: .25 }, { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1) rotate(${sobe ? 0 : 120}deg)`, opacity: 0 }], { duration: 800 + Math.random() * 400, delay: tipo === 'nota' ? i * 230 : 0, easing: 'ease-out', fill: 'both' }).onfinish = () => tirar(p)
  }
}

/**
 * A Luma que se controla com a mão: arraste para onde quiser e, ao soltar, ela volta voando como um cometa.
 * Toque chama `aoTocar`, segurar é carinho, dois toques é dança. Sozinha ela faz gestos e cochila.
 */
export function LumaViva({ aoTocar, rotulo, humor = 'animada', tamanho = 46, chega, ...resto }: DaLuma & { aoTocar: () => void; rotulo: string; /** vem voando de onde a outra Luma estava */ chega?: boolean }) {
  const el = useRef<HTMLButtonElement>(null), corpo = useRef<HTMLSpanElement>(null), [rosto, setRosto] = useState<Humor>(), [dorme, setDorme] = useState(false)
  const solta = useRef<HTMLElement>(), vez = useRef(0), ocupada = useRef(false), mao = useRef<{ x: number; y: number; vx: number; ux: number; segura?: number }>(), usou = useRef(false)
  // pequena no canto, ela cresce na mão para não sumir debaixo do dedo
  const maior = tamanho < 80 ? 1.6 : 1.1
  const cara = rosto ?? (dorme ? 'sono' : humor)

  const largar = () => { if (solta.current) tirar(solta.current); solta.current = undefined; corpo.current?.style.removeProperty('opacity'); ocupada.current = false }
  /** a Luma sai do lugar: uma cópia vai para a camada de cima, para não ser cortada pelo menu nem pela folha */
  const sair = () => {
    const r = corpo.current!.getBoundingClientRect(), g = document.createElement('div'); g.className = 'luma-solta'
    Object.assign(g.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` }); g.append(corpo.current!.firstElementChild!.cloneNode(true)); camada().append(g)
    corpo.current!.getAnimations().forEach(a => a.cancel()); corpo.current!.style.opacity = '0'; solta.current = g; ocupada.current = true
    return g
  }
  // o rosto mudou no meio do voo: a cópia acompanha
  useLayoutEffect(() => { const s = corpo.current?.firstElementChild; if (solta.current && s) solta.current.querySelector('.luma')?.replaceWith(s.cloneNode(true)) }, [cara])

  const voltar = async (dx: number, dy: number, escala = 1) => {
    const eu = ++vez.current, g = solta.current ?? sair(), longe = Math.hypot(dx, dy)
    if (parada() || longe < 4) { largar(); setRosto(undefined); return }
    setRosto('festa'); tocar('luma')
    const cauda = document.createElement('i'); cauda.className = 'luma-cauda'; cauda.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`; g.prepend(cauda)
    const incl = Math.max(-28, Math.min(28, -dx / 9)), rastro = setInterval(() => { const l = lugarDe(g); if (l) soltar({ ...l, w: l.w * .7 }, 'estrela', 1) }, 55)
    try {
      await g.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${escala})` }, { transform: `translate(${dx * .96}px, ${dy * .96 - 6}px) rotate(${incl}deg) scale(${escala})`, offset: .16 }, { transform: `translate(${-dx * .05}px, ${-dy * .05}px) rotate(${incl / 2}deg)`, offset: .82 }, { transform: 'none' }], { duration: Math.min(1100, 480 + longe * .75), easing: 'ease-in-out' }).finished
    } catch { return } finally { clearInterval(rastro); cauda.remove() }
    if (eu !== vez.current) return
    largar(); setRosto(undefined); treme(10)
    const l = lugarDe(corpo.current); if (l) soltar(l, 'estrela', 6)
    corpo.current?.animate([t(0, 9, 0, 1.18, .78), t(0, -5, 0, .94, 1.1), Z], { duration: 420, easing: 'ease-out' })
  }

  /** Troca de casa, do canto para a janela e de volta: sai na hora, sem sumir, e segue a casa nova mesmo com a folha ainda subindo. */
  const chegar = (de: Lugar) => {
    const c = corpo.current!, eu = ++vez.current, janela = c.closest('dialog'), dura = 620; let ini = 0, rastro = 0, g: HTMLElement | undefined
    c.style.opacity = '0'; ocupada.current = true
    const quadro = (agora: number) => {
      if (eu !== vez.current) return
      if (janela && !janela.open) { requestAnimationFrame(quadro); return }
      const l = lugarDe(c); if (!l) { largar(); return }
      if (!g) {
        g = document.createElement('div'); g.className = 'luma-solta'; Object.assign(g.style, { left: '0', top: '0', width: `${l.w}px`, height: `${c.getBoundingClientRect().height}px` }); g.append(c.firstElementChild!.cloneNode(true)); const ceu = camada()
        // sem a camada de cima, a janela esconderia o voo: ela já aparece em casa
        if (janela && !ceu.hasAttribute('popover')) { largar(); return }
        ceu.append(g); solta.current = g; ini = agora; tocar('luma')
      }
      const k = Math.min(1, (agora - ini) / dura), f = k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2, arco = Math.sin(Math.PI * f) * Math.min(36, Math.abs(l.y - de.y) * .1), x = de.x + (l.x - de.x) * f + arco, y = de.y + (l.y - de.y) * f, w = de.w + (l.w - de.w) * f
      g.style.transform = `translate(${x - g.offsetWidth / 2}px, ${y - g.offsetHeight / 2}px) rotate(${Math.sin(Math.PI * f) * (l.x > de.x ? 12 : -12)}deg) scale(${w / g.offsetWidth})`
      if (k < 1) { if (agora - rastro > 60) { rastro = agora; soltar({ x, y, w: w * .7 }, 'estrela', 1) } requestAnimationFrame(quadro); return }
      largar(); c.animate([t(0, 7, 0, 1.12, .86), t(0, -4, 0, .96, 1.06), Z], { duration: 340, easing: 'ease-out' }); soltar(l, 'estrela', 5)
    }
    requestAnimationFrame(quadro)
  }

  /** `manda`: pedido de alguém, interrompe o que ela estiver fazendo; sozinha, espera a vez */
  const faz = async (g: Gesto, manda = false) => {
    const c = corpo.current; if (!c || !c.getClientRects().length || (ocupada.current && !manda) || (mao.current && solta.current)) return
    if (ocupada.current) { vez.current++; largar(); setRosto(undefined); c.getAnimations().forEach(a => a.cancel()) }
    setDorme(false)
    if (g === 'voo') {
      if (parada()) return
      const eu = ++vez.current, s = sair(), l = lugarDe(s)!, lado = l.x > innerWidth / 2 ? -1 : 1, alto = l.y > innerHeight / 2 ? -1 : 1, rx = Math.min(innerWidth * .32, 260) * lado, ry = Math.min(innerHeight * .24, 200) * alto
      setRosto('festa'); tocar('luma'); const rastro = setInterval(() => { const x = lugarDe(s); if (x) soltar({ ...x, w: x.w * .7 }, 'estrela', 1) }, 60)
      try { await s.animate([{ transform: 'none' }, { transform: `translate(${rx}px, ${ry * .35}px) rotate(${120 * lado}deg)` }, { transform: `translate(${rx * 1.25}px, ${ry}px) rotate(${220 * lado}deg)` }, { transform: `translate(${rx * .35}px, ${ry * .9}px) rotate(${300 * lado}deg)` }, { transform: `rotate(${360 * lado}deg)` }], { duration: 1900, easing: 'ease-in-out' }).finished } catch { /* pega no meio do voo */ } finally { clearInterval(rastro) }
      if (eu === vez.current) { largar(); setRosto(undefined) }
      return
    }
    const p: Passo = GESTOS[g], eu = ++vez.current; ocupada.current = true
    if (p.rosto) setRosto(p.rosto)
    const l = lugarDe(c); if (p.po && l) soltar(l, ...p.po)
    if (p.magia && l && !parada()) magia(p.magia, l, temaNaTela(), camada(), tirar, () => c.firstElementChild?.cloneNode(true), p.q)
    try { if (parada()) await new Promise(ok => setTimeout(ok, 900)); else await c.animate(p.q, { duration: p.ms, easing: 'linear' }).finished } catch { /* interrompida */ }
    if (eu === vez.current) { ocupada.current = false; setRosto(undefined) }
  }

  // pedidos do app: responde a Luma mais nova que estiver à vista
  const atual = useRef(faz); useEffect(() => { atual.current = faz })
  useEffect(() => {
    const eu = el.current!, ouve = (x: Event) => { if (vivas.filter(v => v.getClientRects().length).at(-1) === eu) void atual.current((x as CustomEvent<Gesto>).detail, true) }
    addEventListener('lunario:luma', ouve); return () => removeEventListener('lunario:luma', ouve)
  }, [])
  // os olhos seguem o dedo ou o mouse; parada, faz um gesto de vez em quando e depois de 2 min cochila
  useEffect(() => {
    let quando = Date.now(), quadro = 0, tempo: ReturnType<typeof setTimeout>
    const mexeu = (x: globalThis.PointerEvent) => { quando = Date.now(); setDorme(false); cancelAnimationFrame(quadro); quadro = requestAnimationFrame(() => { const l = lugarDe(el.current); if (!l) return; const dx = x.clientX - l.x, dy = x.clientY - l.y, d = Math.hypot(dx, dy) || 1, f = Math.min(1, d / 160); el.current!.style.setProperty('--ox', `${dx / d * f * 3.4}px`); el.current!.style.setProperty('--oy', `${dy / d * f * 2.6}px`) }) }
    const gira = () => { tempo = setTimeout(() => { if (document.visibilityState === 'visible' && !parada()) { if (Date.now() - quando > 120_000) setDorme(true); else if (vivas.filter(v => v.getClientRects().length).at(-1) === el.current) void atual.current(Math.random() < .3 ? truqueDoTema() : um(SOZINHA)) } gira() }, 10_000 + Math.random() * 10_000) }
    addEventListener('pointermove', mexeu, { passive: true }); addEventListener('pointerdown', mexeu, { passive: true }); gira()
    return () => { clearTimeout(tempo); cancelAnimationFrame(quadro); removeEventListener('pointermove', mexeu); removeEventListener('pointerdown', mexeu) }
  }, [])
  // useLayoutEffect: na saída o lugar precisa ser medido antes de o elemento sumir da página
  useLayoutEffect(() => {
    const eu = el.current!, de = saida && Date.now() - saida.em < 1500 ? saida : undefined; vivas.push(eu); saida = undefined
    // a janela fechou e o foco ficou solto: ele volta para a Luma
    const foco = de && chega ? setTimeout(() => { if (document.activeElement === document.body) eu.focus({ preventScroll: true }) }, 60) : undefined
    if (chega && de && !parada()) chegar(de)
    return () => { clearTimeout(foco); vez.current++; vivas.splice(vivas.indexOf(eu), 1); const l = lugarDe(solta.current ?? eu); if (l) saida = { ...l, em: Date.now() }; largar() }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // o toque espera um instante para saber se vem outro: dois toques são a dança
  const espera = useRef<ReturnType<typeof setTimeout>>(), toque = (x: MouseEvent) => {
    if (usou.current) { usou.current = false; return }
    clearTimeout(espera.current); if (!x.detail) return aoTocar()
    if (x.detail > 1) { if (x.detail === 2) void faz('danca', true); return }
    espera.current = setTimeout(aoTocar, 230)
  }
  useEffect(() => () => clearTimeout(espera.current), [])

  const pega = (x: PointerEvent) => { if (x.button) return; usou.current = false; el.current!.setPointerCapture(x.pointerId); mao.current = { x: x.clientX, y: x.clientY, vx: 0, ux: x.clientX, segura: window.setTimeout(() => { usou.current = true; treme(12); void faz('carinho', true) }, 520) } }
  const leva = (x: PointerEvent) => {
    const m = mao.current; if (!m) return
    const dx = x.clientX - m.x, dy = x.clientY - m.y
    if (!m.segura && !solta.current) return
    if (m.segura) { if (Math.hypot(dx, dy) < 7) return; clearTimeout(m.segura); m.segura = undefined; usou.current = true; vez.current++; largar(); setDorme(false); sair(); setRosto('susto'); treme(6) }
    m.vx = m.vx * .7 + (x.clientX - m.ux) * .3; m.ux = x.clientX
    solta.current!.style.transform = `translate(${dx}px, ${dy}px) rotate(${Math.max(-25, Math.min(25, m.vx * 2.4))}deg) scale(${maior})`
  }
  const solte = (x: PointerEvent) => { const m = mao.current; mao.current = undefined; if (!m) return; clearTimeout(m.segura); if (solta.current && usou.current && !m.segura) void voltar(x.clientX - m.x, x.clientY - m.y, maior) }

  return <button ref={el} type="button" className="luma-botao luma-viva" aria-label={rotulo} onPointerDown={pega} onPointerMove={leva} onPointerUp={solte} onPointerCancel={solte} onContextMenu={x => x.preventDefault()}
    onPointerEnter={x => { if (x.pointerType === 'mouse' && Math.random() < .3) void faz('geleia') }} onClick={toque}>
    <span ref={corpo} className="luma-corpo"><Luma {...resto} humor={cara} tamanho={tamanho} /></span></button>
}
