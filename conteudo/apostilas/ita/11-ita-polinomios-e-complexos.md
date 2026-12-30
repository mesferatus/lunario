# Polinômios e números complexos
resumo: Raízes, Girard, forma polar, potências e lugares geométricos no plano complexo.
modulo: ita-11
# O que cai e como reconhecer
Complexos caem em toda prova recente. Na maior parte das vezes, passar para módulo e ângulo resolve em duas linhas.

| A questão mostra… | Use… |
| --- | --- |
| potência alta de complexo | forma polar e De Moivre |
| \|z − a\| = r | círculo de centro a e raio r |
| 1 + i/2 − 1/4 − … | PG de razão i/2 |
| cúbica com coeficientes inteiros | teste os divisores do termo livre |
| soma ou produto das raízes | Girard, sem achar as raízes |
| resto por x − a | valor do polinômio em a |
| coeficientes 1, 4, 6, 4, 1 | binômio à quarta |
# Polinômios | 11.1
**Pergunta que guia o capítulo:** o que o polinômio vale nos zeros do divisor?
# Raízes e relações de Girard | 11.2
**Pergunta que guia o capítulo:** preciso das raízes, ou só da soma e do produto delas?
# Números complexos | 11.3
**Pergunta que guia o capítulo:** que módulo e que ângulo tem esse número?
# Exponencial complexa e cúbicas | 11.4
**Pergunta que guia o capítulo:** quantas voltas posso somar ao ângulo sem mudar o número?
# Questões comentadas no estilo da prova
**Questão 1. Potência.** Calcule (√3 + i)⁶.
- Módulo 2 e ângulo 30°. Potência: 2⁶ e 180°.
- −64.

**Questão 2. Lugar geométrico.** Que pontos têm |z − 2| = |z + 2i|?
- Mesma distância a 2 e a −2i: é a mediatriz.
- Com z = x + yi: (x − 2)² + y² = x² + (y + 2)², então −4x = 4y e y = −x.

**Questão 3. Raízes que somam.** As raízes de x³ − 4x² + kx − 2 = 0 são tais que uma delas é a soma das outras duas. Ache k.
- Soma 4: a maior vale 2 e as outras duas somam 2.
- Ponha x = 2: 8 − 16 + 2k − 2 = 0, então k = 5.
- Confere: (x − 2)(x² − 2x + 1), com raízes 2, 1 e 1.

**Questão 4. Soma de raízes da unidade.** Quanto vale 1 + w + w² + w³ + w⁴, se w⁵ = 1 e w ≠ 1?
- É PG: (w⁵ − 1)/(w − 1) = 0.
**No desenho:** são cinco vetores em volta do centro, em equilíbrio.

**Questão 5. Resto.** Resto de x¹⁰⁰ + 2x + 3 por x² − 1.
- Troque x² por 1: x¹⁰⁰ vira 1.
- Resto 2x + 4.

**Questão 6. Raiz quadrada de complexo.** Ache as raízes quadradas de 5 + 12i.
- (a + bi)²: a² − b² = 5 e 2ab = 12. O módulo dá a² + b² = 13.
- a² = 9 e b² = 4, com a e b de mesmo sinal: 3 + 2i e −3 − 2i.
# Folha de véspera
**Fórmulas**
- z = r(cos θ + i sen θ) = r e^(iθ). zⁿ = rⁿ e^(inθ). |zw| = |z||w|.
- 1/z = conjugado de z sobre |z|².
- Girard na cúbica x³ + ax² + bx + c: soma −a, pares b e produto −c.
- Coeficientes reais: raízes complexas vêm em pares conjugados.
- x³ + px + q: Δ = −4p³ − 27q². Positivo, três raízes reais. Negativo, uma.
- (1 + i)² = 2i e (1 − i)² = −2i.

**Antes de marcar, confira**
- O ângulo está no quadrante certo?
- Os coeficientes são reais mesmo? Senão, não há par conjugado garantido.
- Testei 1 e −1 na cúbica antes de qualquer método?
