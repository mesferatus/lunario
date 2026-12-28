export interface Cores { fundo: string; papel: string; papel2: string; linha: string; tinta: string; tinta2: string; acento: string; sobre: string; acento2: string }

const partes = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
/** t = 0 dá a primeira cor, 1 dá a segunda */
export const mistura = (a: string, b: string, t: number) => { const x = partes(a), y = partes(b); return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')}` }
export const luz = (hex: string) => { const [r, g, b] = partes(hex).map(v => v / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
export const contraste = (a: string, b: string) => { const [x, y] = [luz(a), luz(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
/** empurra a cor na direção de "para" só até dar leitura em todos os fundos */
const legivel = (cor: string, fundos: string[], para: string, minimo: number) => { let c = cor; for (let i = 1; i <= 20 && fundos.some(f => contraste(c, f) < minimo); i++) c = mistura(cor, para, i / 20); return c }

/** De quatro cores saem todas as outras, sempre com contraste de leitura. É o que permite montar um tema próprio. */
export function derivar(fundo: string, tinta0: string, acento0: string, segundo0: string): Cores {
  const meio = contraste(fundo, '#ffffff') > contraste(fundo, '#000000'), para = meio ? '#ffffff' : '#000000'
  // um fundo de luz média não deixa texto nenhum bem legível: escurece ou clareia até deixar
  for (let i = 0; i < 20 && contraste(fundo, para) < 13; i++) fundo = mistura(fundo, meio ? '#000000' : '#ffffff', .1)
  const papel = meio ? mistura(fundo, tinta0, .055) : mistura(fundo, '#ffffff', .72), papel2 = mistura(fundo, meio ? tinta0 : acento0, meio ? .115 : .09), fs = [fundo, papel, papel2]
  const tinta = legivel(tinta0, fs, para, 8), acento = legivel(acento0, fs, para, 4.7), escuro = mistura(acento, '#000000', .85)
  return { fundo, papel, papel2, linha: mistura(fundo, tinta, .26), tinta, tinta2: legivel(mistura(tinta, fundo, .36), fs, para, 4.8), acento, sobre: contraste(escuro, acento) >= 4.6 ? escuro : contraste('#000000', acento) >= contraste('#ffffff', acento) ? '#000000' : '#ffffff', acento2: legivel(segundo0, fs, para, 4.7) }
}
