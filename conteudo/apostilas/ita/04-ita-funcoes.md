# Funções
resumo: Domínio, paridade, composta, inversa, quadrática, módulo e equações funcionais.
modulo: ita-4
# O que cai e como reconhecer
As questões de função testam leitura: o que entra, o que sai e o que acontece quando se troca a letra.

| A questão pede… | Caminho |
| --- | --- |
| domínio | liste as proibições: denominador, raiz par, log, arcsen |
| "é bijetora?" | confira imagem e contradomínio, não só a fórmula |
| f(x) + f(algo com x) = … | troque x pelo algo até voltar ao começo |
| f(f(…f(x)…)) | calcule 3 ou 4 passos e procure ciclo |
| maior receita, maior área | vértice da parábola |
| soma de módulos | distâncias na reta |
# Domínio, gráfico e paridade | 4.1
**Pergunta que guia o capítulo:** o que não pode entrar nessa função?
# Injetora, sobrejetora, composta e inversa | 4.2
**Pergunta que guia o capítulo:** dá para voltar da saída para a entrada sem dúvida?
# Quadrática e modular | 4.3
**Pergunta que guia o capítulo:** para onde a parábola abre e onde está o vértice em relação ao intervalo?
# Questões comentadas no estilo da prova
**Questão 1. Equação funcional.** f(x) + 2f(1/x) = 3x para x ≠ 0. Quanto vale f(2)?
- Com x = 2: f(2) + 2f(1/2) = 6.
- Com x = 1/2: f(1/2) + 2f(2) = 3/2.
- Dobre a segunda e subtraia a primeira: 3f(2) = 3 − 6 = −3, então f(2) = −1.
**Ideia:** a troca x → 1/x feita duas vezes volta ao começo. Por isso bastam duas equações.

**Questão 2. Domínio com arco.** Domínio de arccos((x − 1)/3).
- −1 ≤ (x − 1)/3 ≤ 1, então −3 ≤ x − 1 ≤ 3.
- −2 ≤ x ≤ 4.

**Questão 3. Ciclo de composição.** f(x) = (x − 1)/(x + 1). Quanto vale f aplicada 2026 vezes em x = 2?
- f(2) = 1/3, f(1/3) = −1/2, f(−1/2) = −3 e f(−3) = 2. O ciclo tem 4 passos.
- 2026 = 4 · 506 + 2: vale o segundo, −1/2.

**Questão 4. Parâmetro.** Para que valores de k a reta y = kx − 4 é tangente à parábola y = x²?
- x² − kx + 4 = 0 com delta zero: k² = 16.
- k = 4 ou k = −4.

**Questão 5. Módulo.** Quantas soluções tem ||x| − 3| = 2?
- |x| − 3 = 2 dá |x| = 5: duas soluções.
- |x| − 3 = −2 dá |x| = 1: duas soluções.
- Total: 4.

**Questão 6. Extremos num intervalo.** Maior valor de f(x) = −x² + 8x − 7 para x de 0 a 3.
- O vértice é x = 4, fora do intervalo.
- Até lá a função cresce, então o maior valor está na ponta x = 3: −9 + 24 − 7 = 8.
**Armadilha:** responder f(4) = 9.
# Folha de véspera
**Fórmulas**
- Par: f(−x) = f(x). Ímpar: f(−x) = −f(x).
- Inversa: troque x com y e isole. Os gráficos são reflexos na reta y = x.
- Vértice: x = −b/(2a) e y = −Δ/(4a).
- |u| < a ⇔ −a < u < a. |u| > a ⇔ u > a ou u < −a.
- |x − a| + |x − b| tem mínimo |a − b|, em todo o trecho entre a e b.

**Antes de marcar, confira**
- O vértice está dentro do intervalo pedido?
- f(g(x)) começa pelo g?
- Depois de simplificar, guardei as proibições da expressão original?
