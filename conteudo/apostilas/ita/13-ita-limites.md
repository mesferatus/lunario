# Limites
resumo: Indeterminações, limites fundamentais, infinito e continuidade.
modulo: ita-13
# O que cai e como reconhecer
Primeiro substitua. Se der número, acabou. Se der 0/0 ou ∞/∞, a tabela mostra a saída.

| Forma | Saída |
| --- | --- |
| 0/0 com polinômios | fatorar e cortar |
| 0/0 com raízes | multiplicar pelo conjugado |
| 0/0 com seno ou tangente | sen u/u → 1 |
| ∞/∞ | dividir pela maior potência |
| ∞ − ∞ com raiz | conjugado |
| 1 elevado a ∞ | e elevado ao limite de (base − 1) · expoente |
| 0 · algo limitado | confronto: dá 0 |
# Ideia, propriedades e indeterminação | 13.1
**Pergunta que guia o capítulo:** qual fator está zerando em cima e embaixo ao mesmo tempo?
# Infinito, limites fundamentais e continuidade | 13.2
**Pergunta que guia o capítulo:** quem manda quando x fica enorme?
# Questões comentadas no estilo da prova
**Questão 1. Dois conjugados.** lim de (√(x + 7) − 3)/(√(x + 2) − 2) com x → 2.
- Em cima: (x − 2)/(√(x + 7) + 3) → (x − 2)/6.
- Embaixo: (x − 2)/(√(x + 2) + 2) → (x − 2)/4.
- 4/6 = 2/3.

**Questão 2. Trigonométrico.** lim de (tg x − sen x)/x³ com x → 0.
- tg x − sen x = tg x (1 − cos x).
- tg x/x → 1 e (1 − cos x)/x² → 1/2. Resposta 1/2.

**Questão 3. Número e.** lim de (1 + 3/x)^(2x) com x → ∞.
- (base − 1) · expoente = (3/x)(2x) = 6. Resposta e⁶.

**Questão 4. Continuidade.** f(x) = (x² − 4)/(x − 2) para x ≠ 2 e f(2) = k. Que k deixa f contínua?
- O limite em 2 é o de x + 2, que vale 4. Então k = 4.

**Questão 5. Laterais.** Existe o limite de |x − 1|/(x − 1) em x → 1?
- Pela direita vale 1 e pela esquerda, −1. Não existe.

**Questão 6. Infinito com raiz.** lim de √(x² + 4x) − √(x² − 2x) com x → ∞.
- Conjugado: 6x/(√(x² + 4x) + √(x² − 2x)) → 6/2 = 3.
# Folha de véspera
**Fórmulas**
- sen x/x → 1, (1 − cos x)/x² → 1/2, (eˣ − 1)/x → 1, ln(1 + x)/x → 1, todos com x → 0.
- (1 + a/x)ˣ → eᵃ com x → ∞.
- Ordem de crescimento: ln x, depois potências, depois eˣ, depois n!.
- L'Hôpital só com 0/0 ou ∞/∞: derive em cima e embaixo **separados**.

**Antes de marcar, confira**
- Com x → −∞, √(x²) = −x.
- Usei L'Hôpital numa forma que não era indeterminada?
- Os dois limites laterais são iguais?
