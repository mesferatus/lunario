# Matrizes, determinantes e sistemas
resumo: Matrizes como transformações, determinante rápido, discussão de sistemas e autovetores.
modulo: ita-10
# O que cai e como reconhecer
A prova quase nunca pede conta grande com matriz. Pede enxergar o que ela faz.

| A questão mostra… | Pense em… |
| --- | --- |
| potência alta de matriz | rotação, ciclo ou padrão |
| (cos, −sen; sen, cos) | rotação: some ângulos |
| matriz triangular | determinante = produto da diagonal |
| sistema com letra | (algo) · y = (outro algo) e casos |
| "não é autovetor" | multiplique e veja se é múltiplo |
| X² − 2X + 2I = 0 | complete o quadrado com I |
# Matrizes | 10.1
**Pergunta que guia o capítulo:** o que essa matriz faz com um vetor?
# Determinantes | 10.2
**Pergunta que guia o capítulo:** que operação cria zeros sem mudar o valor?
# Sistemas lineares | 10.3
**Pergunta que guia o capítulo:** alguma equação é combinação das outras?
# Autovalores e autovetores | 10.4
**Pergunta que guia o capítulo:** que direções a matriz só estica?
# Questões comentadas no estilo da prova
**Questão 1. Rotação.** A = [1/2 −√3/2; √3/2 1/2]. Qual o menor n com Aⁿ = I?
- cos θ = 1/2 e sen θ = √3/2: rotação de 60°.
- 360/60 = 6.

**Questão 2. Parâmetro.** x + 2y = 3 e 2x + ky = m. Quando há infinitas soluções?
- Dobre a primeira: 2x + 4y = 6. Precisa ser igual à segunda.
- k = 4 e m = 6. Com k = 4 e m ≠ 6, é impossível.

**Questão 3. Determinante com padrão.** Linhas (a, 1, 1), (1, a, 1) e (1, 1, a). Quando é zero?
- Some tudo na primeira linha: (a + 2) vezes (1, 1, 1). Tire essa linha das outras: diagonal a − 1.
- det = (a + 2)(a − 1)². Zero em a = −2 ou a = 1.

**Questão 4. Autovalor de potência.** A tem autovalores 1 e 2. Quanto vale det(A³ + A)?
- Os autovalores de A³ + A são 1 + 1 = 2 e 8 + 2 = 10.
- O determinante é o produto: 20.

**Questão 5. Inversa por equação.** A² − 3A + I = 0. Quem é A⁻¹?
- A(3I − A) = 3A − A² = I.
- A⁻¹ = 3I − A.

**Questão 6. Combinação esperta.** x + 2y + 3z = 14 e 3x + 2y + z = 10. Quanto vale x + y + z?
- Some: 4x + 4y + 4z = 24.
- 6, sem precisar da terceira equação.
# Folha de véspera
**Fórmulas**
- Inversa 2 × 2: troque a diagonal, mude o sinal dos outros e divida pelo determinante.
- det(AB) = det A · det B. det(kA) = kⁿ det A. det(A⁻¹) = 1/det A.
- Autovalores: soma = traço e produto = determinante.
- 2 × 2: A² − (tr A) A + (det A) I = 0.
- Homogêneo tem outra solução ⇔ determinante zero.
- (AB)ᵗ = BᵗAᵗ e (AB)⁻¹ = B⁻¹A⁻¹.

**Antes de marcar, confira**
- AB não é BA: respeitei a ordem?
- Determinante zero: separei infinitas de nenhuma?
- det(2A) numa 3 × 3 é 8 det A, não 2.
