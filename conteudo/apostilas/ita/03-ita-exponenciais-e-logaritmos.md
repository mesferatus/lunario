# Exponenciais, logaritmos e hiperbólicas
resumo: Igualar bases, trocar de variável, respeitar a existência e usar senh e cosh.
modulo: ita-3
# O que cai e como reconhecer
Quase toda equação exponencial da prova vira uma do segundo grau. Quase todo logaritmo complicado some quando tudo passa para a mesma base.

| A questão mostra… | Faça… |
| --- | --- |
| 4ˣ e 2ˣ juntos | y = 2ˣ, com y > 0 |
| bases 9, 15 e 25 | divida por uma delas |
| log com base raiz ou fração | mude tudo para uma base só |
| "quantos algarismos" | parte inteira do log, mais 1 |
| comparar logaritmos | escreva todos como múltiplos do mesmo L |
| senh e cosh | troque por eˣ, ou use cosh² − senh² = 1 |
# Exponencial | 3.1
**Pergunta que guia o capítulo:** consigo escrever tudo com a mesma base? Se não, o que posso chamar de y?
# Logaritmo | 3.2
**Pergunta que guia o capítulo:** para que valores de x o logaritmo existe? Escreva isso **antes** de mexer na equação.
# Funções hiperbólicas | 3.3
**Pergunta que guia o capítulo:** onde o sinal é diferente do da trigonometria comum? É nesse sinal que a prova coloca a alternativa errada.
# Questões comentadas no estilo da prova
**Questão 1. Troca de variável.** Soma das soluções de 9ˣ − 12 · 3ˣ + 27 = 0.
- y = 3ˣ: y² − 12y + 27 = 0, com y = 3 ou y = 9.
- x = 1 e x = 2. Soma 3.
**Atalho:** o produto dos y é 27 = 3^(x₁ + x₂), então a soma é 3 sem achar cada um.

**Questão 2. Existência.** Resolva log₅(x − 1) + log₅(x + 3) = 1.
- Existência: x > 1.
- (x − 1)(x + 3) = 5, então x² + 2x − 8 = 0 e x = 2 ou x = −4.
- Só x = 2.

**Questão 3. Ordem.** Coloque em ordem a = log₂ 3, b = log₄ 8 e c = log₈ 30.
- Base 2: b = 3/2. a = log₂ 3 e c = (log₂ 30)/3.
- a e b: compare 3 com 2^(3/2) = √8 ≈ 2,83. Logo a > b.
- c e a: compare 30 com 3³ = 27. Logo c > a.
- b < a < c.
**Ideia:** para comparar logaritmos, compare potências inteiras.

**Questão 4. Algarismos.** Quantos algarismos tem 2¹⁰⁰? Use log 2 = 0,30103.
- 100 · 0,30103 = 30,103.
- 31 algarismos.

**Questão 5. Hiperbólica.** Se tgh x = 1/2, quanto vale x?
- (eˣ − e⁻ˣ)/(eˣ + e⁻ˣ) = 1/2. Com y = e²ˣ: (y − 1)/(y + 1) = 1/2.
- 2y − 2 = y + 1, então y = 3 e x = (ln 3)/2.

**Questão 6. Decaimento.** Uma amostra perde metade a cada 6 h. Depois de quanto tempo sobra 1/10? Use log 2 = 0,301.
- (1/2)^(t/6) = 1/10, então (t/6) log 2 = 1.
- t = 6/0,301 ≈ 19,9 h.
# Folha de véspera
**Fórmulas**
- log(ab) = log a + log b. log(aⁿ) = n log a. log de b na base a = log b/log a.
- Trocar base e número inverte: log na base a de b é 1 sobre log na base b de a.
- Base elevada a k divide o log por k.
- cosh²x − senh²x = 1. cosh 2x = cosh²x + senh²x. senh 2x = 2 senh x cosh x.
- cosh(a + b) = cosh a cosh b **+** senh a senh b.
- Derivadas: (senh x)′ = cosh x e (cosh x)′ = senh x, sem sinal de menos.

**Antes de marcar, confira**
- O y da troca é positivo?
- Todos os logaritmos existem na raiz que achei?
- Base entre 0 e 1 inverteu a desigualdade?
- log(a + b) não é log a + log b.
