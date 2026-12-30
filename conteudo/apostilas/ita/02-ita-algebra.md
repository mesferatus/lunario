# Álgebra
resumo: Fatorar, resolver equações e inequações sem criar raiz falsa e enxergar simetria nos sistemas.
modulo: ita-2
# O que cai e como reconhecer
A prova gosta de expressões feias que ficam curtas quando fatoradas. Antes de expandir qualquer coisa, procure um produto notável escondido.

| A questão mostra… | Tente primeiro… |
| --- | --- |
| x + 1/x | elevar ao quadrado |
| x² + y² e xy | (x + y)² e (x − y)² |
| x³ + y³ | (x + y)(x² − xy + y²) |
| √(a + 2√b) | dois números de soma a e produto b |
| √ dos dois lados | condição de existência, elevar e conferir |
| fração ≥ 0 | quadro de sinais, sem multiplicar em cruz |
| x⁴ + 10x³ + 25x² + … = 0 | soma de quadrados igual a zero |

**Ordem de estudo:** o primeiro capítulo é a base de todos os outros. Faça os produtos notáveis até saírem sem pensar.
# Potências, raízes e fatoração | 2.1
**Pergunta que guia o capítulo:** isso é o começo de um quadrado, de um cubo ou de uma diferença de quadrados?
# Equações | 2.2
**Pergunta que guia o capítulo:** a passagem que fiz vale nos dois sentidos? Elevar ao quadrado não vale, e por isso pede conferência no fim.
# Inequações | 2.3
**Pergunta que guia o capítulo:** onde a expressão troca de sinal? Só nos zeros e onde o denominador some.
# Sistemas não lineares e radicais duplos | 2.4
**Pergunta que guia o capítulo:** o sistema muda se eu trocar x por y? Se não muda, use soma e produto.
# Questões comentadas no estilo da prova
**Questão 1. Simetria.** x² + y² = 34 e x + y = 8. Quanto vale |x − y|?
- (x + y)² = 34 + 2xy, então 64 = 34 + 2xy e xy = 15.
- (x − y)² = 34 − 30 = 4, então |x − y| = 2.
Os números são 5 e 3, mas a pergunta não pediu isso. Vá direto.

**Questão 2. Raiz falsa.** Quantas soluções reais tem √(2x + 3) = x?
- Existência: x ≥ 0, porque a raiz não é negativa.
- 2x + 3 = x², então x² − 2x − 3 = 0 e x = 3 ou x = −1.
- Só x = 3 respeita x ≥ 0. Uma solução.
**Armadilha:** responder 2. O −1 é solução de −√(2x + 3) = x.

**Questão 3. Radical duplo.** Simplifique √(7 + 4√3) + √(7 − 4√3).
- 4√3 = 2√12. Soma 7 e produto 12: 4 e 3.
- (2 + √3) + (2 − √3) = 4.
**Outro jeito:** eleve tudo ao quadrado: 14 + 2√(49 − 48) = 16.

**Questão 4. Mínimo sem derivada.** Menor valor de (x² + 9)/x para x > 0.
- Separe: x + 9/x ≥ 2√9 = 6, com igualdade em x = 3.
- Mínimo 6.

**Questão 5. Soma de quadrados.** Quantos pares reais satisfazem x² + 4y² − 6x + 4y + 10 = 0?
- (x − 3)² − 9 + (2y + 1)² − 1 + 10 = 0, isto é, (x − 3)² + (2y + 1)² = 0.
- Os dois quadrados são zero: x = 3 e y = −1/2. Um par.

**Questão 6. Inequação com fração.** Quantos inteiros satisfazem (2x + 1)/(x − 3) ≤ 1?
- Passe o 1 para a esquerda: (2x + 1 − x + 3)/(x − 3) = (x + 4)/(x − 3) ≤ 0.
- Zeros em −4 e 3, e o 3 não entra: −4 ≤ x < 3.
- Inteiros: de −4 a 2, sete.
**Armadilha:** multiplicar por x − 3 sem saber o sinal dele.
# Folha de véspera
**Fórmulas**
- (a ± b)² = a² ± 2ab + b². a² − b² = (a − b)(a + b).
- a³ ± b³ = (a ± b)(a² ∓ ab + b²).
- x² + y² = (x + y)² − 2xy. x³ + y³ = (x + y)³ − 3xy(x + y).
- Bhaskara: x = (−b ± √(b² − 4ac))/(2a). Soma −b/a e produto c/a.
- Médias, com positivos: a + b ≥ 2√(ab).

**Antes de marcar, confira**
- Elevei ao quadrado? Então testei as raízes na equação original?
- Dividi por uma expressão com x? Perdi a raiz em que ela é zero?
- Multipliquei uma inequação por algo que pode ser negativo?
- √(x²) virou |x|?
