export interface Modelo { id: string; nome: string; quando: string; itens: string[] }
const m = (id: string, nome: string, quando: string, itens: string): Modelo => ({ id, nome, quando, itens: itens.split(', ') })
/** pontos de partida: a pessoa tira e põe o que quiser */
export const MODELOS: Modelo[] = [
  m('mercado', 'Mercado', 'O básico da semana', 'Arroz, Feijão, Macarrão, Ovos, Leite, Iogurte, Queijo, Pão, Frango, Carne moída, Banana, Maçã, Alface, Tomate, Cebola, Alho, Batata, Cenoura, Azeite, Café, Papel higiênico, Detergente, Sabão em pó'),
  m('mala', 'Mala de viagem', 'Alguns dias fora', 'Documento, Cartão e dinheiro, Carregador, Fone, Roupa íntima, Meias, Pijama, Camisetas, Calça, Casaco, Tênis, Chinelo, Escova e pasta de dente, Desodorante, Shampoo, Protetor solar, Remédios de uso, Garrafa de água, Livro'),
  m('aula', 'Material da aula', 'Antes de sair', 'Notebook, Carregador, Caderno, Estojo, Calculadora, Fone, Garrafa de água, Lanche, Crachá ou carteirinha, Trabalho para entregar'),
  m('academia', 'Mochila da academia', 'Na noite anterior', 'Roupa de treino, Tênis, Meia, Toalha, Garrafa de água, Fone, Elástico de cabelo, Desodorante, Roupa limpa, Lanche'),
  m('prova', 'Dia da prova', 'Na véspera', 'Documento com foto, Comprovante de inscrição, Caneta preta, Lápis e borracha, Água, Lanche leve, Casaco, Endereço conferido, Hora de sair combinada, Despertador'),
  m('casa', 'Casa em ordem', 'Uma volta rápida', 'Louça, Lixo, Cama arrumada, Roupa para lavar, Roupa guardada, Banheiro, Chão, Mesa de estudo'),
]
