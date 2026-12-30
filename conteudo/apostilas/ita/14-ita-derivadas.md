# Derivadas
resumo: Regras, tangentes, máximos, taxas de variação, curvas paramétricas e polares.
modulo: ita-14
# O que cai e como reconhecer
| A questão pede… | Faça… |
| --- | --- |
| reta tangente | ponto, inclinação e y − y₀ = m(x − x₀) |
| maior ou menor | derivada zero, e confira as pontas |
| "com que rapidez" | equação entre as grandezas e derivada no tempo |
| derivada da inversa | 1 sobre a derivada no ponto certo |
| curva com x e y misturados | derivação implícita |
| x(t) e y(t), ou r(θ) | dy/dx = y′/x′ |
| "ache a afirmação falsa" | derive uma vez e teste cada opção |
# Definição e regras | 14.1
**Pergunta que guia o capítulo:** qual é a função de fora e qual é a de dentro?
# Aplicações | 14.2
**Pergunta que guia o capítulo:** consigo escrever o que quero otimizar com uma letra só?
# Curvas paramétricas, polares e derivadas parciais | 14.3
**Pergunta que guia o capítulo:** quem é a variável e quem está parado?
# Questões comentadas no estilo da prova
**Questão 1. Tangente.** Reta tangente a y = x ln x em x = e.
- Ponto (e, e). y′ = ln x + 1, que vale 2 em e.
- y − e = 2(x − e), ou y = 2x − e.

**Questão 2. Escada.** Uma escada de 5 m escorrega. O pé se afasta a 1 m/s. Com que rapidez o topo desce quando o pé está a 3 m?
- x² + y² = 25: x x′ + y y′ = 0. Com x = 3, y = 4.
- y′ = −3/4: desce a 0,75 m/s.

**Questão 3. Lata.** Um cilindro sem tampa deve ter volume 27π. Que raio gasta menos material?
- h = 27/r². Área: πr² + 2πr h = π(r² + 54/r).
- Derivada: 2r − 54/r² = 0, então r³ = 27 e r = 3, com h = 3.

**Questão 4. Inversa.** f(x) = x³ + x. Quanto vale (f⁻¹)′(10)?
- f(2) = 10. f′(2) = 13. Resposta 1/13.

**Questão 5. Paramétrica.** x = t², y = t³ − 3t. Em que pontos a tangente é horizontal?
- y′ = 3t² − 3 = 0: t = ±1. Nesses t, x′ = 2t ≠ 0.
- Pontos (1, −2) e (1, 2).

**Questão 6. Derivada de ordem alta.** Qual a derivada de ordem 50 de sen x?
- O ciclo tem 4: cos, −sen, −cos, sen. 50 = 4 · 12 + 2.
- −sen x.
# Folha de véspera
**Fórmulas**
- (uv)′ = u′v + uv′. (u/v)′ = (u′v − uv′)/v². (f(g))′ = f′(g) g′.
- (ln u)′ = u′/u. (aˣ)′ = aˣ ln a. (tg x)′ = sec²x.
- (arcsen x)′ = 1/√(1 − x²). (arccos x)′ é a mesma com menos. (arctg x)′ = 1/(1 + x²).
- (f⁻¹)′(b) = 1/f′(a), com f(a) = b.
- Polar: x = r cos θ e y = r sen θ; derive os dois em θ.
- f″ > 0: concavidade para cima, ponto crítico é mínimo.

**Antes de marcar, confira**
- Multipliquei pela derivada de dentro?
- O sinal do segundo termo no quociente é menos?
- O máximo pode estar na ponta do intervalo?
