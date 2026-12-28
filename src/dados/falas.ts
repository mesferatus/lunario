/** Falas da Luma: curtas e gentis. Nunca cobram e nunca falam de corpo ou de peso. */
export const FALAS = {
  manha: ['Bom dia! Um passo de cada vez.', 'Dia novo, céu novo.', 'Vamos ver o que o dia traz?'],
  tarde: ['Tô por aqui, brilhando de leve.', 'Respira fundo. Você tá indo bem.', 'Um gole de água e seguimos?'],
  noite: ['A noite é minha hora preferida.', 'Só o que cabe hoje. O resto espera.', 'Que bom que você chegou.'],
  sono: ['Hmm… já tô bocejando.', 'O travesseiro tá chamando.', 'Amanhã a gente continua, tá?'],
  foco: ['Tô quietinha aqui do lado.', 'Uma página de cada vez.'],
  treino: ['De faixinha e tudo! Bora?', 'No seu ritmo, sempre.'],
  cheia: ['Olha só, fiquei cheia de luz!', 'Que dia bonito a gente fez.'],
  vazia: ['Nem todo dia brilha, e tudo bem. A lua também muda de fase.', 'Hoje foi mais escurinho. Amanhã a luz volta aos poucos.'],
  antes: ['Sua rotina começa em breve. Por enquanto, só descanse.', 'Tô esquentando os motores para 2027.'],
  toque: ['Hihi, faz cócegas!', 'Oi, oi!', 'Achou uma cratera.', 'Plim!'],
}
export const fala = (k: keyof typeof FALAS, n: number) => FALAS[k][n % FALAS[k].length]
