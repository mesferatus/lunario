# Integrais
resumo: Substituição, partes, áreas, volumes, integrais impróprias e derivada de integral.
modulo: ita-15
# O que cai e como reconhecer
Em quase toda integral da prova, a derivada de um pedaço está do lado dele. Procure isso antes de qualquer técnica.

| A integral tem… | Técnica |
| --- | --- |
| uma função e a derivada dela | substituição |
| x vezes eˣ, sen ou ln | por partes |
| fração com grau de cima ≥ o de baixo | dividir primeiro |
| denominador fatorável | frações parciais |
| sen² ou cos² | arco duplo |
| limites simétricos | paridade: ímpar dá zero |
| ∞ ou ponto proibido | limite |
| t nos limites | Leibniz |
# Primitivas e técnicas | 15.1
**Pergunta que guia o capítulo:** quem é u, para que u′ já esteja escrito ali?
# Integral definida e área | 15.2
**Pergunta que guia o capítulo:** qual curva está por cima, e onde elas se cruzam?
# Integrais impróprias e casos difíceis | 15.3
**Pergunta que guia o capítulo:** o pedaço infinito tem área finita?
# Questões comentadas no estilo da prova
**Questão 1. Substituição.** ∫ de 0 a 1 de x³/(x⁴ + 1) dx.
- u = x⁴ + 1, du = 4x³ dx. Limites 1 e 2.
- (1/4) ln 2.

**Questão 2. Dividir antes.** ∫ de 0 a 1 de x²/(x² + 1) dx.
- x²/(x² + 1) = 1 − 1/(x² + 1).
- 1 − arctg 1 = 1 − π/4.

**Questão 3. Raiz dentro de raiz.** ∫ de 0 a 1 de √(x√x) dx.
- x√x = x^(3/2), e a raiz dá x^(3/4).
- ∫ x^(3/4) dx = 1/(7/4) = 4/7.
**Ideia:** raiz infinita se resolve igual: chame de y e escreva a equação que ela satisfaz.

**Questão 4. Limites variáveis.** G(x) = ∫ de 0 a x² de cos(t²) dt. Quanto vale G′(x)?
- Ponha o limite na função e multiplique pela derivada dele: 2x cos(x⁴).

**Questão 5. Área entre curvas.** Área entre y = 4 − x² e y = x + 2.
- Encontro: x² + x − 2 = 0, x = −2 e x = 1. A parábola está por cima.
- ∫ (2 − x − x²) dx = [2x − x²/2 − x³/3] de −2 a 1 = 7/6 + 10/3 = 9/2.
**Atalho:** entre parábola e reta, a área é |a|(diferença das raízes)³/6 = 27/6.

**Questão 6. Imprópria.** ∫ de 1 a ∞ de dx/(x² + x).
- 1/x − 1/(x + 1): primitiva ln(x/(x + 1)).
- No infinito, ln 1 = 0. Em 1, ln(1/2). Resposta ln 2.
# Folha de véspera
**Fórmulas**
- ∫ u′/u = ln|u|. ∫ u dv = uv − ∫ v du.
- ∫ dx/(x² + a²) = (1/a) arctg(x/a). ∫ dx/√(a² − x²) = arcsen(x/a).
- ∫ ln x dx = x ln x − x.
- Volume em torno do eixo x: π ∫ y² dx. Área polar: (1/2) ∫ r² dθ.
- ∫ de 0 a ∞ de xⁿ e^(−x) dx = n!. ∫ de −∞ a ∞ de e^(−x²) dx = √π.
- ∫ de 1 a ∞ de 1/x^p converge só para p > 1. De 0 a 1, só para p < 1.

**Antes de marcar, confira**
- Troquei os limites junto com a variável?
- A área saiu negativa? A ordem das curvas está trocada.
- Há ponto proibido no meio do intervalo?
