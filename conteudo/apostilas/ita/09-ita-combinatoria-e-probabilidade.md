# Combinatória e probabilidade
resumo: Contar com e sem ordem, binômio, simetria de rotação, grafos e chance condicional.
modulo: ita-9
# O que cai e como reconhecer
É o assunto preferido desta prova. Pinturas de cubo, caminhos, filas com restrição e coeficientes do binômio voltam quase todo semestre.

| A questão fala de… | Pense em… |
| --- | --- |
| "sem dois juntos" | coloque os outros e escolha espaços |
| "iguais por rotação" | total sem rotação, dividido pelas rotações, ou Burnside |
| "termo sem x", "coeficiente de" | termo geral e expoente |
| "ninguém no próprio lugar" | desarranjo: 0, 1, 2, 9, 44 |
| "sem levantar o lápis" | grau dos vértices |
| "sabendo que" | encolha o total de casos |
| caminhos em ruas de mão única | combinação, ou somar cruzamento a cruzamento |
# Contagem | 9.1
**Pergunta que guia o capítulo:** se eu trocar a ordem, é outro caso?
# Binômio de Newton | 9.2
**Pergunta que guia o capítulo:** de quantos jeitos esse expoente se forma?
# Probabilidade | 9.3
**Pergunta que guia o capítulo:** qual é o total de casos, e eles têm a mesma chance?
# Simetria, grafos e estratégia | 9.4
**Pergunta que guia o capítulo:** quantas vezes contei a mesma coisa vista de outro lado?
# Questões comentadas no estilo da prova
**Questão 1. Caminhos com bloqueio.** Num quadriculado 4 × 3, só se anda para a direita ou para baixo. Quantos caminhos vão de um canto ao outro sem passar pelo cruzamento a 2 passos à direita e 1 para baixo?
- Todos: C(7, 3) = 35.
- Que passam pelo ponto: C(3, 1) até ele e C(4, 2) depois, 3 · 6 = 18.
- 35 − 18 = 17.

**Questão 2. Pintura com rotação.** Um quadrado é dividido em 4 quadradinhos, cada um preto ou branco. Quantos desenhos diferentes, contando rotações como iguais?
- Burnside com 4 rotações: 0° deixa 2⁴ = 16; 90° e 270° deixam 2 cada; 180° deixa 2² = 4.
- (16 + 2 + 4 + 2)/4 = 6.

**Questão 3. Expoente.** Coeficiente de x¹⁰ em (1 + x² + x³)⁵.
- 2a + 3b = 10 com a + b ≤ 5: a = 5 e b = 0, ou a = 2 e b = 2.
- Primeiro: 1. Segundo: 5!/(2! 2! 1!) = 30.
- 31.

**Questão 4. Condicional.** Uma família tem dois filhos, e pelo menos um é menina. Chance de as duas serem meninas?
- Casos possíveis: MM, MH e HM. Favorável: um.
- 1/3.
**Armadilha:** 1/2 seria a resposta se dissessem "a mais velha é menina".

**Questão 5. Pelo menos um.** Um sistema tem 3 sensores independentes, cada um com 10% de falha. Chance de pelo menos um funcionar?
- Contrário: todos falham, 0,1³ = 0,001.
- 0,999.

**Questão 6. Separar em grupos.** De quantas formas 6 pessoas formam 3 duplas?
- C(6, 2) · C(4, 2) · C(2, 2) = 15 · 6 · 1 = 90.
- As duplas não têm nome: divida por 3! = 6. São 15.
# Folha de véspera
**Fórmulas**
- C(n, p) = n!/(p!(n − p)!). Roda: (n − 1)!. Com repetidos: n!/(a! b! …).
- Termo geral de (a + b)ⁿ: C(n, k) aⁿ⁻ᵏ bᵏ. Soma dos coeficientes: troque as letras por 1.
- Σ C(n, k)² = C(2n, n).
- Rotações: cubo 24, tetraedro 12, prisma de base com n lados 2n.
- Regiões com n retas gerais: 1 + n + C(n, 2).
- P(A | B) = P(A ∩ B)/P(B). Independentes: P(A ∩ B) = P(A) · P(B).
- Caminho por todas as arestas sem repetir: 0 ou 2 vértices de grau ímpar.

**Antes de marcar, confira**
- A ordem importa mesmo?
- Contei o mesmo grupo mais de uma vez?
- Testei a ideia com números pequenos?
