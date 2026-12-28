/** Cada tema junta cores, letra dos títulos, desenho de fundo, paisagem do céu e a roupinha da Luma. */
export type Cena = 'bosque' | 'arcos' | 'torre' | 'montanhas' | 'dunas' | 'mar' | 'jardim'
export type Motivo = 'folhas' | 'sol' | 'chaves' | 'hibisco' | 'estrelas' | 'luas' | 'ondas' | 'cristais' | 'petalas'
export type Roupa = 'broto' | 'coroa' | 'chapeu' | 'flor' | 'estrela' | 'halo' | 'concha' | 'cristal' | 'nenhuma'
export interface Tema { id: string; nome: string; escuro: boolean; frase: string; fonte: Fonte; cena: Cena; motivo: Motivo; roupa: Roupa; cor: Cores }
export type Fonte = 'fell' | 'philosopher' | 'grenze' | 'marcellus' | 'metamorphous'
export interface Cores { fundo: string; papel: string; papel2: string; linha: string; tinta: string; tinta2: string; acento: string; sobre: string; acento2: string }

export const FONTES: Record<Fonte, { familia: string; escala: number }> = {
  fell: { familia: "'IM Fell DW Pica'", escala: 1.06 },
  philosopher: { familia: "'Philosopher'", escala: 1 },
  grenze: { familia: "'Grenze Gotisch Variable'", escala: 1.2 },
  marcellus: { familia: "'Marcellus'", escala: 0.98 },
  metamorphous: { familia: "'Metamorphous'", escala: 0.86 },
}
const c = (s: string): Cores => { const [fundo, papel, papel2, linha, tinta, tinta2, acento, sobre, acento2] = s.split(' ').map(x => `#${x}`); return { fundo, papel, papel2, linha, tinta, tinta2, acento, sobre, acento2 } }

export const TEMAS: Tema[] = [
  { id: 'bosque', nome: 'Bosque da lua', escuro: true, frase: 'Musgo, pinheiros e luz dourada', fonte: 'fell', cena: 'bosque', motivo: 'folhas', roupa: 'broto', cor: c('0f1f19 172a22 20372d 3a5846 eef3e6 a9bda9 dfca80 1b2416 8fc49a') },
  { id: 'taro', nome: 'Noite de tarô', escuro: true, frase: 'Violeta profundo e ouro velho', fonte: 'philosopher', cena: 'arcos', motivo: 'sol', roupa: 'coroa', cor: c('17122b 211a3b 2c244c 4a3d72 f3ecfb b9aed6 e0b84f 221a08 b79cf0') },
  { id: 'grimorio', nome: 'Grimório', escuro: true, frase: 'Couro, brasa e letra antiga', fonte: 'grenze', cena: 'torre', motivo: 'chaves', roupa: 'chapeu', cor: c('1a1210 261a17 33231f 5a4037 f3e6d6 c3a893 e8965f 2a1007 cdb67e') },
  { id: 'hibisco', nome: 'Hibisco', escuro: true, frase: 'A flor vermelha das oferendas', fonte: 'marcellus', cena: 'montanhas', motivo: 'hibisco', roupa: 'flor', cor: c('1b0d14 2a141e 39202b 633848 fbe9ea d0a3ab f57c8e 2a060d e8b04a') },
  { id: 'aurora', nome: 'Aurora', escuro: true, frase: 'Véus verdes num céu gelado', fonte: 'philosopher', cena: 'montanhas', motivo: 'estrelas', roupa: 'estrela', cor: c('0b1a24 122630 1a343f 2f525e e8f6f4 9dbfc2 6fe0b4 05231a c69bf2') },
  { id: 'eclipse', nome: 'Eclipse', escuro: true, frase: 'Carvão com um anel de cobre', fonte: 'metamorphous', cena: 'dunas', motivo: 'luas', roupa: 'halo', cor: c('121212 1d1b1a 292624 4b443e f4efe8 b5aba0 f09a58 2a1203 d9d0c3') },
  { id: 'mare', nome: 'Maré alta', escuro: true, frase: 'Mar noturno e areia clara', fonte: 'marcellus', cena: 'mar', motivo: 'ondas', roupa: 'concha', cor: c('081a2b 0f2740 183653 2f557a e7f1fa 9db8d0 7cc4f0 05202f f0c9a0') },
  { id: 'ametista', nome: 'Ametista', escuro: true, frase: 'Cristais, incenso e hortelã', fonte: 'metamorphous', cena: 'torre', motivo: 'cristais', roupa: 'cristal', cor: c('1d1028 2a1938 382449 5e4175 f6ebfb c6a8d6 dfa3f3 2b0b38 8fd6c9') },
  { id: 'herbario', nome: 'Herbário', escuro: false, frase: 'Folhas prensadas em papel verde', fonte: 'fell', cena: 'bosque', motivo: 'folhas', roupa: 'broto', cor: c('e9eedb f8faf0 dce5cb b5c39f 1e2c20 465946 2a6241 ffffff 8a4f18') },
  { id: 'alvorada', nome: 'Alvorada', escuro: false, frase: 'Pêssego, rosa e primeiro sol', fonte: 'philosopher', cena: 'jardim', motivo: 'petalas', roupa: 'flor', cor: c('fbe6dd fff6f1 f5d5c8 e0ab99 3a1f24 744549 a83250 ffffff 7e4f0e') },
  { id: 'nevoa', nome: 'Névoa', escuro: false, frase: 'Manhã cinza-azulada, bem quieta', fonte: 'marcellus', cena: 'montanhas', motivo: 'luas', roupa: 'estrela', cor: c('e4e8f3 f7f8fd d5daeb aeb7d3 22263c 4e5675 434ea0 ffffff 82427e') },
  { id: 'papiro', nome: 'Papiro', escuro: false, frase: 'Almanaque velho, tinta de ferrugem', fonte: 'grenze', cena: 'dunas', motivo: 'sol', roupa: 'coroa', cor: c('ecdfc0 f9f1db dfcea6 bfa874 33240f 634d2a 863a18 ffffff 35564a') },
  { id: 'lavanda', nome: 'Lavanda', escuro: false, frase: 'Sachê, linho e fim de tarde', fonte: 'metamorphous', cena: 'jardim', motivo: 'cristais', roupa: 'cristal', cor: c('eee5f6 fbf8fe e1d3ee c0a8d8 2d1c3f 5f4777 743a99 ffffff 28685a') },
  { id: 'orvalho', nome: 'Orvalho', escuro: false, frase: 'Água fresca e barro', fonte: 'philosopher', cena: 'mar', motivo: 'ondas', roupa: 'concha', cor: c('daeeeb f4fbfa c7e1dd 96c1bb 10302f 385e5c 116461 ffffff 96411f') },
]
export const temaDe = (id: string) => TEMAS.find(t => t.id === id) ?? TEMAS[0]

