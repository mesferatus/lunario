const MAIORES: [string, string][] = [
  ['O Louco', 'começo, salto, leveza'], ['O Mago', 'vontade, recursos, ação'], ['A Sacerdotisa', 'intuição, silêncio, mistério'], ['A Imperatriz', 'criação, cuidado, abundância'], ['O Imperador', 'estrutura, limite, firmeza'], ['O Hierofante', 'tradição, ensino, sentido'],
  ['Os Enamorados', 'escolha, vínculo, valores'], ['O Carro', 'direção, foco, avanço'], ['A Força', 'coragem mansa, paciência'], ['O Eremita', 'recolhimento, busca, luz própria'], ['A Roda da Fortuna', 'ciclos, virada, movimento'], ['A Justiça', 'equilíbrio, verdade, consequência'],
  ['O Enforcado', 'pausa, outro ponto de vista'], ['A Morte', 'fim de ciclo, passagem'], ['A Temperança', 'mistura, medida, calma'], ['O Diabo', 'apego, desejo, sombra'], ['A Torre', 'ruptura, revelação'], ['A Estrela', 'esperança, inspiração, cura'],
  ['A Lua', 'sonho, dúvida, inconsciente'], ['O Sol', 'clareza, alegria, vida'], ['O Julgamento', 'chamado, despertar'], ['O Mundo', 'conclusão, inteireza'],
]
const NAIPES: [string, string][] = [['Paus', 'energia, impulso, projetos'], ['Copas', 'emoção, afeto, intuição'], ['Espadas', 'mente, palavra, decisão'], ['Ouros', 'corpo, trabalho, matéria']]
const NUMEROS = ['Ás', 'Dois', 'Três', 'Quatro', 'Cinco', 'Seis', 'Sete', 'Oito', 'Nove', 'Dez', 'Valete', 'Cavaleiro', 'Rainha', 'Rei']
export interface Carta { nome: string; ideia: string; naipe?: string; numero: string }
const ROMANOS = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI']
export const CARTAS: Carta[] = [
  ...MAIORES.map(([nome, ideia], i) => ({ nome, ideia, numero: ROMANOS[i] })),
  ...NAIPES.flatMap(([n, ideia]) => NUMEROS.map((x, i) => ({ nome: `${x} de ${n}`, ideia, naipe: n, numero: i < 10 ? ROMANOS[i + 1] : x[0] }))),
]
export function sortear(quantas = 1) {
  const m = [...CARTAS], r: { carta: string; virada: boolean }[] = [], n = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32
  for (let i = 0; i < quantas; i++) r.push({ carta: m.splice(Math.floor(n() * m.length), 1)[0].nome, virada: n() < .5 })
  return r
}
