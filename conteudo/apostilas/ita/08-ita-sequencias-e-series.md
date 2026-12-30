# Sequências e séries
resumo: PA, PG, somas que se cancelam e quando uma soma infinita existe.
modulo: ita-8
# O que cai e como reconhecer
A primeira pergunta é sempre a mesma: a série converge? A prova já colocou "não existe limite" como resposta certa.

| A questão mostra… | Pense em… |
| --- | --- |
| diferença constante | PA, soma = média das pontas vezes quantidade |
| razão constante | PG, e só some infinito se o módulo da razão for menor que 1 |
| 1/(n(n + 1)) | separar em duas frações: tudo cancela |
| camadas de uma pilha | soma de quadrados |
| raiz dentro de raiz | x = √(a + x) |
| razão com i | PG complexa, módulo menor que 1 |
# Progressão aritmética | 8.1
**Pergunta que guia o capítulo:** quantos passos há entre os termos? É sempre um a menos que a quantidade de termos.
# Progressão geométrica e série infinita | 8.2
**Pergunta que guia o capítulo:** o módulo da razão é menor que 1?
# Limites de sequências e séries | 8.3
**Pergunta que guia o capítulo:** quem cresce mais rápido, o de cima ou o de baixo?
# Questões comentadas no estilo da prova
**Questão 1. Termos por soma.** A soma dos n primeiros termos é 3n² + 2n. Qual o décimo termo?
- S₁₀ = 320 e S₉ = 243 + 18 = 261.
- a₁₀ = 59.
**Conferindo:** a₁ = 5 e razão 6: 5 + 54 = 59.

**Questão 2. PA dentro de PG.** Três números em PG somam 26. Somando 1, 6 e 3 a eles, nessa ordem, ficam em PA. Quais são os números?
- a, aq, aq² com soma 26. Nova PA: a + 1, aq + 6 e aq² + 3.
- Na PA: 2(aq + 6) = a + aq² + 4. Como a + aq² = 26 − aq: 2aq + 12 = 30 − aq, então aq = 6.
- a + 36/a = 20: a² − 20a + 36 = 0, a = 2 ou 18.
- 2, 6 e 18, em ordem crescente ou decrescente.

**Questão 3. Telescópica com salto.** Soma infinita de 1/(n(n + 2)).
- 1/(n(n + 2)) = (1/2)[1/n − 1/(n + 2)].
- Sobram os dois primeiros: (1/2)(1 + 1/2) = 3/4.

**Questão 4. Bola que quica.** Cai de 10 m e sobe sempre 3/5 da altura anterior. Quanto percorre até parar?
- Descidas: 10/(1 − 3/5) = 25. Subidas: as mesmas sem a primeira, 15.
- Total: 40 m.

**Questão 5. Série que não existe.** Quanto vale 1 − 2 + 4 − 8 + …?
- A razão é −2, com módulo maior que 1. A soma não existe.
**Armadilha:** 1/(1 + 2) = 1/3 aparece como opção. A fórmula não vale aqui.

**Questão 6. Soma com índice.** Soma infinita de n/2ⁿ.
- Σ n xⁿ = x/(1 − x)² com x = 1/2: (1/2)/(1/4) = 2.
# Folha de véspera
**Fórmulas**
- PA: aₙ = a₁ + (n − 1)r e Sₙ = n(a₁ + aₙ)/2.
- PG: aₙ = a₁qⁿ⁻¹, Sₙ = a₁(qⁿ − 1)/(q − 1) e S = a₁/(1 − q) se |q| < 1.
- Σk = n(n + 1)/2. Σk² = n(n + 1)(2n + 1)/6. Σk³ = [n(n + 1)/2]².
- (1 + a/n)ⁿ → eᵃ. Σ 1/n^p converge só para p > 1.
- eˣ = Σ xⁿ/n!.

**Antes de marcar, confira**
- Termos que não vão a zero: a série diverge.
- Termos que vão a zero: ainda pode divergir, como 1/n.
- Contei os termos ou os passos?