const M: Record<Motivo, string> = {
  folhas: '<path d="M20 74C20 50 34 36 58 32 56 56 44 72 20 74ZM20 74C34 58 44 46 58 32M31 61l-1-12M39 52l0-11M36 62l12-2M90 118c-2-16 6-28 22-34 4 16-4 30-22 34ZM90 118c6-12 12-22 22-34"/><circle cx="104" cy="28" r="2"/><circle cx="28" cy="112" r="2"/>',
  sol: '<circle cx="36" cy="36" r="9"/><path d="M36 20v-8M36 60v-8M20 36h-8M60 36h-8M25 25l-6-6M53 53l-6-6M25 47l-6 6M53 19l-6 6M84 100c8-10 26-10 34 0-8 10-26 10-34 0Z"/><circle cx="101" cy="100" r="4"/>',
  chaves: '<circle cx="30" cy="30" r="8"/><path d="M36 36l26 26M54 54l-6 6M60 60l-6 6M92 88h26v32H92ZM98 88v32M104 96h8"/>',
  hibisco: '<path d="M40 40c-14-4-18-20-6-24 8-2 10 10 6 24ZM40 40c4-14 20-18 24-6 2 8-10 10-24 6ZM40 40c14 4 18 20 6 24-8 2-10-10-6-24ZM40 40c-4 14-20 18-24 6-2-8 10-10 24-6ZM40 40l14 18"/><circle cx="104" cy="104" r="3"/><path d="M104 92v6M104 110v6M92 104h6M110 104h6"/>',
  estrelas: '<path d="M34 22l3 11 11 3-11 3-3 11-3-11-11-3 11-3ZM100 88l2 7 7 2-7 2-2 7-2-7-7-2 7-2Z"/><path d="M34 36L66 62 100 97" stroke-dasharray="1 6"/><circle cx="66" cy="62" r="2"/><circle cx="110" cy="26" r="1.5"/><circle cx="22" cy="108" r="1.5"/>',
  luas: '<path d="M42 18a18 18 0 1 0 0 36 14 18 0 0 1 0-36Z"/><circle cx="100" cy="98" r="12"/><path d="M100 86a7 12 0 0 1 0 24M96 30h12M102 24v12"/>',
  ondas: '<path d="M8 40c10-14 22-14 32 0s22 14 32 0M72 104c10-14 22-14 32 0s16 12 24 4M20 52c6-8 14-8 20 0"/><circle cx="104" cy="30" r="3"/><circle cx="112" cy="40" r="1.5"/><circle cx="30" cy="108" r="2"/>',
  cristais: '<path d="M36 14l14 14-6 34H28l-6-34ZM22 28h28M36 28v34M100 82l9 9-4 22H95l-4-22ZM91 91h18M100 91v22"/><circle cx="100" cy="30" r="2"/><circle cx="30" cy="104" r="2"/>',
  petalas: '<path d="M30 30c10-8 22-4 24 8-12 6-22 2-24-8ZM94 92c-2-12 6-20 18-18 2 12-6 20-18 18ZM26 96c6-8 16-8 20 0-6 6-16 6-20 0Z"/><circle cx="100" cy="32" r="2"/>',
}
/** o desenho vira uma máscara repetida, pintada com a cor do tema */
export const fundoDe = (m: Motivo) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="132" height="132" fill="none" stroke="#000" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${M[m]}</svg>`)}")`
