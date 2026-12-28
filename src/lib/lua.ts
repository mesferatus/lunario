/** Fase real da lua, calculada no aparelho a partir de uma lua nova conhecida (06/01/2000, 18h14 UTC). */
export const MES_LUNAR = 29.530588853
const NOVA = Date.UTC(2000, 0, 6, 18, 14)
const NOMES = ['lua nova', 'lua crescente', 'quarto crescente', 'crescente gibosa', 'lua cheia', 'minguante gibosa', 'quarto minguante', 'lua minguante']

export function fase(d: Date) {
  const idade = (((d.getTime() - NOVA) / 864e5) % MES_LUNAR + MES_LUNAR) % MES_LUNAR
  const giro = idade / MES_LUNAR
  return { idade, giro, luz: (1 - Math.cos(giro * 2 * Math.PI)) / 2, nome: NOMES[Math.round(giro * 8) % 8] }
}

/** próxima vez que a lua chega a um ponto do ciclo (0 nova, 0.5 cheia) */
export function proxima(d: Date, alvo: 0 | 0.5) {
  const { giro } = fase(d), falta = ((alvo - giro) % 1 + 1) % 1
  return new Date(d.getTime() + falta * MES_LUNAR * 864e5)
}

/** contorno da parte iluminada: g vai de 0 (nova) a 0.5 (cheia) a 1 (nova de novo) */
export function desenhoLuz(g: number, x: number, y: number, r: number) {
  const giro = ((g % 1) + 1) % 1, k = Math.cos(giro * 2 * Math.PI), crescendo = giro <= 0.5
  const fora = crescendo ? 1 : 0, dentro = (k > 0) === crescendo ? 0 : 1
  return `M${x} ${y - r}A${r} ${r} 0 0 ${fora} ${x} ${y + r}A${(Math.abs(k) * r).toFixed(2)} ${r} 0 0 ${dentro} ${x} ${y - r}Z`
}
