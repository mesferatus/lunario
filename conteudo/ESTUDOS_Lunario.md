# Lunário: conteúdo de estudo

Este arquivo acompanha o **PROMPT_Lunario.md**. Tem todo o conteúdo das abas **ITA** e **Estudos**: vídeos, anotações completas, cartões e exercícios.

**Para quem vai programar:** leia em partes, um módulo por vez, e converta para os arquivos de dados do app **sem resumir e sem cortar nada**. Fórmulas devem aparecer bem formatadas (por exemplo, com KaTeX), tabelas devem caber na tela do celular e códigos precisam de cor e botão de copiar.

---

## 2.3 Como ler o conteúdo de estudo

- Cada **módulo** (###) tem **tópicos** (####). Transforme cada tópico em uma tela.
- `▶` lista os vídeos na ordem, com o ID do YouTube. Endereço: `https://www.youtube.com/watch?v=ID`. Dentro do app: `https://www.youtube-nocookie.com/embed/ID`.
- `➕` são vídeos extras: ficam recolhidos em "quero ver mais".
- `🎓` é a aula inteira do curso (1h a 2h30), para quem quiser ver tudo. As do CS50x são as versões dubladas em português do canal oficial.
- **Anotação completa** já vem pronta. Mostrar inteira, bonita e dividida em blocos. Abaixo dela fica o espaço para as minhas.
- **Cartões** (dentro da anotação) viram cartões de virar, com repetição espaçada.
- **Fontes** ficam no fim, em letra menor, com link.
- **Exercícios** trazem a resposta entre colchetes. Mostrar a pergunta e só revelar a resposta quando eu tocar.
- `📖` é o meu capítulo completo no Notion, para aprofundar. Endereço: `https://app.notion.com/p/ID`.
- **Eu não preciso assistir a cursos inteiros.** Os vídeos listados já são a seleção.

## 2.4 ITA

Mestrado na área de Informática, com entrada esperada no 2º semestre de 2027. A prova tem matemática e inglês.

**Método:** responder os exercícios do tópico antes. Acertei tudo? Marco e sigo. Errei? Vejo só o vídeo daquele tópico e refaço.

**Mostrar no app:** as provas antigas abaixo são da PG-EIA (Engenharia de Infraestrutura). Confirmar no edital se a minha prova segue o mesmo modelo.

**Trocas em relação ao meu plano antigo:** a playlist de Cálculo parava em limites, a de geometria espacial estava incompleta e a de polinômios era básica demais. Aqui já estão as substitutas.

### Módulo 0. Diagnóstico (semana de 04/01)
- [ ] Prova de 2025-1 em 1h30, sem consulta
- [ ] Separar os erros por tema no caderno de erros
- Resultado: o app destaca os módulos dos temas que errei.

### Módulo 1. Conjuntos e aritmética (11/01)

#### 1.1 Conjuntos
▶ 0aUEDxYjZg8 · Wxm3ugnq9Sw · c5a99sX-Sq8 · eZfFpnvudR0
➕ 6ZZfEs-ccAY (questões avançadas)

**Anotação completa**

**Em uma frase:** conjunto é uma coleção bem definida, e quase toda questão se resolve desenhando o diagrama certo.

**Explicação.** Um elemento *pertence* (∈) a um conjunto; um conjunto *está contido* (⊂) em outro. Essa diferença cai muito em prova. Se A = {1, {2}, 3}, então {2} ∈ A, porque {2} é um dos elementos, mas 2 ∉ A. O conjunto vazio ∅ está contido em qualquer conjunto.

**Operações**

| Símbolo | Nome | O que fica |
| --- | --- | --- |
| A ∪ B | união | quem está em A, em B ou nos dois |
| A ∩ B | interseção | só quem está nos dois |
| A − B | diferença | quem está em A e não em B |
| Aᶜ | complementar | quem está no universo e não em A |

**Fórmulas**
- |A ∪ B| = |A| + |B| − |A ∩ B|
- |A ∪ B ∪ C| = |A| + |B| + |C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|
- Um conjunto de n elementos tem 2ⁿ subconjuntos. Tirando o vazio e ele mesmo, 2ⁿ − 2.
- De Morgan: (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ e (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ

**Por que 2ⁿ?** Para montar um subconjunto, cada elemento tem 2 opções: entra ou não entra. São n decisões, então 2 · 2 · … · 2.

**Exemplo resolvido.** Em 100 pessoas, 60 falam inglês, 45 espanhol e 20 os dois. Comece pelo centro do diagrama: 20. Só inglês: 60 − 20 = 40. Só espanhol: 45 − 20 = 25. Falam algum: 40 + 20 + 25 = 85. Nenhum: 15.

**Erros comuns**
- Começar pelos totais e contar a interseção duas vezes. Sempre preencha de dentro para fora.
- Escrever 2 ⊂ A quando 2 é elemento. O certo é 2 ∈ A ou {2} ⊂ A.
- Achar que A − B = B − A.

**Truque:** "E" é interseção, "OU" é união. No OU da matemática, os dois também valem.

**Cartões**
- Quantos subconjuntos tem um conjunto de n elementos? → 2ⁿ
- Complementar da união? → interseção dos complementares
- {∅} é vazio? → não, tem 1 elemento

**Exercícios:** (1) De 100 pessoas, 60 falam inglês, 45 espanhol e 20 os dois. Quantas não falam nenhum? [15] (2) Quantos subconjuntos tem um conjunto de 5 elementos? [32]

#### 1.2 Divisibilidade, primos, MDC e MMC
▶ 6YnChMLDcos · kjg8a41wwjQ · QCMUMufcK5M · NWtwEm8M2qw

**Anotação completa**

**Em uma frase:** todo inteiro maior que 1 se quebra em primos de um único jeito, e é essa quebra que entrega MDC, MMC e número de divisores.

**Explicação.** Dizer que a divide b (a | b) é dizer que b = a · k, com k inteiro. Primo é o inteiro maior que 1 que só tem dois divisores positivos: 1 e ele mesmo. O número 1 não é primo, e o 2 é o único primo par.

**Critérios rápidos**
- Por 3: soma dos algarismos divisível por 3. Por 9: soma divisível por 9.
- Por 4: os dois últimos algarismos formam múltiplo de 4. Por 8: os três últimos.
- Por 6: divisível por 2 e por 3. Por 11: soma alternada dos algarismos divisível por 11.

**MDC e MMC pela fatoração.** 84 = 2² · 3 · 7 e 126 = 2 · 3² · 7.
- MDC: fatores comuns, menor expoente → 2 · 3 · 7 = 42
- MMC: todos os fatores, maior expoente → 2² · 3² · 7 = 252
- Conferindo: 42 · 252 = 10584 = 84 · 126. Essa igualdade vale para dois números positivos, não para três.

**Algoritmo de Euclides** (rápido para números grandes): MDC(a, b) = MDC(b, resto de a por b). Exemplo: MDC(126, 84) = MDC(84, 42) = MDC(42, 0) = 42.

**Quantidade de divisores:** se n = p^a · q^b, há (a+1)(b+1) divisores positivos. Para 84 = 2² · 3 · 7: 3 · 2 · 2 = 12.

**Congruência, em uma ideia:** a ≡ b (mod m) quando a e b deixam o mesmo resto por m. Serve para achar resto de potência. Resto de 7¹⁰⁰ por 6: como 7 ≡ 1, o resto é 1¹⁰⁰ = 1.

**Como reconhecer no enunciado**
- "Maior tamanho possível, sem sobrar" → MDC
- "Quando acontecem juntos de novo" → MMC

**Erros comuns:** achar que MDC é maior que MMC; esquecer que primos entre si têm MDC 1, mesmo sem serem primos, como 8 e 15.

**Cartões**
- MDC de números primos entre si? → 1
- Quantos divisores tem p³q²? → 12
- 1 é primo? → não

**Exercícios:** (1) MDC e MMC de 84 e 126. [42 e 252] (2) Dois ônibus saem juntos e voltam a cada 12 e 18 min. Quando coincidem? [36 min]

### Módulo 2. Álgebra (18/01)

#### 2.1 Potências, raízes, produtos notáveis e fatoração
▶ 4Vfw1XiHTpM · QmIjZgKhAEo · _3YQvVKbqn0 · 3amBZupsIdc

**Anotação completa**

**Em uma frase:** produtos notáveis são atalhos, e fatorar é fazer o caminho de volta.

**Potências.** aᵐ · aⁿ = aᵐ⁺ⁿ; aᵐ / aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; a⁰ = 1 e a⁻ⁿ = 1/aⁿ, com a ≠ 0. Expoente fracionário é raiz: a^(m/n) = ⁿ√(aᵐ), para a positivo.

**Raízes.** √(ab) = √a · √b para a e b não negativos. Atenção máxima: √(x²) = |x|. Se x = −3, √9 = 3, não −3.

**Produtos notáveis**
- (a + b)² = a² + 2ab + b²
- (a − b)² = a² − 2ab + b²
- (a + b)(a − b) = a² − b²
- (a + b)³ = a³ + 3a²b + 3ab² + b³
- a³ + b³ = (a + b)(a² − ab + b²)
- a³ − b³ = (a − b)(a² + ab + b²)
- (a + b + c)² = a² + b² + c² + 2(ab + ac + bc)

**Roteiro para fatorar**
1. Há fator comum? Coloque em evidência.
2. Dois termos: diferença de quadrados, ou soma ou diferença de cubos?
3. Três termos: trinômio quadrado perfeito, ou soma e produto?
4. Quatro termos: agrupe de dois em dois.

**Exemplo clássico de prova.** Se x + 1/x = 3, quanto vale x² + 1/x²? Eleve ao quadrado: x² + 2 · x · (1/x) + 1/x² = 9. O termo do meio vale 2, então x² + 1/x² = 7. Para o cubo: (x + 1/x)³ = x³ + 1/x³ + 3(x + 1/x), logo x³ + 1/x³ = 27 − 9 = 18.

**Racionalizar:** para 1/(√5 − √2), multiplique em cima e embaixo por √5 + √2. O denominador vira 5 − 2 = 3.

**Erros comuns**
- (a + b)² = a² + b². Falta o 2ab. Teste com 1 e 1: 4 não é 2.
- √(a + b) = √a + √b. Teste com 9 e 16: 5 não é 7.
- Cortar parcelas em fração: em (x + 2)/2, o 2 não corta.

**Cartões**
- a² − b²? → (a + b)(a − b)
- √(x²)? → |x|
- x² + 1/x², se x + 1/x = k? → k² − 2

**Exercícios:** (1) Se x + 1/x = 3, quanto vale x² + 1/x²? [7] (2) Fatore x³ − 8. [(x−2)(x²+2x+4)]

#### 2.2 Equações
▶ toAaUBwitFE · qYQllsg8ka8 · YEaQDJeADTg · gJFfBSlzl8U

**Anotação completa**

**Em uma frase:** resolver é transformar a equação sem mudar as soluções, e testar quando algum passo puder criar solução falsa.

**Segundo grau.** Em ax² + bx + c = 0, com a ≠ 0: Δ = b² − 4ac e x = (−b ± √Δ)/2a.
- Δ > 0: duas raízes reais. Δ = 0: uma raiz dupla. Δ < 0: nenhuma raiz real.
- Soma S = −b/a e produto P = c/a. A equação pode ser escrita como x² − Sx + P = 0.
- Forma fatorada: a(x − x₁)(x − x₂).

**De onde vem a fórmula.** Completando quadrados. Em x² + 6x + 5 = 0: x² + 6x + 9 = 4, isto é, (x + 3)² = 4, então x = −1 ou x = −5. Saber completar quadrados ajuda depois em circunferências e integrais.

**Biquadrada.** x⁴ − 5x² + 4 = 0. Troque y = x²: y² − 5y + 4 = 0, y = 1 ou y = 4, então x = ±1 ou x = ±2. Se y desse negativo, não haveria x real.

**Irracional.** √(x + 3) = x − 3. Elevando: x + 3 = x² − 6x + 9, ou x² − 7x + 6 = 0, com x = 1 ou x = 6. Teste na original: para x = 1, √4 = 2, mas 1 − 3 = −2, falso. Para x = 6, √9 = 3 e 6 − 3 = 3, certo. Resposta: 6.

**Por que surge raiz falsa?** Porque elevar ao quadrado apaga o sinal: 2 e −2 têm o mesmo quadrado.

**Modular simples.** |x − 2| = 5 significa distância 5 até o 2: x = 7 ou x = −3.

**Erros comuns**
- Dividir os dois lados por x e perder a solução x = 0. Em x² = 3x, passe tudo para um lado: x(x − 3) = 0.
- Trocar o sinal da soma: é −b/a.
- Não testar na equação irracional.

**Cartões**
- Soma e produto das raízes? → −b/a e c/a
- Quando preciso testar? → quando elevo ao quadrado ou há x no denominador
- Condição para raízes reais iguais? → Δ = 0

**Exercícios:** (1) √(x+3) = x − 3. [6; o 1 é falso] (2) x⁴ − 5x² + 4 = 0. [±1 e ±2]

#### 2.3 Inequações
▶ UKgRWYwrzd0 · Rh99ZjA2NuU · u1zvLoATa-8

**Anotação completa**

**Em uma frase:** inequação é um estudo de sinais, não uma equação com outro símbolo.

**Regra de ouro.** Somar ou subtrair não muda nada. Multiplicar ou dividir por número negativo inverte o sentido: de −2x > 6 vem x < −3.

**Segundo grau.** Ache as raízes e imagine a parábola.
- a > 0: positiva fora das raízes, negativa entre elas.
- a < 0: o contrário.

Em x² − 5x + 6 ≤ 0, as raízes são 2 e 3 e a parábola abre para cima. Queremos onde ela fica abaixo ou no eixo: 2 ≤ x ≤ 3.

**Produto e quociente: quadro de sinais.** Resolva (x − 1)/(x + 2) ≥ 0.
1. Pontos que zeram: x = 1 (em cima) e x = −2 (embaixo).
2. Intervalos: antes de −2, entre −2 e 1, depois de 1.
3. Sinais: (−)/(−) = +; (−)/(+) = −; (+)/(+) = +.
4. Resposta: x < −2 ou x ≥ 1. O 1 entra, porque o quociente pode ser zero. O −2 nunca entra, porque zera o denominador.

**Quando o lado direito não é zero.** Em (x + 1)/(x − 2) > 3, não multiplique cruzado. Passe o 3: (x + 1 − 3x + 6)/(x − 2) > 0, isto é, (−2x + 7)/(x − 2) > 0. Aí faça o quadro: 2 < x < 7/2.

**Inequações simultâneas:** resolva cada uma e faça a interseção na reta.

**Raiz par:** se um fator aparece ao quadrado, ele não troca de sinal ao passar pela raiz. Em (x − 1)²(x + 3) > 0, a resposta é x > −3 com x ≠ 1.

**Erros comuns**
- Multiplicar pelo denominador sem saber o sinal.
- Incluir na resposta o número que zera o denominador.
- Concluir "x > ±2" de x² > 4. O certo é x < −2 ou x > 2.

**Cartões**
- Quando o sinal inverte? → ao multiplicar ou dividir por negativo
- x² < 9? → −3 < x < 3
- O zero do denominador entra? → nunca

**Exercícios:** (1) x² − 5x + 6 ≤ 0. [2 ≤ x ≤ 3] (2) (x−1)/(x+2) ≥ 0. [x < −2 ou x ≥ 1]

### Módulo 3. Exponenciais e logaritmos (25/01)

#### 3.1 Exponencial
▶ SXkjJZHM5UU · 3EXISt9iVqg · NPBry6hE3NA · Y7gaJoRnLAY
➕ CFb6-3bR98M

**Anotação completa**

**Em uma frase:** na exponencial, a incógnita está no expoente, e a saída é igualar as bases ou trocar de variável.

**A função.** f(x) = aˣ, com a > 0 e a ≠ 1. O domínio são todos os reais e a imagem são só os positivos: o gráfico nunca toca o eixo x. Sempre passa por (0, 1).
- a > 1: cresce. 0 < a < 1: decresce.

**Tipo 1, mesma base.** 8ˣ = 32 vira 2³ˣ = 2⁵, então x = 5/3. Pode igualar os expoentes porque a função é injetora.

**Tipo 2, trocar de variável.** 4ˣ − 5 · 2ˣ + 4 = 0. Como 4ˣ = (2ˣ)², faça y = 2ˣ: y² − 5y + 4 = 0, y = 1 ou y = 4. Voltando: 2ˣ = 1 dá x = 0; 2ˣ = 4 dá x = 2. Se aparecesse y negativo, seria descartado, porque 2ˣ é sempre positivo.

**Tipo 3, fator comum.** 3ˣ⁺¹ + 3ˣ = 36. Coloque 3ˣ em evidência: 3ˣ(3 + 1) = 36, 3ˣ = 9, x = 2.

**Inequações.** Com base maior que 1, mantém o sentido. Com base entre 0 e 1, inverte. Em (1/3)ˣ > 9: escreva 3⁻ˣ > 3², então −x > 2 e x < −2.

**No mundo real.** Crescimento de bactérias, juros compostos e decaimento radioativo seguem N = N₀ · aᵗ. Meia-vida T: N = N₀ · (1/2)^(t/T).

**Erros comuns**
- 2ˣ · 3ˣ = 6²ˣ. O certo é 6ˣ.
- 2ˣ + 2ˣ = 4ˣ. O certo é 2 · 2ˣ = 2ˣ⁺¹.
- Esquecer de inverter com base menor que 1.

**Truque:** viu 4 e 2, ou 9 e 3, na mesma equação? É segundo grau disfarçado.

**Cartões**
- Imagem de aˣ? → reais positivos
- (1/2)ˣ < (1/2)³? → x > 3
- 2ˣ = −4 tem solução real? → não

**Exercícios:** (1) 4ˣ − 5·2ˣ + 4 = 0. [0 e 2] (2) (1/3)ˣ > 9. [x < −2]

#### 3.2 Logaritmo
▶ 9qahX25kwXw · fKF3sK3cP-g · WfY7X03IOsE · V_13aZrQpV4 · s9KdcPl0QpM
➕ LXamhAIIaUg · VH0LnZLs3z4 (1h de exercícios)

**Anotação completa**

**Em uma frase:** logaritmo é o expoente. Perguntar log₂ 8 é perguntar "2 elevado a quanto dá 8?".

**Definição.** log_b a = c ⇔ bᶜ = a. Condições: a > 0, b > 0 e b ≠ 1. Consequências: log_b 1 = 0; log_b b = 1; b^(log_b a) = a.

**Propriedades**
- log(xy) = log x + log y
- log(x/y) = log x − log y
- log(xⁿ) = n · log x, para x > 0
- Mudança de base: log_b a = log_c a / log_c b
- log_b a = 1 / log_a b
- log na base bᵏ de a = (1/k) · log_b a

**De onde vem a do produto.** Se x = bᵐ e y = bⁿ, então xy = bᵐ⁺ⁿ, e o expoente é m + n. As regras do log são as da potência, vistas do outro lado.

**Equação, passo a passo.** log₂ x + log₂(x − 2) = 3.
1. Condições: x > 0 e x > 2, logo x > 2.
2. Junte: log₂[x(x − 2)] = 3.
3. Passe para potência: x² − 2x = 8.
4. Raízes: 4 e −2. Só o 4 respeita x > 2.

**Inequação.** Base maior que 1 mantém; entre 0 e 1 inverte. log_(1/2)(x − 1) > 1: a condição é x > 1. Invertendo, x − 1 < 1/2, x < 3/2. Resposta: 1 < x < 3/2.

**Gráfico.** É o espelho da exponencial em relação a y = x. Passa por (1, 0) e tem assíntota vertical em x = 0.

**Bases famosas.** log sem base costuma ser base 10; ln é base e ≈ 2,718. Em computação, log₂ aparece na busca binária: dobrar os dados custa só um passo a mais.

**Erros comuns**
- log(x + y) = log x + log y. Não existe.
- (log x)² = 2 log x. Quem desce é o expoente de dentro.
- Escrever log(x²) = 2 log x sem cuidado: se x pode ser negativo, é 2 log|x|.
- Esquecer a condição de existência.

**Cartões**
- log_b 1? → 0
- log₄ 8? → 3/2
- Primeira coisa a fazer numa equação com log? → condições de existência

**Exercícios:** (1) log₂x + log₂(x−2) = 3. [4] (2) log na base 1/2 de (x−1) > 1. [1 < x < 3/2]

### Módulo 4. Funções (01/02)

#### 4.1 Domínio, gráfico e paridade
▶ G3zjNRYbDv8 · Y1urlgE0lBU · HYvlmUiRpGc
➕ 5aLsdGSxCM4

**Anotação completa**

**Em uma frase:** função é uma máquina: cada entrada permitida produz exatamente uma saída.

**Vocabulário.** Domínio é o conjunto das entradas; contradomínio, onde as saídas podem estar; imagem, as saídas que realmente aparecem. No gráfico, o domínio se lê no eixo x e a imagem no eixo y. **Teste da reta vertical:** se alguma vertical corta o gráfico em 2 pontos, não é função.

**Achar o domínio nos reais**

| Expressão | Exigência |
| --- | --- |
| 1/g(x) | g(x) ≠ 0 |
| raiz de índice par de g(x) | g(x) ≥ 0 |
| log de g(x) | g(x) > 0 |
| raiz par no denominador | g(x) > 0 |

Com mais de uma, faça a interseção. Em √(x − 2)/(x − 5): x ≥ 2 e x ≠ 5.

**Paridade**
- Par: f(−x) = f(x). Simétrica em relação ao eixo y. Exemplos: x², cos x, |x|.
- Ímpar: f(−x) = −f(x). Simétrica em relação à origem. Exemplos: x³, sen x.
- Muitas não são nenhuma das duas, como x² + x.

Teste em f(x) = x³ + x: f(−x) = −x³ − x = −f(x). Ímpar. Se a ímpar está definida em 0, então f(0) = 0.

**Mexer no gráfico**
- f(x) + k sobe k. f(x + k) anda k para a **esquerda**.
- −f(x) espelha no eixo x. f(−x) espelha no eixo y.
- |f(x)| dobra para cima a parte negativa.

**Taxa média de variação:** [f(b) − f(a)]/(b − a). Guarde essa ideia: a derivada nasce dela.

**Erros comuns**
- Simplificar antes de achar o domínio. (x² − 4)/(x − 2) vira x + 2, mas continua sem o 2.
- Achar que f(x + 3) anda para a direita.
- Dizer que toda função é par ou ímpar.

**Cartões**
- Domínio de log(x − 1)? → x > 1
- Gráfico de função ímpar é simétrico a quê? → à origem
- f(x − 4) anda para onde? → 4 à direita

**Exercícios:** (1) Domínio de √(x−2)/(x−5). [x ≥ 2 e x ≠ 5] (2) x³ + x é par ou ímpar? [ímpar]

#### 4.2 Injetora, sobrejetora, composta e inversa
▶ B8TtvV_vKQc · V9yhPL87lGs · k-BPycvaZLA
➕ OMvGmAB96do · 057CkKna7kM · mytzKEjGM_A · HXAdRVV_SMc

**Anotação completa**

**Em uma frase:** só dá para voltar atrás, isto é, ter inversa, quando ninguém divide a mesma saída e nenhuma saída sobra.

**Classificação.** Pense em pessoas escolhendo cadeiras.
- **Injetora:** ninguém divide cadeira. Entradas diferentes, saídas diferentes. No gráfico, toda horizontal corta no máximo uma vez.
- **Sobrejetora:** nenhuma cadeira vazia. Imagem = contradomínio.
- **Bijetora:** as duas coisas. É a única que tem inversa.

O contradomínio importa: x² de ℝ em ℝ não é injetora nem sobrejetora. De [0, ∞) em [0, ∞), é bijetora e a inversa é √x.

**Composta.** (f ∘ g)(x) = f(g(x)): primeiro age a de dentro. Com f(x) = 2x + 1 e g(x) = x²: f(g(3)) = f(9) = 19, mas g(f(3)) = g(7) = 49. A ordem muda o resultado.

**Descobrir f a partir da composta.** Se f(x + 1) = x² + 3x, faça t = x + 1, x = t − 1: f(t) = (t − 1)² + 3(t − 1) = t² + t − 2.

**Inversa, passo a passo.** f(x) = (2x + 1)/(x − 3).
1. y = (2x + 1)/(x − 3)
2. y(x − 3) = 2x + 1
3. xy − 2x = 3y + 1, então x(y − 2) = 3y + 1
4. x = (3y + 1)/(y − 2). Trocando o nome: f⁻¹(x) = (3x + 1)/(x − 2)

O domínio de f⁻¹ é a imagem de f. Aqui, f nunca vale 2, e por isso x ≠ 2 na inversa.

**Propriedades**
- f(f⁻¹(x)) = x
- (f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹. É como meia e sapato: para desfazer, tire primeiro o sapato.
- Os gráficos de f e f⁻¹ são espelhos em relação a y = x.

**Erros comuns:** confundir f⁻¹(x) com 1/f(x); compor na ordem errada; inverter função que não é injetora sem restringir o domínio.

**Cartões**
- Qual função tem inversa? → a bijetora
- (f ∘ g)(x) quem age primeiro? → g
- Se f(2) = 7, quanto é f⁻¹(7)? → 2

**Exercícios:** (1) f(x) = 2x+1 e g(x) = x². Calcule f(g(3)) e g(f(3)). [19 e 49] (2) Inversa de (2x+1)/(x−3). [(3x+1)/(x−2)]

#### 4.3 Quadrática e modular
▶ ZnxMdyN4Xp8 · U9I1LFFcUkw · HMEBmYNncuQ · 2fFnD5vgE5Q · jnEskZaPah0

**Anotação completa**

**Em uma frase:** na quadrática, tudo gira em torno do vértice; no módulo, tudo é distância.

**Quadrática.** f(x) = ax² + bx + c.
- a > 0 abre para cima e tem mínimo; a < 0 abre para baixo e tem máximo.
- Vértice: x_v = −b/2a, que é a média das raízes, e y_v = −Δ/4a.
- c é onde o gráfico corta o eixo y.
- Forma canônica: a(x − x_v)² + y_v. Mostra o vértice na hora.

**Exemplo de máximo.** Lucro L(x) = −x² + 40x − 300. O vértice está em x = 20 e L(20) = −400 + 800 − 300 = 100. Produzir 20 unidades dá o maior lucro, 100.

**Módulo.** |x| é a distância até 0: vale x se x ≥ 0 e −x se x < 0. |x − a| é a distância entre x e a.

| Situação, com k > 0 | Vira |
| --- | --- |
| \|x\| = k | x = k ou x = −k |
| \|x\| < k | −k < x < k |
| \|x\| > k | x < −k ou x > k |

Se k < 0: |x| = k não tem solução, e |x| > k vale para todo x.

**Dois módulos, por intervalos.** |x − 1| + |x + 2| = 5. Pontos de troca: −2 e 1.
- x < −2: −(x − 1) − (x + 2) = −2x − 1 = 5, x = −3. Serve.
- −2 ≤ x < 1: −(x − 1) + (x + 2) = 3. Nunca dá 5.
- x ≥ 1: 2x + 1 = 5, x = 2. Serve.

Pensando em distância: a soma das distâncias até 1 e até −2 é 5. Como eles distam 3, sobra 1 para cada lado: −3 e 2.

**Útil:** |x|² = x², |xy| = |x||y| e a desigualdade triangular |x + y| ≤ |x| + |y|.

**Erros comuns:** escrever |x| > 3 como −3 > x > 3; não conferir se a solução cai no intervalo analisado; achar que y_v é −b/2a.

**Cartões**
- x do vértice? → −b/2a
- |x − 4| < 2? → 2 < x < 6
- |2x + 1| = −3? → sem solução

**Exercícios:** (1) |2x − 1| < 5. [−2 < x < 3] (2) Valor mínimo de x² − 6x + 11. [2]

### Módulo 5. Trigonometria (08/02)

#### 5.1 Arcos, triângulo retângulo e ciclo
▶ P4UCQ-ncE5s · IwDSokY2FvQ · GlgXTWP1HoM · m6gboP61E6s
➕ zZmNCqcIClE · 5OwCSNyamYE · _tQKo6OtpVY

**Anotação completa**

**Em uma frase:** o ciclo trigonométrico transforma ângulos em coordenadas: cosseno é o x, seno é o y.

**Radianos.** 1 radiano é o ângulo cujo arco mede o mesmo que o raio. A volta inteira tem 2π, então π rad = 180°. Para converter graus em radianos, multiplique por π/180: 150° = 5π/6. Comprimento do arco: L = r · θ, com θ em radianos.

**Triângulo retângulo.** sen = oposto/hipotenusa; cos = adjacente/hipotenusa; tg = oposto/adjacente = sen/cos.

| Ângulo | sen | cos | tg |
| --- | --- | --- | --- |
| 30° | 1/2 | √3/2 | √3/3 |
| 45° | √2/2 | √2/2 | 1 |
| 60° | √3/2 | 1/2 | √3 |

**Ciclo.** Raio 1, começando em (1, 0) e girando no sentido anti-horário.

| Quadrante | sen | cos | tg |
| --- | --- | --- | --- |
| 1º | + | + | + |
| 2º | + | − | − |
| 3º | − | − | + |
| 4º | − | + | − |

**Redução ao 1º quadrante.** Veja a distância até o eixo horizontal. 150° dista 30° de 180°: sen 150° = 1/2 e cos 150° = −√3/2.

**Relações**
- sen²x + cos²x = 1. É Pitágoras no ciclo.
- 1 + tg²x = sec²x e 1 + cotg²x = cossec²x
- sec = 1/cos, cossec = 1/sen, cotg = cos/sen
- sen(90° − x) = cos x

**Exemplo.** sen x = 3/5 no 2º quadrante. cos²x = 1 − 9/25 = 16/25. No 2º quadrante o cosseno é negativo: −4/5. Logo tg x = −3/4.

**Período e amplitude.** Em y = A + B sen(Cx + D): vai de A − |B| até A + |B| e o período é 2π/|C|. O da tangente é π/|C|.

**Erros comuns:** esquecer o sinal do quadrante ao tirar a raiz; calculadora em graus com ângulo em radianos; achar que sec é o inverso do seno.

**Truque:** "seno, sem sono": o seno está de pé, no eixo vertical. O cosseno está com sono, deitado no horizontal.

**Cartões**
- 240° em radianos? → 4π/3
- Sinal do cosseno no 3º quadrante? → negativo
- Período de sen 2x? → π

**Exercícios:** (1) 150° em radianos. [5π/6] (2) sen x = 3/5 no 2º quadrante. Quanto vale cos x? [−4/5]

#### 5.2 Equações trigonométricas
▶ rxpxqQJYYHs · RH2W335EqN4 · 1GAvoI_YKnc · Jzts45FmShI
➕ IOF3GUbuLdc (1h de exercícios)

**Anotação completa**

**Em uma frase:** ache os ângulos de uma volta e acrescente as voltas completas.

**As três básicas**, com k inteiro
- sen x = sen a → x = a + 2kπ ou x = π − a + 2kπ
- cos x = cos a → x = ±a + 2kπ
- tg x = tg a → x = a + kπ

**Por quê?** No ciclo, dois pontos têm a mesma altura (seno), simétricos em relação ao eixo vertical. Dois têm o mesmo x (cosseno), simétricos em relação ao horizontal. A tangente se repete a cada meia volta.

**Exemplo completo.** 2sen²x + sen x − 1 = 0 em [0, 2π).
1. y = sen x: 2y² + y − 1 = 0.
2. y = 1/2 ou y = −1. Os dois estão entre −1 e 1, valem.
3. sen x = 1/2: x = π/6 ou 5π/6. sen x = −1: x = 3π/2.

**Quando há seno e cosseno juntos.** Use sen² + cos² = 1 para deixar um só. Em 2cos²x = 3 sen x: 2(1 − sen²x) = 3 sen x, 2y² + 3y − 2 = 0, y = 1/2 ou y = −2. O −2 é impossível. Fica sen x = 1/2.

**Tipo a·sen x + b·cos x = c.** Em sen x + cos x = 1, divida por √2: sen(x + π/4) = √2/2. Então x + π/4 = π/4 ou 3π/4, somando voltas: x = 2kπ ou x = π/2 + 2kπ.

**Funções inversas.** arcsen responde entre −π/2 e π/2; arccos, entre 0 e π; arctg, entre −π/2 e π/2, sem os extremos. Por isso arcsen(sen 5π/6) = π/6, e não 5π/6.

**Argumento diferente de x.** Em sen 2x = 1/2 com x em [0, 2π), o 2x percorre [0, 4π). São 4 soluções: π/12, 5π/12, 13π/12 e 17π/12.

**Erros comuns**
- Dar só a solução do 1º quadrante.
- Dividir por sen x ou cos x e perder soluções. Fatore.
- Elevar ao quadrado e não testar.

**Cartões**
- cos x = 1/2 em [0, 2π)? → π/3 e 5π/3
- sen x = 2? → sem solução real
- Solução geral de tg x = 1? → π/4 + kπ

**Exercícios:** (1) 2sen²x + sen x − 1 = 0 em [0, 2π). [π/6, 5π/6 e 3π/2]

#### 5.3 Soma de arcos e arco duplo
▶ 6otHLB-NA6s · TH7fYau1V4E · WMg-noRLRtY · tK99JIN-idA · lYsl2_6soV8 · jUcbNmcmR6k
➕ TAJXwMiozUk

**Anotação completa**

**Em uma frase:** seno da soma não é soma dos senos; aprenda duas fórmulas e deduza o resto.

**As duas mães**
- sen(a ± b) = sen a cos b ± sen b cos a
- cos(a ± b) = cos a cos b ∓ sen a sen b. O sinal troca.

**As filhas**
- tg(a + b) = (tg a + tg b)/(1 − tg a tg b)
- Arco duplo, com b = a: sen 2a = 2 sen a cos a; cos 2a = cos²a − sen²a = 2cos²a − 1 = 1 − 2sen²a; tg 2a = 2tg a/(1 − tg²a)
- Arco metade, isolando em cos 2a: cos²a = (1 + cos 2a)/2 e sen²a = (1 − cos 2a)/2. Vão voltar nas integrais.

**Transformar soma em produto**
- sen p + sen q = 2 sen((p + q)/2) cos((p − q)/2)
- cos p + cos q = 2 cos((p + q)/2) cos((p − q)/2)
- cos p − cos q = −2 sen((p + q)/2) sen((p − q)/2)

**Exemplo 1.** cos 75° = cos(45° + 30°) = (√2/2)(√3/2) − (√2/2)(1/2) = (√6 − √2)/4.

**Exemplo 2.** sen x + cos x = 1/2. Eleve ao quadrado: 1 + 2 sen x cos x = 1/4, então sen 2x = −3/4.

**Exemplo 3.** Resolver sen 3x + sen x = 0. Em produto: 2 sen 2x cos x = 0. Então 2x = kπ ou cos x = 0. Juntando, x = kπ/2.

**Truque da música:** seno, "sinhá Cosinha, Cosinha sinhá" (sen·cos, sen·cos), mantém o sinal. Cosseno, "coça coça, senta senta" (cos·cos, sen·sen), troca o sinal.

**Erros comuns**
- sen(a + b) = sen a + sen b. Teste com 30° e 60°: 1 não é (1 + √3)/2.
- sen 2x = 2 sen x. Falta o cos x.
- Escolher a forma errada de cos 2a: use a que deixa só a função que já existe na equação.

**Cartões**
- sen 2a? → 2 sen a cos a
- cos 2a só com seno? → 1 − 2sen²a
- sen²a em função de cos 2a? → (1 − cos 2a)/2

**Exercícios:** (1) cos 75°. [(√6 − √2)/4] (2) sen x + cos x = 1/2. Quanto vale sen 2x? [−3/4]

#### 5.4 Leis dos senos e dos cossenos
▶ -aqfFvg49zs · CtOonrVQqbQ

**Anotação completa**

**Em uma frase:** são as ferramentas para triângulos que não têm ângulo reto.

**Lei dos senos.** a/sen A = b/sen B = c/sen C = 2R, em que R é o raio da circunferência que passa pelos três vértices. Cada lado combina com o ângulo em frente a ele.

**Lei dos cossenos.** a² = b² + c² − 2bc · cos A. É Pitágoras com um ajuste: se A = 90°, o cosseno é 0 e sobra a² = b² + c².

**Qual usar?**

| Tenho | Uso |
| --- | --- |
| dois ângulos e um lado | senos |
| dois lados e o ângulo entre eles | cossenos |
| três lados | cossenos |
| dois lados e um ângulo que não está entre eles | senos, com cuidado |

**Exemplo 1.** Lados 5 e 7, com 60° entre eles: c² = 25 + 49 − 2 · 5 · 7 · 1/2 = 39, c = √39.

**Exemplo 2.** Lado 6 oposto a 30°. Raio da circunferência circunscrita: 6/sen 30° = 12 = 2R, R = 6.

**Tipo de triângulo.** Com a sendo o maior lado:
- a² < b² + c²: acutângulo
- a² = b² + c²: retângulo
- a² > b² + c²: obtusângulo

**O caso ambíguo.** Com dois lados e um ângulo fora deles, a lei dos senos dá sen B, e podem existir dois ângulos: B e 180° − B. Teste se cada um cabe, isto é, se a soma com o ângulo dado fica abaixo de 180°.

**Áreas**
- (1/2) · b · c · sen A
- abc/(4R)
- Heron: √[p(p − a)(p − b)(p − c)], com p a metade do perímetro

**Erros comuns:** combinar o lado com o ângulo errado; esquecer que cosseno de ângulo obtuso é negativo, o que faz o termo final somar; ignorar a segunda solução.

**Cartões**
- a/sen A é igual a quê, além das outras razões? → 2R
- Três lados conhecidos: qual lei? → cossenos
- Lados 3, 5 e 7: que tipo? → obtusângulo (49 > 34)

**Exercícios:** (1) Lados 5 e 7 com ângulo de 60° entre eles. Terceiro lado? [√39]

### Módulo 6. Geometria plana e espacial (15/02)

#### 6.1 Triângulos e semelhança
▶ LxFlnxS6iMg · f4JBVvr72MQ · XlJEpO0K4b0
➕ dAZ-mUZbA-A · MQw2524ZZcU

**Anotação completa**

**Em uma frase:** quase toda questão difícil de plana esconde dois triângulos semelhantes.

**Semelhança.** Dois triângulos são semelhantes se têm dois ângulos iguais (AA). Também valem lados proporcionais (LLL) e dois lados proporcionais com o ângulo entre eles igual (LAL). Uma reta paralela a um lado sempre cria um triângulo semelhante.

**Razões.** Se os lados estão na razão k, alturas, medianas e perímetros também. Áreas ficam em k² e volumes em k³. Dobrar uma foto quadruplica o papel.

**Triângulo retângulo**, com altura h sobre a hipotenusa a, projeções m e n
- a² = b² + c²
- h² = m · n
- b² = a · m, em que m é a projeção de b
- a · h = b · c

**Pontos notáveis**
- Baricentro: encontro das medianas; divide cada uma em 2:1 a partir do vértice.
- Incentro: das bissetrizes; centro da circunferência inscrita.
- Circuncentro: das mediatrizes; centro da circunscrita.
- Ortocentro: das alturas.

**Bissetriz interna:** divide o lado oposto em partes proporcionais aos lados vizinhos.

**Áreas do triângulo:** base × altura/2; (1/2)ab · sen C; p · r, com p semiperímetro e r raio da inscrita; no equilátero, L²√3/4, com altura L√3/2.

**Exemplo.** Triângulo 3, 4 e 5: área 6 e semiperímetro 6. De 6 = 6 · r vem r = 1. A altura sobre a hipotenusa é 3 · 4/5 = 2,4.

**Existência:** cada lado é menor que a soma dos outros dois e maior que a diferença.

**Erros comuns:** montar a proporção com lados que não se correspondem (marque os ângulos iguais antes); usar k na área em vez de k²; supor que a figura está em escala.

**Truque:** decore os trios 3-4-5, 5-12-13, 8-15-17 e 7-24-25, e seus múltiplos.

**Cartões**
- Razão das áreas se os lados estão em 2:3? → 4:9
- Altura do equilátero de lado L? → L√3/2
- O baricentro divide a mediana em quê? → 2:1

**Exercícios:** (1) Raio da circunferência inscrita no triângulo 3, 4 e 5. [1] (2) Área do triângulo equilátero de lado 6. [9√3]

#### 6.2 Circunferência
▶ kIqcsGBKRq0 · qKyE7Q8rr1I · NKEPE99XOkQ · oaN_ui6K2w4
➕ JphuTOv_kE8 · MNxLUQQDr18

**Anotação completa**

**Em uma frase:** em circunferência, procure o centro, trace raios e use que o ângulo inscrito é metade do central.

**Ângulos**
- Central: vértice no centro; mede o mesmo que o arco.
- Inscrito: vértice na circunferência; mede metade do arco.
- Inscritos no mesmo arco são iguais.
- Triângulo com um lado no diâmetro é retângulo, porque enxerga um arco de 180°.
- Vértice dentro: média dos dois arcos. Vértice fora: metade da diferença dos arcos.

**Tangentes.** O raio é perpendicular à tangente no ponto de contato. De um ponto externo saem duas tangentes de mesmo tamanho.

**Potência de ponto**
- Cordas que se cruzam: PA · PB = PC · PD
- Duas secantes de fora: PA · PB = PC · PD, sempre medindo a partir de P
- Tangente e secante: PT² = PA · PB

**Quadriláteros.** Inscrito numa circunferência: ângulos opostos somam 180°. Circunscrito: somas dos lados opostos são iguais.

**Medidas**
- Comprimento 2πr; área πr²
- Arco: r · θ; setor: r²θ/2, com θ em radianos
- Coroa: π(R² − r²)
- Segmento circular: setor menos triângulo

**Polígonos regulares.** Ângulo interno: (n − 2) · 180°/n. Diagonais: n(n − 3)/2. O hexágono regular é feito de 6 triângulos equiláteros, e o lado é igual ao raio.

**Exemplo 1.** Setor de raio 6 e 60°: 1/6 do círculo, 36π/6 = 6π.

**Exemplo 2.** De P, uma tangente mede 6 e uma secante tem parte externa 4. Então 36 = 4 · PB, PB = 9, e a corda mede 5.

**Erros comuns:** usar só a parte de dentro da secante em vez da distância toda a partir de P; confundir ângulo central com inscrito; usar grau na fórmula com θ.

**Cartões**
- Ângulo inscrito num arco de 80°? → 40°
- Tangente e secante? → PT² = PA · PB
- Diagonais do hexágono? → 9

**Exercícios:** (1) Área do setor de raio 6 e ângulo de 60°. [6π]

#### 6.3 Geometria espacial
▶ _sKcgx590J4 · P8Cw3tafL3s · U2Ip283DZiM · rpbFsCa7D4E · RJSBvqVWHJo · 4mEqtfBXrl8
➕ v_PQnBk-8Mc · UUyX2FlenuI · QD3I7FbFCPo · lnQnoZ5-_24

**Anotação completa**

**Em uma frase:** volume é "área da base vezes altura", e quando a figura termina em ponta, divide por 3.

**Fórmulas**

| Sólido | Volume | Área |
| --- | --- | --- |
| Prisma | B · h | laterais + 2B |
| Cubo de aresta a | a³ | 6a² |
| Paralelepípedo | abc | 2(ab + ac + bc) |
| Pirâmide | B · h/3 | laterais + B |
| Cilindro | πr²h | 2πrh + 2πr² |
| Cone | πr²h/3 | πrg + πr² |
| Esfera | 4πr³/3 | 4πr² |

**Diagonais.** Paralelepípedo: √(a² + b² + c²). Cubo: a√3.

**Triângulos escondidos.** Cone: g² = h² + r². Pirâmide regular: apótema da pirâmide² = altura² + apótema da base². Sempre desenhe o corte que passa pelo eixo: o problema vira plano.

**Tetraedro regular de aresta a:** altura a√6/3 e volume a³√2/12.

**Poliedros convexos.** Euler: V − A + F = 2. As arestas se contam pelas faces: 2A = soma dos lados de todas as faces. Bola de futebol: 12 pentágonos e 20 hexágonos dão 2A = 60 + 120, A = 90; F = 32; V = 60.

**Troncos.** Corte paralelo à base gera um sólido semelhante. Se o corte passa no meio da altura, k = 1/2 e a ponta tem 1/8 do volume; o tronco fica com 7/8.

**Exemplo 1.** Cone com r = 3 e g = 5: h = 4, V = π · 9 · 4/3 = 12π.

**Exemplo 2.** Esfera inscrita em cubo de aresta 6: r = 3, V = 36π. Esfera circunscrita: o diâmetro é a diagonal, 6√3, então r = 3√3.

**Cavalieri:** se dois sólidos têm seções de mesma área em toda altura, têm o mesmo volume. Empurrar uma pilha de moedas não muda o volume.

**Erros comuns:** usar a geratriz como altura; esquecer o 1/3; errar se a esfera toca as faces, as arestas ou os vértices.

**Cartões**
- Diagonal do cubo? → a√3
- Euler? → V − A + F = 2
- Pirâmide cortada na metade da altura: fração do volume na ponta? → 1/8

**Exercícios:** (1) Volume do cone com r = 3 e geratriz 5. [12π] (2) Volume da esfera inscrita num cubo de aresta 6. [36π]

### Módulo 7. Geometria analítica (22/02)

#### 7.1 Pontos e retas
▶ ZJ5Aqwcx9f4 · gHSkOeW1sRc · vMK8ehuAZk8 · N4QfzVvgH4Y · toO6S_gbKC4 · FSfwY1fM4EI
➕ pRNnguDcR6Y · P5Fkmldajg4 · UaPAWHTkCBE

**Anotação completa**

**Em uma frase:** a geometria analítica troca desenho por conta: ponto vira par, reta vira equação.

**Pontos.** A = (x₁, y₁) e B = (x₂, y₂)
- Distância: √[(x₂ − x₁)² + (y₂ − y₁)²]
- Ponto médio: média das coordenadas
- Baricentro: média das coordenadas dos três vértices
- Área do triângulo: |D|/2, com D o determinante das coordenadas e uma coluna de 1. Se D = 0, os pontos estão alinhados.

**Reta**
- Coeficiente angular: m = (y₂ − y₁)/(x₂ − x₁) = tangente da inclinação
- Fundamental: y − y₀ = m(x − x₀)
- Reduzida: y = mx + n
- Geral: ax + by + c = 0, com m = −a/b
- Segmentária: x/p + y/q = 1, que corta os eixos em p e q
- Vertical: x = k. Não tem m.

**Posição relativa**
- Paralelas: m₁ = m₂
- Perpendiculares: m₁ · m₂ = −1
- Ângulo entre elas: tg θ = |(m₁ − m₂)/(1 + m₁m₂)|

**Distância de ponto a reta:** |ax₀ + by₀ + c|/√(a² + b²). Antes, passe a reta para a forma geral.

**Exemplo 1.** Distância de (1, 2) a 3x + 4y − 1 = 0: |3 + 8 − 1|/5 = 2.

**Exemplo 2.** Reta por (2, 3) perpendicular a y = 2x + 1: m = −1/2. y − 3 = −(1/2)(x − 2), isto é, y = −x/2 + 4.

**Exemplo 3, simétrico de P(4, 1) em relação a y = x.** O caminho geral: perpendicular por P, interseção com a reta, e essa interseção é o ponto médio. Aqui dá (1, 4). Em y = x, basta trocar as coordenadas.

**Mediatriz:** é o conjunto dos pontos à mesma distância de A e B. Passa no ponto médio e é perpendicular a AB.

**Erros comuns:** inverter x e y no m; esquecer a reta vertical, que não aparece quando se usa m; aplicar a distância com a reta na forma reduzida.

**Cartões**
- Perpendicular a m = 3 tem qual m? → −1/3
- Três pontos alinhados: determinante? → 0
- m de 2x − 5y + 1 = 0? → 2/5

**Exercícios:** (1) Distância de (1, 2) a 3x + 4y − 1 = 0. [2] (2) Reta por (2, 3) perpendicular a y = 2x + 1. [y = −x/2 + 4]

#### 7.2 Circunferência
▶ p93CirSoL8A · tu81HCPl4mU · 5GNJmo1bMlY · 9lK6KL9kQmk

**Anotação completa**

**Em uma frase:** circunferência é o conjunto dos pontos que estão à mesma distância do centro, e a equação é essa distância ao quadrado.

**Reduzida.** (x − a)² + (y − b)² = r², centro (a, b). Cuidado com o sinal: (x + 3)² significa a = −3.

**Geral para reduzida.** x² + y² − 4x + 6y − 3 = 0.
1. Agrupe: (x² − 4x) + (y² + 6y) = 3
2. Complete quadrados: (x² − 4x + 4) + (y² + 6y + 9) = 3 + 4 + 9
3. (x − 2)² + (y + 3)² = 16. Centro (2, −3), raio 4.

Só é circunferência se o lado direito for positivo. Zero dá um ponto; negativo dá vazio. Os coeficientes de x² e y² precisam ser iguais, e não pode haver termo xy.

**Ponto e circunferência.** Compare a distância até o centro com r.

**Reta e circunferência.** Compare d, a distância do centro à reta, com r.
- d < r: secante. d = r: tangente. d > r: externa.
- Tamanho da corda: 2√(r² − d²)

**Duas circunferências**, com d a distância entre os centros
- d > R + r: externas. d = R + r: tangentes por fora.
- entre R − r e R + r: secantes. d = R − r: tangentes por dentro.

**Tangentes por um ponto externo.** Escreva y − y₀ = m(x − x₀), imponha distância do centro igual a r e ache m. Devem sair duas retas. Se sair só um m, a outra é vertical.

**Exemplo.** Tangentes a x² + y² = 1 passando por (0, 2): reta mx − y + 2 = 0, 2/√(m² + 1) = 1, m² = 3, m = ±√3.

**Cônicas, o essencial**
- Elipse: x²/a² + y²/b² = 1, a soma das distâncias aos focos é 2a, a² = b² + c²
- Hipérbole: x²/a² − y²/b² = 1, a diferença é 2a, c² = a² + b²
- Parábola: x² = 4py, com foco (0, p)

**Erros comuns:** trocar o sinal do centro; dizer que r é 16 em vez de 4; esquecer de somar nos dois lados.

**Cartões**
- Centro de (x + 1)² + (y − 5)² = 9? → (−1, 5)
- Condição de tangência? → distância do centro à reta = raio
- Corda com r = 5 e d = 3? → 8

**Exercícios:** (1) Centro e raio de x² + y² − 4x + 6y − 3 = 0. [(2, −3) e 4]

- [ ] Começar a proposta de pesquisa com o orientador (fevereiro)

### Módulo 8. Sequências e séries (01/03)

#### 8.1 Progressão aritmética
▶ ctAHOeO4CRs · 23vCWaOEGoM · IB96R1ubXI4 · vyJGTm6WvdU

**Anotação completa**

**Em uma frase:** PA é subir uma escada de degraus iguais: sempre soma o mesmo número.

**Sequência em geral.** Pode ser dada por fórmula, aₙ = 2n + 1, ou por recorrência, a₁ = 1 e aₙ₊₁ = 2aₙ + 1.

**PA.** Razão r = aₙ₊₁ − aₙ.
- Termo geral: aₙ = a₁ + (n − 1)r. Mais útil ainda: aₙ = aₖ + (n − k)r.
- Cada termo é a média dos vizinhos: 2b = a + c.
- Termos equidistantes dos extremos têm a mesma soma.
- Soma: Sₙ = n(a₁ + aₙ)/2

**De onde vem a soma.** Conta a história que Gauss, criança, somou 1 + 2 + … + 100 juntando pontas: 1 + 100, 2 + 99… São 50 pares de 101: 5050.

**Exemplo.** a₃ = 7 e a₇ = 19. Do 3º ao 7º são 4 passos: 4r = 12, r = 3. a₁ = 7 − 6 = 1. a₁₀ = 1 + 27 = 28. S₁₀ = 10 · 29/2 = 145.

**Três termos em PA:** chame de x − r, x, x + r. A soma dá 3x e uma incógnita some na hora.

**Achar aₙ a partir de Sₙ.** aₙ = Sₙ − Sₙ₋₁. Se Sₙ = 3n² + 2n: aₙ = 3n² + 2n − 3(n − 1)² − 2(n − 1) = 6n − 1. Soma de PA é sempre um polinômio de grau até 2 em n, sem termo independente.

**Contar múltiplos.** Múltiplos de 7 entre 100 e 500: primeiro 105, último 497. (497 − 105)/7 + 1 = 57. O +1 é o que todo mundo esquece.

**Somas úteis**
- 1 + 2 + … + n = n(n + 1)/2
- 1² + 2² + … + n² = n(n + 1)(2n + 1)/6
- 1³ + … + n³ = [n(n + 1)/2]²
- soma dos n primeiros ímpares = n²

**Telescópica.** 1/(1·2) + 1/(2·3) + … + 1/(n(n+1)): cada parcela é 1/k − 1/(k+1), o meio se cancela e sobra 1 − 1/(n + 1).

**Erros comuns:** usar n em vez de n − 1; esquecer o +1 na contagem; tratar como PA uma sequência cuja diferença muda.

**Cartões**
- aₙ a partir de aₖ? → aₖ + (n − k)r
- Soma dos 20 primeiros ímpares? → 400
- aₙ em função de Sₙ? → Sₙ − Sₙ₋₁

**Exercícios:** (1) a₃ = 7 e a₇ = 19. Calcule S₁₀. [145]

#### 8.2 Progressão geométrica e série infinita
▶ 7hs4yEJNL1A · aGrPjsHstHA · N_EatIhGANo · iFv5ZmLemkM

**Anotação completa**

**Em uma frase:** PG multiplica sempre pelo mesmo número, e se ele for pequeno, até uma soma infinita dá um valor certo.

**PG.** Razão q = aₙ₊₁/aₙ.
- Termo geral: aₙ = a₁ · qⁿ⁻¹, ou aₖ · qⁿ⁻ᵏ
- O do meio ao quadrado é o produto dos vizinhos: b² = a · c
- Soma: Sₙ = a₁(qⁿ − 1)/(q − 1), se q ≠ 1. Se q = 1, Sₙ = n · a₁.

**De onde vem.** Escreva S e qS e subtraia: quase tudo se cancela.
S = a₁ + a₁q + … + a₁qⁿ⁻¹
qS = a₁q + … + a₁qⁿ
qS − S = a₁qⁿ − a₁

**Comportamento.** q > 1 cresce, se a₁ > 0; 0 < q < 1 diminui; q < 0 alterna os sinais.

**Soma infinita.** Se |q| < 1, qⁿ vai para 0 e S = a₁/(1 − q). Se |q| ≥ 1 e a₁ ≠ 0, a soma não existe. 1/2 + 1/4 + 1/8 + … = 1: ande metade do que falta, sempre, e você tende à parede.

**Dízima.** 0,777… = 7/10 + 7/100 + … = (7/10)/(1 − 1/10) = 7/9.

**Exemplo 1.** a₁ = 3, q = 2: S₆ = 3(64 − 1) = 189.

**Exemplo 2.** A bola cai de 10 m e sobe sempre 60% da queda. Distância total: 10 + 2 · (6 + 3,6 + …) = 10 + 2 · 6/(0,4) = 40 m. O 2 aparece porque ela sobe e desce.

**Três termos em PG:** x/q, x, xq. O produto dá x³.

**PA e PG juntas.** Se (a, b, c) é PA e (2ᵃ, 2ᵇ, 2ᶜ) é PG: soma no expoente vira multiplicação. Log faz o caminho contrário: se os termos positivos estão em PG, seus logs estão em PA.

**Séries, o que cai**
- Se o termo geral não vai para 0, a série diverge.
- Ir para 0 não basta: 1 + 1/2 + 1/3 + … (harmônica) diverge.
- 1/1ᵖ + 1/2ᵖ + … converge só se p > 1.

**Erros comuns:** usar a soma infinita com |q| ≥ 1; errar qⁿ por qⁿ⁻¹; esquecer que q pode ser negativo quando se tira raiz par.

**Cartões**
- Condição da soma infinita? → |q| < 1
- 0,454545… em fração? → 5/11
- Termo do meio ao quadrado? → produto dos vizinhos

**Exercícios:** (1) 1/2 + 1/4 + 1/8 + … [1] (2) a₁ = 3 e q = 2. Calcule S₆. [189]

### Módulo 9. Combinatória e probabilidade (08/03)

#### 9.1 Contagem
▶ rlEahuPqd3I · Drj2Y5_ix1Y · PRQpUleWr-4 · -TQ-WhFVxoM · lqpLVhakThg · oSn4fNdOTgE
➕ wdRAOQRWOZU · HmYJyBcJdnM · POQUHo0kZgA · tN3RN5IthCQ (ITA)

**Anotação completa**

**Em uma frase:** antes de qualquer fórmula, pergunte: a ordem importa? pode repetir?

**Princípio multiplicativo.** Etapas em sequência ("e") multiplicam. Casos separados ("ou") somam. Com 3 blusas e 4 calças há 12 looks. Comece pela etapa com mais restrição.

**Mapa**

| Pergunta | Ferramenta | Fórmula |
| --- | --- | --- |
| Ordenar todos | permutação | n! |
| Ordenar com repetidos | permutação com repetição | n!/(a! b! …) |
| Em roda | circular | (n − 1)! |
| Escolher p e ordenar | arranjo | n!/(n − p)! |
| Escolher p sem ordem | combinação | n!/(p!(n − p)!) |
| Distribuir k iguais em n caixas | combinação com repetição | C(n + k − 1, k) |

**Por que a combinação divide por p!?** Porque o arranjo conta o mesmo grupo p! vezes, uma por ordem.

**Exemplo 1.** BANANA: 6 letras, 3 A e 2 N. 6!/(3! 2!) = 60.

**Exemplo 2, "pelo menos".** Comissão de 3 entre 5 mulheres e 4 homens, com ao menos 1 mulher: total C(9,3) = 84, menos só homens C(4,3) = 4, dá 80.

**Exemplo 3, juntos.** 5 pessoas em fila com A e B juntos: cole os dois. 4! · 2! = 48. Separados: 120 − 48 = 72.

**Exemplo 4, ninguém vizinho.** Coloque primeiro os livres e use os espaços entre eles. 4 homens e 3 mulheres sem duas mulheres juntas: 4! · C(5,3) · 3! = 24 · 10 · 6 = 1440.

**Exemplo 5, x + y + z = 10 com naturais.** 10 bolinhas e 2 barrinhas: C(12, 2) = 66.

**Inclusão e exclusão.** De 1 a 100, múltiplos de 2 ou 3: 50 + 33 − 16 = 67.

**Permutação caótica** (ninguém no próprio lugar, como amigo oculto): D₁ = 0, D₂ = 1, D₃ = 2, D₄ = 9, D₅ = 44.

**Erros comuns**
- Para "pelo menos 1", escolher 1 mulher e depois 2 quaisquer. Conta o mesmo grupo várias vezes.
- Usar arranjo em comissão sem cargos. Com presidente e vice, aí sim a ordem importa.
- Somar etapas que deviam multiplicar.

**Truque:** teste com números pequenos, listando tudo. Se a fórmula falha com 3, falha com 30.

**Cartões**
- Comissão sem cargos: arranjo ou combinação? → combinação
- 6 pessoas em roda? → 120
- C(n, p) = C(n, ?) → n − p

**Exercícios:** (1) Anagramas de BANANA. [60] (2) Comissões de 3, entre 5 mulheres e 4 homens, com ao menos 1 mulher. [80]

#### 9.2 Binômio de Newton
▶ x5eNVNxSU2k · 62Uh0OqR2Z0 · BwwnYPa9YwI
➕ MQzPdau-3K8 (ITA) · Wy3kmMcv15E (ITA)

**Anotação completa**

**Em uma frase:** o binômio de Newton abre (a + b)ⁿ sem multiplicar n vezes, usando combinações.

**Fórmula.** (a + b)ⁿ = Σ C(n, k) · aⁿ⁻ᵏ · bᵏ, com k de 0 a n. São n + 1 termos, e em cada um os expoentes somam n.

**Por que aparecem combinações?** Em (a + b)(a + b)(a + b), para formar a²b escolhemos de qual dos 3 parênteses vem o b: C(3, 1) = 3 jeitos.

**Termo geral.** T(k+1) = C(n, k) · aⁿ⁻ᵏ · bᵏ. É ele que resolve quase tudo.

**Exemplo 1.** Coeficiente de x³ em (x + 2)⁵: precisa de x³, então k = 2. C(5, 2) · 2² = 10 · 4 = 40.

**Exemplo 2, termo independente** de (x + 1/x)⁶: C(6, k) · x⁶⁻ᵏ · x⁻ᵏ = C(6, k) · x⁶⁻²ᵏ. Expoente zero: k = 3. Vale 20.

**Soma dos coeficientes.** Troque as letras por 1. Em (3x − 2)⁷: 1⁷ = 1. Soma dos de expoente par de x: [P(1) + P(−1)]/2.

**Triângulo de Pascal**
```
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
1 5 10 10 5 1
```
- Bordas valem 1 e cada linha é simétrica: C(n, k) = C(n, n − k).
- Stifel: C(n, k) + C(n, k + 1) = C(n + 1, k + 1).
- Soma da linha n: 2ⁿ. É o número de subconjuntos.
- Soma alternada da linha: 0, para n ≥ 1.
- Soma na coluna: C(p, p) + C(p + 1, p) + … + C(n, p) = C(n + 1, p + 1).

**Aproximação.** (1 + x)ⁿ ≈ 1 + nx para x pequeno. 1,01⁵ ≈ 1,05.

**Erros comuns**
- O termo T₃ corresponde a k = 2, não 3.
- Esquecer de elevar o coeficiente: em (2x)³ é 8x³.
- Perder o sinal em (a − b)ⁿ: os termos de k ímpar são negativos.

**Cartões**
- Quantos termos tem (a + b)⁹? → 10
- Soma dos coeficientes de (2x + 1)⁴? → 81
- C(7, 2) + C(7, 3)? → C(8, 3) = 56

**Exercícios:** (1) Coeficiente de x³ em (x+2)⁵. [40]

#### 9.3 Probabilidade
▶ fvS5Je30_bg · X6Q1SgEWdgI · z9yz7ZABoKE · YKjlusDJRpE · 79V9Th14rgk
➕ uuzObwtdiNs · RN3RQauQkzg (ITA)

**Anotação completa**

**Em uma frase:** probabilidade é casos favoráveis sobre possíveis, desde que todos sejam igualmente prováveis.

**Base.** 0 ≤ P(A) ≤ 1 e P(não A) = 1 − P(A).
- União: P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
- Excludentes não acontecem juntos: P(A ∩ B) = 0.

**Condicional.** P(A | B) = P(A ∩ B)/P(B). Saber que B aconteceu encolhe o universo.

**Exemplo.** Dois dados, soma 7 sabendo que o primeiro é par: o universo cai para 18 pares. Servem (2,5), (4,3) e (6,1). P = 3/18 = 1/6.

**Produto.** P(A ∩ B) = P(A) · P(B | A). Sem reposição, a segunda retirada depende da primeira. Urna com 3 vermelhas e 2 azuis, duas vermelhas seguidas: 3/5 · 2/4 = 3/10.

**Independentes.** P(A ∩ B) = P(A) · P(B). Independente é diferente de excludente: se A e B têm chance positiva e são excludentes, saber que A ocorreu garante que B não ocorreu. São totalmente dependentes.

**Probabilidade total e Bayes.** Doença em 1% das pessoas; o teste acerta 99% dos doentes e dá falso positivo em 5% dos saudáveis. Pense em 10.000 pessoas: 100 doentes, 99 positivos; 9.900 saudáveis, 495 positivos. Dos 594 positivos, 99 têm a doença: cerca de 17%.

**Binomial.** n tentativas independentes, chance p: P(k sucessos) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ. Três moedas, 2 caras: 3 · (1/2)³ = 3/8.

**"Pelo menos um":** 1 − P(nenhum). Pelo menos um 6 em 4 dados: 1 − (5/6)⁴ ≈ 0,52.

**Geométrica.** Ponto ao acaso num alvo: área favorável sobre área total.

**Valor esperado.** Soma de cada valor vezes sua chance. Dado comum: 3,5.

**Erros comuns**
- Achar que (1, 2) e (2, 1) são o mesmo caso em dois dados. São dois.
- Falácia do apostador: a moeda não lembra que deu cara 5 vezes.
- Trocar P(A | B) por P(B | A). É o erro do teste acima.

**Cartões**
- P(A | B)? → P(A ∩ B)/P(B)
- Pelo menos um? → 1 menos nenhum
- Excludentes com chance positiva podem ser independentes? → não

**Exercícios:** (1) Dois dados: soma 7, sabendo que o primeiro é par. [1/6] (2) Três moedas: exatamente 2 caras. [3/8]

### Módulo 10. Matrizes, determinantes e sistemas (15/03)

#### 10.1 Matrizes
▶ sVeUQ9GgwqE · LpAKoZqVlGY · idLc9TvvJ4o · mZi_4VMLZTU
➕ FnYXMRC1R5I · 60FiVE6MELg

**Anotação completa**

**Em uma frase:** matriz é uma tabela que age como função: transforma um vetor em outro.

**Linguagem.** A de ordem m × n tem m linhas e n colunas. aᵢⱼ está na linha i e coluna j. Identidade I: 1 na diagonal e 0 no resto.

**Multiplicação.** (m × n) · (n × p) = (m × p). Os números de dentro precisam ser iguais. Cada entrada é linha da primeira vezes coluna da segunda.

[1 2; 3 4] · [5 6; 7 8] = [1·5+2·7, 1·6+2·8; 3·5+4·7, 3·6+4·8] = [19 22; 43 50]

**O que muda em relação aos números**
- Em geral, AB ≠ BA.
- AB = 0 não obriga A = 0 ou B = 0.
- AB = AC não obriga B = C, a não ser que A tenha inversa.
- (A + B)² = A² + AB + BA + B². Não vira 2AB.

**Transposta.** Troca linhas por colunas. (AB)ᵗ = BᵗAᵗ. Simétrica: Aᵗ = A. Antissimétrica: Aᵗ = −A, com zeros na diagonal. Toda matriz quadrada é soma de uma simétrica, (A + Aᵗ)/2, com uma antissimétrica, (A − Aᵗ)/2.

**Inversa.** A · A⁻¹ = I. Só existe se det A ≠ 0.
- Ordem 2: para [a b; c d], A⁻¹ = (1/det) · [d −b; −c a]. Troca a diagonal e muda o sinal dos outros.
- (AB)⁻¹ = B⁻¹A⁻¹

**Exemplo.** A = [2 1; 5 3]: det = 1, A⁻¹ = [3 −1; −5 2].

**Potências.** Procure padrão. Se A = [1 1; 0 1], então Aⁿ = [1 n; 0 1].

**Equação matricial.** AX = B → X = A⁻¹B. A inversa entra do mesmo lado nos dois membros. XA = B → X = BA⁻¹.

**Rotação de ângulo θ:** [cos θ −sen θ; sen θ cos θ]. É assim que jogos giram objetos.

**Erros comuns:** multiplicar entrada por entrada; colocar a inversa do lado errado; esquecer de inverter a ordem na transposta e na inversa do produto.

**Cartões**
- (AB)⁻¹? → B⁻¹A⁻¹
- Diagonal da antissimétrica? → zeros
- 3×2 por 2×5 dá? → 3×5

**Exercícios:** (1) A é 2×3 e B é 3×4. Ordem de AB? [2×4]

#### 10.2 Determinantes
▶ yv7Is43uc_w · JExNRplPLe0 · ICo-mmha-hc

**Anotação completa**

**Em uma frase:** o determinante diz quanto a matriz estica a área ou o volume, e zero significa que ela achatou tudo.

**Contas**
- Ordem 2: ad − bc
- Ordem 3, Sarrus: repita as duas primeiras colunas; some as diagonais que descem e subtraia as que sobem.
- Ordem maior, Laplace: escolha a linha ou coluna com mais zeros. Cada termo é aᵢⱼ · (−1)^(i+j) · determinante do que sobra.
- Triangular: produto da diagonal. [1 2 3; 0 4 5; 0 0 6] tem det 24.

**Propriedades que economizam conta**
- Linha de zeros, duas linhas iguais ou proporcionais: det = 0
- Trocar duas linhas: muda o sinal
- Multiplicar **uma** linha por k: det fica k vezes maior
- Multiplicar a matriz **toda** por k: det(kA) = kⁿ · det A
- Somar a uma linha um múltiplo de outra: não muda (Jacobi)
- det(AB) = det A · det B; det(Aᵗ) = det A; det(A⁻¹) = 1/det A
- **Não existe** regra para det(A + B)

**Exemplo 1.** Ordem 3, det A = 2: det(2A) = 2³ · 2 = 16.

**Exemplo 2.** det A = 3, ordem 2. det(5 · A⁻¹ · Aᵗ) = 25 · (1/3) · 3 = 25.

**Exemplo 3, com Jacobi.** [1 2 3; 2 5 7; 3 7 12]: L2 − 2L1 = [0 1 1]; L3 − 3L1 = [0 1 3]. Sobra 1 · (3 − 1) = 2.

**Vandermonde.** Com linhas (1 1 1), (a b c), (a² b² c²): det = (b − a)(c − a)(c − b).

**Significado.** Em ordem 2, |det| é a área do paralelogramo formado pelos vetores das linhas. Em ordem 3, o volume do paralelepípedo.

**Autovalores, uma palavra.** λ é autovalor se det(A − λI) = 0. Aparece em estatística, em aprendizado de máquina e na nota de páginas da web.

**Erros comuns:** det(2A) = 2 det A; aplicar Sarrus em ordem 4, que não funciona; errar o sinal do cofator.

**Cartões**
- det(kA), ordem n? → kⁿ det A
- det(A⁻¹)? → 1/det A
- Duas linhas proporcionais? → 0

**Exercícios:** (1) A de ordem 3 com det A = 2. Quanto é det(2A)? [16]

#### 10.3 Sistemas lineares
▶ Lh9ANVA4RcU · RBzv-CXog2A · ZjXsmhr6mX8 · FQDV6GU5juA

**Anotação completa**

**Em uma frase:** resolver um sistema é achar onde retas ou planos se encontram: em um ponto, em infinitos ou em nenhum.

**Classificação**
- Possível e determinado (SPD): uma solução
- Possível e indeterminado (SPI): infinitas
- Impossível (SI): nenhuma

**Escalonamento, o método que sempre funciona.** Pode trocar linhas, multiplicar linha por número diferente de zero e somar múltiplo de outra linha.

x + y + z = 6
2x − y + z = 3
x + 2y − z = 2

L2 − 2L1: −3y − z = −9. L3 − L1: y − 2z = −4. Da última, y = 2z − 4. Substituindo: −6z + 12 − z = −9, z = 3. Então y = 2 e x = 1.

**Lendo o final do escalonamento**
- 0 = 5: impossível
- 0 = 0 e menos equações úteis que incógnitas: infinitas
- uma equação útil por incógnita: única

**Cramer.** x = Dx/D, trocando a coluna de x pelos termos independentes. Só vale com D ≠ 0. **Se D = 0, Cramer não decide:** escalone.

**Homogêneo** (tudo igual a 0). Sempre tem a solução nula. D ≠ 0: só ela. D = 0: infinitas.

**Discussão com parâmetro.** x + y = 2 e 2x + ky = 4. D = k − 2.
- k ≠ 2: única. L2 − 2L1: (k − 2)y = 0, y = 0, x = 2.
- k = 2: a segunda é o dobro da primeira. Infinitas: (2 − t, t).
- Se o 4 fosse 5, com k = 2 teríamos 0 = 1: impossível.

**Rouché-Capelli.** Compare o posto (linhas úteis) de A com o da matriz ampliada. Diferentes: impossível. Iguais ao número de incógnitas: única. Iguais e menores: infinitas.

**Erros comuns:** concluir "impossível" só porque D = 0; multiplicar linha por expressão com k que pode ser zero; esquecer de analisar o valor especial de k.

**Truque:** no fim, troque a solução nas equações originais. Leva 10 segundos e pega quase todo erro.

**Cartões**
- D = 0 garante impossível? → não
- Homogêneo com D ≠ 0? → só a solução nula
- 0 = 7 no fim? → impossível

**Exercícios:** (1) x + y = 2 e 2x + ky = 4. Discuta em k. [k ≠ 2: única, (2, 0); k = 2: infinitas]

### Módulo 11. Polinômios e números complexos (22/03)

#### 11.1 Polinômios
▶ RevbMgyMQmg · 727OCYIFbNw · WjmENMLiKbc · yPWtUElC_YA · wd8i0cxmS2c

**Anotação completa**

**Em uma frase:** polinômios se dividem como números, e o resto por (x − a) sai de graça: é P(a).

**Base.** P(x) = aₙxⁿ + … + a₀. O grau é o maior expoente com coeficiente não nulo. P(1) é a soma dos coeficientes e P(0) é o termo independente. Dois polinômios são idênticos quando todos os coeficientes são iguais.

**Graus.** Produto: soma dos graus. Soma: no máximo o maior dos graus.

**Divisão.** P = D · Q + R, com grau de R menor que o de D.

**Teorema do resto.** O resto por (x − a) é P(a). Motivo: em P(x) = (x − a)Q(x) + r, coloque x = a. Por (bx + c), use x = −c/b.

**D'Alembert.** (x − a) divide P exatamente quando P(a) = 0.

**Briot-Ruffini.** x³ − 2x + 5 por (x − 2). Coeficientes: 1, **0**, −2, 5.
```
2 | 1  0  -2  5
  |    2   4  4
  | 1  2   2  9
```
Quociente x² + 2x + 2, resto 9. Confere: P(2) = 8 − 4 + 5 = 9.

**Resto por grau 2.** P dividido por (x − 1)(x − 2), com P(1) = 3 e P(2) = 5. O resto é ax + b: a + b = 3 e 2a + b = 5, então a = 2, b = 1. Resto 2x + 1.

**Frações parciais.** 1/[(x − 1)(x + 1)] = A/(x − 1) + B/(x + 1). Com x = 1: A = 1/2. Com x = −1: B = −1/2. Vai ajudar em integrais.

**Erros comuns**
- Esquecer o zero do termo que falta em Briot-Ruffini.
- Usar 2 quando o divisor é (x + 2). O certo é −2.
- Achar que o resto por grau 2 é um número. É até grau 1.

**Cartões**
- Resto por (x + 1)? → P(−1)
- Soma dos coeficientes? → P(1)
- Grau máximo do resto na divisão por grau 3? → 2

**Exercícios:** (1) Resto de x³ − 2x + 5 por x − 2. [9]

#### 11.2 Raízes e relações de Girard
▶ 4x44C0qbz0g · M0Qmvl6xcyY · pvEXTNnfDKo · m2MSn45YCxY · cf478CkcvqY

**Anotação completa**

**Em uma frase:** um polinômio de grau n tem n raízes complexas, e os coeficientes contam a história delas.

**Teorema fundamental.** Grau n ≥ 1: exatamente n raízes complexas, contando repetição. P(x) = a(x − r₁)(x − r₂)…(x − rₙ).

**Girard, grau 3:** ax³ + bx² + cx + d
- r₁ + r₂ + r₃ = −b/a
- r₁r₂ + r₁r₃ + r₂r₃ = c/a
- r₁r₂r₃ = −d/a

Os sinais alternam, começando por menos. Em grau 4: −b/a, c/a, −d/a, e/a.

**Raízes racionais.** Com coeficientes inteiros, se p/q é raiz irredutível, p divide o termo independente e q divide o coeficiente líder. Em x³ − 6x² + 11x − 6, teste ±1, ±2, ±3 e ±6. P(1) = 0. Briot-Ruffini deixa x² − 5x + 6: raízes 2 e 3.

**Complexas.** Com coeficientes **reais**, a + bi raiz obriga a − bi. Por isso grau ímpar com coeficientes reais tem ao menos uma raiz real. Exemplo: x³ − x² + x − 1 com raiz i. Então −i também, e como a soma é 1, a terceira é 1.

**Multiplicidade.** (x − 2)³(x + 1): 2 é raiz tripla. Raiz múltipla de P também é raiz da derivada de P. No gráfico, multiplicidade par encosta no eixo; ímpar atravessa.

**Exemplo com Girard.** Raízes r, s, t de x³ − 4x² + x + 3 = 0. r² + s² + t² = (soma)² − 2 · (produtos dois a dois) = 16 − 2 = 14.

**Bolzano.** Se P(a) e P(b) têm sinais opostos, há raiz real entre a e b.

**Recíprocas.** Coeficientes simétricos, como 2x⁴ − 5x³ + 4x² − 5x + 2 = 0: divida por x² e troque y = x + 1/x.

**Erros comuns:** errar os sinais de Girard; usar o par conjugado quando os coeficientes não são todos reais; esquecer de dividir por a.

**Cartões**
- Produto das raízes em grau 3? → −d/a
- Grau 5 com coeficientes reais: no mínimo quantas raízes reais? → 1
- Candidatas a raiz racional? → divisores de a₀ sobre divisores de aₙ

**Exercícios:** (1) Raízes de x³ − 6x² + 11x − 6. [1, 2 e 3] (2) i é raiz de x³ − x² + x − 1. Quais as outras? [−i e 1]

#### 11.3 Números complexos
▶ 2vkJGCUh8Rw · 8a1vMFqKg0U
➕ a6VLKfhq4fg (ITA 2015) · JppyWMPfy4U (ITA 2014) · lbvu6d5H2EY (ITA 2013)

**Anotação completa**

**Em uma frase:** número complexo é um ponto do plano, e multiplicar é girar e esticar.

**Forma algébrica.** z = a + bi, com i² = −1. Potências de i se repetem de 4 em 4: i, −1, −i, 1. Para i²⁰²⁷, o resto de 2027 por 4 é 3: −i.

**Contas**
- Conjugado: a − bi. z · z̄ = a² + b² = |z|².
- Divisão: multiplique em cima e embaixo pelo conjugado do denominador. (1 + i)/(1 − i) = (1 + i)²/2 = i.
- |zw| = |z||w| e |z/w| = |z|/|w|.

**Forma trigonométrica.** z = r(cos θ + i sen θ), com r = |z| e θ o ângulo com o eixo real. Para 1 + i: r = √2, θ = 45°.
- Produto: multiplica os módulos e **soma** os ângulos.
- Potência (De Moivre): zⁿ = rⁿ(cos nθ + i sen nθ).

(1 + i)⁸ = (√2)⁸ · (cos 360° + i sen 360°) = 16.

**Raízes n-ésimas.** São n, com módulo ⁿ√r e ângulos (θ + 360°k)/n. Formam um polígono regular. Cúbicas de 1: 1 e −1/2 ± (√3/2)i.

**Raízes da unidade.** Se ωⁿ = 1 e ω ≠ 1, então 1 + ω + … + ωⁿ⁻¹ = 0. Para cúbicas: 1 + ω + ω² = 0 e ω³ = 1. Assim, (1 + ω)³ = (−ω²)³ = −1.

**Lugares geométricos**
- |z − z₀| = r: circunferência de centro z₀
- |z − a| = |z − b|: mediatriz
- |z − a| + |z − b| = k, com k maior que a distância entre a e b: elipse

**Exemplo.** Maior |z| com |z − 3 − 4i| = 2: o centro está a 5 da origem, então o máximo é 5 + 2 = 7 e o mínimo é 3.

**Euler:** e^(iθ) = cos θ + i sen θ. Com θ = π: e^(iπ) + 1 = 0.

**Erros comuns:** calcular θ sem olhar o quadrante; dar só uma raiz n-ésima; √(−4) · √(−9) = √36. O certo é 2i · 3i = −6.

**Cartões**
- i¹⁰⁰? → 1
- z · z̄? → |z|²
- Multiplicar por i faz o quê? → gira 90° no sentido anti-horário

**Exercícios:** (1) (1 + i)⁸. [16] (2) Módulo de 3 − 4i. [5]

### Módulo 12. Simulado 2025-2 (29/03)
- [ ] Fazer com tempo marcado
- [ ] Corrigir e atualizar o caderno de erros

### Módulo 13. Limites (05/04)

#### 13.1 Ideia, propriedades e indeterminação
▶ QdPTWhACIwY · 2wolMQImLpY · HwHO_w6V_No · ChB77_9RJOM
➕ s3j69Fd3GWM

**Anotação completa**

**Em uma frase:** limite é o valor de que a função se aproxima, mesmo que ela não exista no ponto.

**Ideia.** Em f(x) = (x² − 9)/(x − 3), não dá para usar x = 3. Mas com x = 2,99 dá 5,99, e com 3,01 dá 6,01. O limite é 6. O limite olha a vizinhança, não o endereço.

**Existe quando** os limites laterais existem e são iguais. |x|/x perto de 0: pela direita, 1; pela esquerda, −1. Não existe.

**Definição formal.** lim f(x) = L em x → a: para todo ε > 0 existe δ > 0 tal que 0 < |x − a| < δ implica |f(x) − L| < ε. Tradução: você diz o quanto quer de precisão, e eu acho o quanto precisa chegar perto.

**Propriedades.** Limite da soma, do produto e do quociente seguem as contas normais, desde que cada um exista e o denominador não vá a 0.

**Roteiro**
1. Substitua. Deu número? Acabou.
2. Deu número ≠ 0 sobre 0? Veja o sinal pelos lados: ±∞.
3. Deu 0/0? Transforme:
   - fatore: (x² − 9)/(x − 3) = x + 3 → 6
   - racionalize: (√(x+4) − 2)/x = 1/(√(x+4) + 2) → 1/4
   - use limite fundamental ou L'Hôpital

**Exemplo com cubo.** (x³ − 8)/(x − 2): fatore como (x − 2)(x² + 2x + 4)/(x − 2) → 12.

**Confronto.** Se g ≤ f ≤ h e as de fora vão para L, f também vai. x² · sen(1/x) está entre −x² e x², então vai a 0.

**Indeterminações:** 0/0, ∞/∞, 0·∞, ∞ − ∞, 1^∞, 0⁰ e ∞⁰. Não são respostas; são pedido de mais trabalho.

**Erros comuns**
- Escrever 0/0 = 0 ou 1.
- Parar de escrever "lim" antes de substituir.
- Concluir que o limite não existe só porque f(a) não existe.

**Cartões**
- Limite existe quando? → laterais iguais e finitas
- 0/0 é? → indeterminação
- Limitada vezes algo que vai a 0? → 0

**Exercícios:** (1) (x² − 9)/(x − 3), x → 3. [6] (2) (√(x+4) − 2)/x, x → 0. [1/4]

#### 13.2 Infinito, limites fundamentais e continuidade
▶ 8uWVkjgzB7A · nxpW6EqN2Jc · PW_Y2pvJg4s

**Anotação completa**

**Em uma frase:** no infinito, só o termo mais forte importa.

**Racional no infinito.** Compare os graus.
- Grau de cima menor: 0
- Iguais: razão dos líderes. (2x² + 1)/(x² − 5) → 2
- De cima maior: ±∞

**Quem cresce mais?** ln x < potências de x < exponencial com base maior que 1. Por isso x¹⁰⁰/eˣ → 0. É a mesma escala usada para comparar algoritmos.

**Raiz com x → −∞.** √(x²) = |x| = −x. Em √(4x² + 1)/x: vai a 2 em +∞ e a −2 em −∞. Pegadinha clássica.

**∞ − ∞.** √(x² + x) − x: multiplique pelo conjugado. Dá x/(√(x² + x) + x) → 1/2.

**Fundamentais**
- sen x/x → 1, com x → 0 em radianos
- (1 − cos x)/x² → 1/2, com x → 0
- (1 + 1/x)ˣ → e, com x → ∞; (1 + x)^(1/x) → e, com x → 0
- (eˣ − 1)/x → 1 e ln(1 + x)/x → 1, com x → 0

**Ajuste o argumento.** sen 3x/x = 3 · sen 3x/(3x) → 3. sen 5x/sen 2x → 5/2. (1 + 3/x)ˣ → e³.

**Assíntotas**
- Vertical x = a: a função vai a ±∞ perto de a
- Horizontal y = L: limite no infinito vale L
- Oblíqua y = mx + n: m = lim f(x)/x e n = lim [f(x) − mx]

**Continuidade.** f é contínua em a se f(a) existe, o limite existe e os dois são iguais. Desenha sem tirar o lápis.

**Achar k.** f(x) = (x² − 4)/(x − 2) para x ≠ 2 e f(2) = k: o limite é 4, então k = 4.

**Valor intermediário.** Contínua em [a, b] passa por todos os valores entre f(a) e f(b). Se muda de sinal, tem raiz.

**Erros comuns:** esquecer o módulo em −∞; achar que 1^∞ é 1; usar sen x/x → 1 com x → ∞, em que o limite é 0.

**Cartões**
- (1 + 2/x)ˣ no infinito? → e²
- sen x/x com x → ∞? → 0
- Três condições da continuidade? → f(a) existe, limite existe, são iguais

**Exercícios:** (1) sen 3x / x, x → 0. [3] (2) (2x² + 1)/(x² − 5), x → ∞. [2]

### Módulo 14. Derivadas (12/04)

#### 14.1 Definição e regras
▶ cWBEMN75IMc · 2NBVVW3XvZc · b5m864fIKvA · 91UN2cbzBGY · OY4RHvyrRsI
➕ TIe5E_TqrvQ · Wmf_ST7sDqs (1h de exercícios)

**Anotação completa**

**Em uma frase:** derivada é a velocidade com que a função muda naquele instante, a inclinação da reta tangente.

**Definição.** f'(a) = lim, com h → 0, de [f(a + h) − f(a)]/h. É a taxa média com o intervalo encolhendo até quase nada. Para x²: (2xh + h²)/h = 2x + h → 2x.

**Tabela**

| f | f' |
| --- | --- |
| constante | 0 |
| xⁿ | n xⁿ⁻¹ |
| eˣ | eˣ |
| aˣ | aˣ ln a |
| ln x | 1/x |
| sen x | cos x |
| cos x | −sen x |
| tg x | sec²x |
| arcsen x | 1/√(1 − x²) |
| arctg x | 1/(1 + x²) |

Raiz e fração viram potência: √x = x^(1/2) → 1/(2√x); 1/x = x⁻¹ → −1/x².

**Regras**
- (u + v)' = u' + v'
- (uv)' = u'v + uv'
- (u/v)' = (u'v − uv')/v²
- Cadeia: [f(g(x))]' = f'(g(x)) · g'(x)

**Cadeia, como cebola.** Derive a casca de fora mantendo o miolo, e multiplique pela derivada do miolo. sen(3x²) → cos(3x²) · 6x. e^(5x) → 5e^(5x). (x² + 1)¹⁰ → 10(x² + 1)⁹ · 2x.

**Produto.** x²eˣ → 2xeˣ + x²eˣ = eˣ(x² + 2x).

**Reta tangente em a:** y − f(a) = f'(a)(x − a). Para x³ em 1: f(1) = 1 e f'(1) = 3, então y = 3x − 2.

**Implícita.** x² + y² = 25: 2x + 2yy' = 0, y' = −x/y. Em (3, 4): −3/4.

**Log antes de derivar.** y = xˣ: ln y = x ln x, y'/y = ln x + 1, y' = xˣ(ln x + 1).

**Derivável implica contínua.** O contrário não vale: |x| é contínua em 0, mas tem bico.

**Erros comuns**
- (uv)' = u'v'. Teste com x · x.
- Esquecer a derivada de dentro.
- Derivar eˣ como xeˣ⁻¹.
- Trocar a ordem no quociente: começa pela derivada de cima.

**Cartões**
- Derivada de ln(x² + 1)? → 2x/(x² + 1)
- Derivada de cos 2x? → −2 sen 2x
- |x| é derivável em 0? → não

**Exercícios:** (1) x²eˣ. [eˣ(x² + 2x)] (2) sen(3x²). [6x cos(3x²)] (3) Reta tangente a y = x³ em x = 1. [y = 3x − 2]

#### 14.2 Aplicações
▶ NviwT9nvJEc · dDwWaoJlSlA · PMOEMs00Jz4 · vrG-627wBMI
➕ X3_FkHr3loQ

**Anotação completa**

**Em uma frase:** onde a derivada zera, a função para para respirar: pode ser topo, vale ou só uma pausa.

**L'Hôpital.** Em 0/0 ou ∞/∞, lim f/g = lim f'/g', se o segundo existir. Derive em cima e embaixo **separados**, não é regra do quociente. (eˣ − 1 − x)/x² → (eˣ − 1)/2x → eˣ/2 → 1/2. Outras formas: transforme antes. x · ln x = ln x/(1/x) → 0 pela direita.

**O que f' e f'' contam**

| Sinal | Significa |
| --- | --- |
| f' > 0 | crescente |
| f' < 0 | decrescente |
| f'' > 0 | concavidade para cima, sorriso |
| f'' < 0 | para baixo, carinha triste |

**Máximos e mínimos locais**
1. Ache os pontos críticos: f' = 0 ou f' não existe.
2. Teste o sinal: + para − é máximo; − para + é mínimo; não mudou, nenhum.
3. Ou use f'': positiva é mínimo; negativa é máximo; zero não decide.

**Em intervalo fechado,** compare os críticos com as pontas. O maior valor pode estar na ponta.

**Exemplo.** f(x) = x³ − 3x em [0, 3]. f' = 3x² − 3 = 0 em x = 1. f(0) = 0, f(1) = −2, f(3) = 18. Mínimo −2, máximo 18, na ponta.

**Otimização, receita**
1. Desenhe e nomeie.
2. Escreva o que quer maximizar.
3. Use a condição para deixar uma variável só.
4. Derive, iguale a 0, confira e responda à pergunta.

Retângulo de perímetro 20: A = x(10 − x), A' = 10 − 2x = 0, x = 5, área 25. É o quadrado.

**Inflexão:** onde f'' troca de sinal. f'' = 0 não basta: x⁴ em 0 não tem inflexão.

**Taxas relacionadas.** Balão esférico: V = 4πr³/3 → dV/dt = 4πr² · dr/dt. Derive primeiro, coloque números depois.

**Teorema do valor médio.** Contínua em [a, b] e derivável dentro: em algum ponto, a velocidade instantânea é igual à média.

**Taylor perto de 0.** eˣ ≈ 1 + x + x²/2; sen x ≈ x − x³/6; cos x ≈ 1 − x²/2; ln(1 + x) ≈ x − x²/2.

**Erros comuns:** usar L'Hôpital sem indeterminação; achar que f' = 0 garante extremo (x³ em 0); esquecer as pontas.

**Cartões**
- f' = 0 e f'' > 0? → mínimo local
- Quando vale L'Hôpital? → 0/0 ou ∞/∞
- Onde testar máximo em [a, b]? → críticos e pontas

**Exercícios:** (1) Maior área de um retângulo de perímetro 20. [25]

### Módulo 15. Integrais (19/04)

#### 15.1 Primitivas e técnicas
▶ M_xCxHcBdBo · fHom2rFJGjg · E3ZILV7ER54
➕ jasn_jVXlZc

**Anotação completa**

**Em uma frase:** integrar é derivar ao contrário: "quem, derivado, dá isso?".

**Primitiva.** F' = f. Escreve-se ∫f(x) dx = F(x) + C. O C existe porque constantes somem na derivada: x² e x² + 7 têm a mesma derivada.

**Tabela**

| f | ∫f dx |
| --- | --- |
| xⁿ, n ≠ −1 | xⁿ⁺¹/(n + 1) + C |
| 1/x | ln\|x\| + C |
| eˣ | eˣ + C |
| sen x | −cos x + C |
| cos x | sen x + C |
| sec²x | tg x + C |
| 1/(1 + x²) | arctg x + C |
| 1/√(1 − x²) | arcsen x + C |

**Linearidade.** Pode separar somas e tirar constantes. Produto **não** separa.

**Substituição: a cadeia de trás para frente.** Procure uma função e a derivada dela do lado. ∫2x · e^(x²) dx: u = x², du = 2x dx, fica ∫eᵘ du = e^(x²) + C. Se faltar uma constante, ajuste: ∫x cos(x²) dx = (1/2) sen(x²) + C.

Atalho: ∫g'/g dx = ln|g| + C. ∫tg x dx = −ln|cos x| + C.

**Por partes: o produto de trás para frente.** ∫u dv = uv − ∫v du. Para escolher u, siga **LIATE**: Logaritmo, Inversa trigonométrica, Algébrica, Trigonométrica, Exponencial. O que vier primeiro é u.

∫x cos x dx: u = x, dv = cos x dx → x sen x − ∫sen x dx = x sen x + cos x + C.
∫ln x dx: u = ln x, dv = dx → x ln x − x + C.

**Seno e cosseno ao quadrado.** sen²x = (1 − cos 2x)/2. ∫sen²x dx = x/2 − (sen 2x)/4 + C.

**Frações parciais.** ∫1/(x² − 1) dx = (1/2)ln|(x − 1)/(x + 1)| + C.

**Como escolher**
1. É da tabela? 2. Dá para simplificar? 3. Tem função e derivada juntas? Substituição. 4. É produto de tipos diferentes? Por partes. 5. É fração de polinômios? Frações parciais.

**Sempre confira derivando a resposta.** É a melhor parte da integral: ela traz o próprio gabarito.

**Erros comuns:** esquecer o C; ∫1/x como x⁰/0; trocar x por u e deixar um x perdido; sinal de sen e cos.

**Cartões**
- ∫1/x dx? → ln|x| + C
- LIATE serve para? → escolher u
- ∫cos 3x dx? → (sen 3x)/3 + C

**Exercícios:** (1) ∫2x·e^(x²) dx. [e^(x²) + C] (2) ∫x cos x dx. [x sen x + cos x + C]

#### 15.2 Integral definida e área
▶ CWWbjoOjYOg · qRMvrwLt96s · wv23YefHGJA

**Anotação completa**

**Em uma frase:** a integral definida soma infinitas fatias finas, e o teorema fundamental diz que basta conhecer o começo e o fim.

**Ideia.** Corte a área sob a curva em retângulos de largura Δx e some f(x)Δx. Quando a largura vai a 0, a soma vira a integral.

**Teorema fundamental**
- ∫ₐᵇ f(x) dx = F(b) − F(a)
- A derivada de ∫ₐˣ f(t) dt é f(x). Com limite g(x): f(g(x)) · g'(x).

**Exemplo.** ∫₀² (3x² + 2x) dx = [x³ + x²] de 0 a 2 = 12.

**Propriedades**
- Trocar os limites troca o sinal. De a até a dá 0.
- Pode partir: de a até c mais de c até b.
- Em [−a, a]: função ímpar dá 0; par dá o dobro de 0 até a. ∫ de −2 a 2 de x³cos x dx = 0, sem conta.

**Integral não é sempre área.** Parte abaixo do eixo conta negativa. ∫ de 0 a 2π de sen x dx = 0, mas a área é 4. Para área, integre |f|: separe onde f troca de sinal.

**Área entre curvas**
1. Iguale as funções e ache os cruzamentos.
2. Veja quem está em cima.
3. Integre a de cima menos a de baixo.

y = x e y = x²: cruzam em 0 e 1, e a reta fica em cima. ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6.

**Substituição com limites.** Troque os limites também. ∫₀¹ 2x(x² + 1)³ dx: u vai de 1 a 2, ∫u³ du = (16 − 1)/4 = 15/4.

**Volume de revolução em torno do eixo x:** V = π∫ₐᵇ [f(x)]² dx. Com y = √(r² − x²), de −r a r, sai 4πr³/3: é assim que se prova o volume da esfera.

**Valor médio:** (1/(b − a)) · ∫ₐᵇ f(x) dx.

**Impróprias.** ∫ de 1 a ∞ de 1/x² dx = 1, mas ∫ de 1 a ∞ de 1/x dx diverge. Mesma linha: 1/xᵖ converge de 1 a ∞ só se p > 1.

**Erros comuns:** somar área negativa como se fosse positiva; manter limites antigos após a substituição; fazer F(a) − F(b).

**Cartões**
- Derivada de ∫₀ˣ cos(t²) dt? → cos(x²)
- Função ímpar em [−a, a]? → 0
- Área entre curvas? → de cima menos a de baixo

**Exercícios:** (1) ∫ de 0 a 2 de (3x² + 2x) dx. [12] (2) Área entre y = x e y = x². [1/6]

### Módulo 16. Reta final
- [ ] Conferir o edital e fazer a inscrição (abril)
- [ ] 26/04: simulado 2026-1, matemática e inglês
- [ ] 03/05: simulado 2026-2 e revisão dos erros
- [ ] 10/05: simulado 2027-1 e revisão dos erros
- [ ] 17/05: caderno de erros e fórmulas

Se o edital marcar a prova para antes, avisar que os simulados precisam ser adiantados.

### Provas antigas

Matemática: `https://www.civil.ita.br/posgrad/Prova_Selecao_PG-EIA_{ANO}-{S}oSem.pdf`
Inglês: `https://www.civil.ita.br/posgrad/Prova_Selecao_Ingles_PG-EIA_{ANO}-{S}oSem.pdf`

| Prova | Uso |
| --- | --- |
| 2025-1 | Diagnóstico de 04/01 |
| 2025-2 | Simulado de 29/03 |
| 2026-1 | Simulado de 26/04 |
| 2026-2 | Simulado de 03/05 |
| 2027-1 | Simulado de 10/05. O PDF traz o gabarito: não abrir antes |
| 2024-2, 2024-1, 2023-2, 2023-1, 2022-2, 2022-1 | Questões por tema, aos sábados |

**Mais exercícios:** https://github.com/eduardodba/ita-mestrado-matematica (feito por estudante, não oficial) · https://portaldaobmep.impa.br

**Inglês:** meu nível já é avançado. Fazer as provas junto com os simulados e anotar o vocabulário de matemática que travar.

## 2.5 Estudos: uma aba só, dividida em módulos

São as 13 trilhas do meu cronograma antigo consolidadas em 30 módulos, em uma lista única. Os títulos "Base", "IA", "Blue Team e Forense" e "Java" são só divisórias dentro da mesma tela. Um curso principal por módulo.

**Ordem sugerida:** Base → IA → Blue Team e Forense → Java. IA e forense vêm antes do Java porque minha ideia de pesquisa no mestrado junta as duas. Eu posso trocar a ordem com um toque.

**Ritmo:** 1h30 por semana até a prova do ITA; depois, 8h por semana. Calcular as previsões pelas horas de cada módulo, sem datas fixas.

**Curso que consolida:** o CS50x, de Harvard, cobre lógica, memória, estruturas de dados, Python, SQL e web num curso só, gratuito, com exercícios corrigidos e certificado. É o fio da Base. O canal oficial tem todas as aulas **dubladas em português**, e elas já estão nos tópicos com 🎓. Página do curso: https://cs50.harvard.edu/x/. Cada semana em `https://cs50.harvard.edu/x/weeks/N/`, com os exercícios em `https://cs50.harvard.edu/x/psets/N/`. Mostrar esses dois links nos tópicos que têm aula do CS50x. Para o certificado, é preciso entregar os exercícios no site. Muda de edição todo ano: conferir se a ordem continua igual.

---

## 2.5.1 Base (o que revi em ADS)

### B1. Hardware e arquitetura (14h)
📖 3b24e8bf2445811ebbd7ea6cebd0ac6c · 3b24e8bf2445813eaacbeb202f61ea8f · 3b24e8bf244581649a86e651b289d05c · 3b24e8bf244581ed9d8af3e3a5a95266

#### B1.1 Peças do computador
▶ J0adFq97U_s · E-n0A4txXf4 · dxI_z2h42B8 · sa4ei7m1ASg · m9iBEwaMenU
➕ pmoZnq9QGns · U3qtA8w04OQ

**Anotação completa**

**Em uma frase:** o computador é uma cozinha: a CPU cozinha, a RAM é a bancada e o SSD é a despensa.

**Cada peça**
- **CPU:** busca, interpreta e executa instruções. Núcleos são cozinheiros trabalhando ao mesmo tempo. Threads lógicas deixam um núcleo aproveitar tempo parado, mas não valem por dois. GHz é o ritmo, e só compara bem dentro da mesma geração.
- **RAM:** guarda o que está em uso. É rápida e volátil: sem energia, apaga. Faltou RAM? O sistema usa o disco como apoio (swap ou arquivo de paginação) e tudo fica lento.
- **Armazenamento:** HD tem disco girando e braço mecânico. SSD usa memória flash. NVMe conversa por PCI Express e é mais rápido que SATA.
- **Placa-mãe:** liga tudo. Define soquete da CPU, tipo de RAM (DDR4 não encaixa em DDR5) e quantos slots há.
- **Fonte:** transforma a energia da tomada. Fonte ruim pode levar outras peças junto. Procure selo 80 Plus e folga na potência.
- **GPU:** milhares de núcleos simples, boa para imagem e para IA, que repetem a mesma conta em muitos dados.

**Ordem de velocidade:** registradores → cache L1, L2, L3 → RAM → SSD NVMe → SSD SATA → HD. Quanto mais rápido, menor e mais caro por GB.

**Diagnóstico rápido**

| Sintoma | Suspeita |
| --- | --- |
| Não dá sinal nenhum | fonte, cabo, botão |
| Liga, mas sem imagem | RAM mal encaixada, vídeo |
| Lento com muitas abas | RAM |
| Desliga em jogo pesado | temperatura ou fonte |
| Cliques no disco | HD falhando: faça backup agora |

**Na segurança e na forense:** a RAM guarda chaves e processos que somem ao desligar. Já o SSD pode apagar de vez blocos excluídos, por causa do TRIM, e isso dificulta recuperar arquivos.

**Erros comuns:** chamar armazenamento de memória; achar que mais GHz sempre ganha; comprar RAM de tipo errado.

**Cartões**
- O que se perde ao desligar? → o conteúdo da RAM
- Por que NVMe é mais rápido que SATA? → usa PCI Express, com mais banda e paralelismo
- Muito swap indica o quê? → falta de RAM

**Fontes:** CS:APP https://csapp.cs.cmu.edu/ · Ben Eater https://eater.net/

**Exercícios:** (1) Anote CPU, núcleos, RAM e tipo de disco do seu PC. (2) O PC trava com muitas abas e o disco fica em 100%. Qual peça investigar primeiro? [RAM insuficiente, usando o disco como apoio]

#### B1.2 Montar, instalar e cuidar
▶ BBWiEfuhz1c · PMPo5rxeGEo · snbqeMDE7m0 · iEp4lEOxNU0 · a3_bhBpc05w
➕ r-IVuQcjFLw · zly6S-x3qBo

**Anotação completa**

**Em uma frase:** ligar o PC é uma corrida de bastão: firmware, carregador, kernel, serviços e você.

**A sequência**
1. A fonte estabiliza e a CPU começa pelo **firmware** (UEFI, ou BIOS nos antigos).
2. **POST:** testa CPU, RAM e vídeo. Bipes e luzes de erro nascem aqui.
3. O firmware acha o disco e abre o **carregador** (Windows Boot Manager, GRUB).
4. O carregador põe o **kernel** na memória.
5. O kernel monta drivers e arquivos e inicia o primeiro processo.
6. Sobem os serviços e a tela de login.

**Secure Boot** confere assinaturas, para impedir que um carregador adulterado rode.

**Montagem segura:** desligue da tomada, descarregue a eletricidade estática, confira a posição do triângulo da CPU, encaixe a RAM até o clique nos slots que o manual indica, pasta térmica do tamanho de uma ervilha, cabo de 8 pinos da CPU ligado.

**Instalação do sistema:** faça o pendrive a partir da imagem oficial, confira o hash da ISO, escolha GPT com UEFI, atualize e só depois instale programas.

**Disco, partição, volume, sistema de arquivos.** Disco é o aparelho. Partição é uma divisão. Volume é o que o sistema mostra. Sistema de arquivos é a organização: NTFS no Windows, ext4 no Linux, exFAT para pendrive.

**Backup 3-2-1:** 3 cópias, em 2 tipos de mídia, 1 fora de casa. Teste a restauração: backup nunca testado é só esperança. Sincronizar não é backup: apagou aqui, apaga lá.

**Máquina virtual:** um computador dentro do outro. Snapshot tira uma foto do estado e deixa voltar. É onde se pratica segurança sem medo.

**Limpeza:** ar comprimido com as hélices presas, pasta térmica nova a cada poucos anos, SMART para ver a saúde do disco.

**Erros comuns:** ligar o monitor na placa-mãe tendo placa de vídeo; esquecer o cabo da CPU; achar que snapshot substitui backup.

**Cartões**
- Quem carrega o kernel? → o carregador de inicialização
- Regra 3-2-1? → 3 cópias, 2 mídias, 1 fora
- Para que conferir o hash da ISO? → ter certeza de que não foi alterada

**Exercícios:** (1) Desenhe o caminho do botão de ligar até a área de trabalho.

#### B1.3 Binário, portas lógicas e CPU por dentro
▶ 1GSjbWt0c9M · gI-qXk7XojA · 1I5ZMmrOfnA · fpnE6UAfbtU · FZGugFqdr60 · zltgXvg6r3k · rtAlC5J1U40 · TQCr9RV7twk

**Anotação completa**

**Em uma frase:** com chaves que só ligam e desligam, dá para guardar números, letras, imagens e decisões.

**Bases.** Decimal usa potências de 10; binário, de 2. 1101₂ = 8 + 4 + 0 + 1 = 13. Para ir de decimal a binário, divida por 2 e leia os restos de baixo para cima. Cada dígito hexadecimal vale 4 bits: 1111 1111₂ = FF₁₆ = 255.

**Tamanhos.** 8 bits = 1 byte = 256 valores. Com n bits, 2ⁿ valores. KB costuma ser 1000 bytes e KiB, 1024. Por isso o "SSD de 1 TB" aparece com cerca de 931 GiB.

**Negativos: complemento de dois.** Inverta os bits e some 1. Em 8 bits, vai de −128 a 127. Somar 1 a 127 dá −128: isso é overflow.

**Decimais: ponto flutuante.** 0,1 não tem forma exata em binário. Por isso 0.1 + 0.2 dá 0.30000000000000004. Nunca guarde dinheiro assim.

**Texto.** ASCII cobre o inglês básico; Unicode dá um número a cada caractere do mundo; UTF-8 grava isso em 1 a 4 bytes. "Ã©" no lugar de "é" é texto lido com a codificação errada.

**Portas lógicas**

| A | B | AND | OR | XOR |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 |

NOT inverte. Só com NAND dá para construir todas. Meio somador: a soma é XOR e o "vai um" é AND. XOR duas vezes com a mesma chave devolve o original, base de muita criptografia.

**CPU por dentro.** Unidade de controle comanda, ALU calcula, registradores guardam o imediato. Ciclo: **buscar → decodificar → executar → gravar**. Pipeline é linha de montagem: começa a próxima antes de terminar a atual.

**Cache e localidade.** Quem foi usado agora tende a ser usado de novo (temporal), e os vizinhos também (espacial). Percorrer uma matriz por linhas pode ser bem mais rápido que por colunas.

**Erros comuns:** confundir bit com byte (internet de 100 Mbps baixa cerca de 12,5 MB/s); ler hexadecimal como decimal.

**Cartões**
- 1010 em decimal? → 10
- Quantos bits tem um dígito hexadecimal? → 4
- Por que 0.1 + 0.2 não dá 0.3? → 0,1 não tem forma binária finita

**Fontes:** Nand2Tetris https://www.nand2tetris.org/

**Exercícios:** (1) 13 em binário e 255 em hexadecimal. [1101 e FF] (2) Quantos valores cabem em 8 bits? [256]

### B2. Lógica e algoritmos (16h)
📖 3b24e8bf244581888593cfb71f7e32ab
Principal: CS50x, Weeks 0 e 1.

#### B2.1 Variáveis, operadores e condições
▶ 8mei6uVttho · M2Af7gkbbro · RDrfZ-7WE8c · Ig4QZNpVZYs · _g05aHdBAEY · 7gGFHzqh4d8
🎓 GHZzYAy4NKA (CS50x, aula 0, dublada)

**Anotação completa**

**Em uma frase:** programar é explicar uma tarefa para alguém muito rápido e que leva tudo ao pé da letra.

**Algoritmo** é uma sequência finita e sem dúvida de passos: **entrada → processamento → saída**.

**Como resolver qualquer exercício**
1. Leia e escreva o que entra e o que sai.
2. Faça um exemplo à mão.
3. Escreva os passos em português.
4. Só então programe.
5. Teste o normal, o limite e o absurdo.

**Variáveis.** Caixas com nome. Tipos comuns: inteiro, real, texto, lógico. Use nomes que contam o que guardam: `total_vendas`, não `x`. `=` guarda; `==` compara.

**Operadores.** Aritméticos, com `%` para o resto. `n % 2 == 0` diz se é par. Relacionais: `<`, `>=`, `!=`. Lógicos: E exige os dois; OU aceita um; NÃO inverte.

**Condições**
```
se nota >= 7 então aprovado
senão se nota >= 5 então recuperação
senão reprovado
```
A ordem importa: a primeira verdadeira ganha.

**Exemplo, ano bissexto.** Divisível por 4 e não por 100, ou divisível por 400.
`(a % 4 == 0 e a % 100 != 0) ou a % 400 == 0`
2024 sim, 1900 não, 2000 sim.

**De Morgan no código.** NÃO (A E B) é igual a (NÃO A) OU (NÃO B). Ajuda a limpar condições confusas.

**Teste de mesa.** Faça uma tabela com uma coluna por variável e execute linha a linha no papel. É o melhor jeito de achar erro de lógica.

**Tipos de erro:** de sintaxe (nem roda), de execução (quebra no meio) e de lógica (roda e responde errado, o mais traiçoeiro).

**Erros comuns:** trocar `=` por `==`; escrever `10 < x < 20` em linguagem que não aceita; esquecer a divisão por zero; somar texto que parece número.

**Cartões**
- Resto de n por 2 serve para? → saber se é par
- Diferença entre = e ==? → guardar e comparar
- Três testes que sempre valem? → zero, negativo e vazio

**Exercícios:** (1) Dizer se um ano é bissexto. [divisível por 4 e não por 100, ou divisível por 400]

#### B2.2 Repetição, funções, vetores e matrizes
▶ U5PnCt58Q68 · fP49L1i_-HU · WJQz20i7CyI · -nNx7e8GzHQ · j9473xQ39vY · hkE9WrjpAAk
➕ KoNehy7rn8U
🎓 eepzDoovmAw (CS50x, aula 1, dublada)

**Anotação completa**

**Em uma frase:** laços repetem, funções organizam e vetores guardam muitos valores com um nome só.

**Qual laço?**

| Situação | Laço |
| --- | --- |
| Sei quantas vezes | para (for) |
| Depende de condição | enquanto (while) |
| Precisa rodar ao menos uma vez | faça-enquanto |

Todo `while` precisa de algo que mude lá dentro. Senão, é infinito.

**Padrões que resolvem 80% dos exercícios**
- **Contador:** começa em 0 e soma 1 quando a condição vale.
- **Acumulador:** começa em 0 e soma o valor. Para produto, começa em 1.
- **Maior e menor:** comece com o **primeiro elemento**, não com 0, que falha se todos forem negativos.
- **Sinalizador:** `achou = falso`; vira verdadeiro quando acontece.

**Funções.** Recebem parâmetros, fazem **uma** coisa e devolvem um resultado. `return` devolve; imprimir só mostra. Variável criada dentro não existe fora: isso é escopo. Se você copiou o mesmo código 2 vezes, ele quer virar função.

**Vetor.** Índices de 0 a n − 1. O último é n − 1, e acessar o n é o erro mais famoso da programação.
```
maior = v[0]
para cada x em v:
    se x > maior: maior = x
```

**Inverter:** troque o primeiro com o último e ande para o meio. Só precisa de metade do vetor.

**Matriz.** Linha e coluna, com dois laços. Diagonal principal: i == j. Secundária: i + j == n − 1.

**Recursão.** A função chama a si mesma com um problema menor. Precisa de **caso base**. fatorial(0) = 1; fatorial(n) = n · fatorial(n − 1).

**Erros comuns:** começar em 1 e perder o primeiro item; usar `<=` no tamanho; mudar a lista enquanto a percorre; função que faz cinco coisas.

**Cartões**
- Último índice de um vetor de 10? → 9
- Valor inicial de um acumulador de produto? → 1
- O que não pode faltar na recursão? → caso base

**Exercícios:** (1) Maior valor de um vetor sem função pronta. (2) Inverter um texto. (3) Contar vogais.

### B3. Estruturas de dados e complexidade (18h)
📖 3b24e8bf244581dcb918cad46be45496 · 3b24e8bf24458190a2a4d184eb9684e0 · 3b24e8bf2445811ab3c3dc9c2dd16f00
Principal: CS50x, Weeks 2 a 5.

#### B3.1 Memória e complexidade
▶ rL8X2mlNHPM · DuDz6B4cqVc · RGD3iwqDdAE
🎓 vdCJU-1mB-A (aula 2) · 1dV61IMUwIc (aula 3) · DweS4KseeDE (aula 4)

**Anotação completa**

**Em uma frase:** Big O não mede segundos; mede como o trabalho cresce quando os dados crescem.

**A escala**

| Nome | Exemplo | n = 1.000 |
| --- | --- | --- |
| O(1) | acessar v[i] | 1 |
| O(log n) | busca binária | ~10 |
| O(n) | percorrer | 1.000 |
| O(n log n) | merge sort | ~10.000 |
| O(n²) | dois laços aninhados | 1.000.000 |
| O(2ⁿ) | todos os subconjuntos | impraticável |

**Como calcular.** Conte o que se repete, fique com o termo mais forte e jogue fora as constantes. 3n² + 5n + 9 é O(n²). Laços um depois do outro somam; um dentro do outro multiplicam. Cortar pela metade a cada passo dá log n.

**Busca binária.** Só em lista ordenada. Abra no meio e descarte metade. Em 1.000 itens, no máximo 10 comparações, porque 2¹⁰ = 1.024.

**Ordenações**
- Bolha, seleção e inserção: O(n²). A de inserção é boa para listas pequenas ou quase prontas.
- Merge sort: divide, ordena e intercala. Sempre O(n log n), com memória extra.
- Quick sort: rápido na média, O(n²) no pior caso.
- Comparando elementos, ninguém passa de O(n log n) no pior caso.

**Memória.** A **pilha** guarda as chamadas de função e se limpa sozinha. O **heap** guarda o que você pede. Em C, quem pede com `malloc` devolve com `free`; esquecer é vazamento.

**Ponteiro** é uma variável que guarda um endereço. `&x` é o endereço de x e `*p` é o valor no endereço p.

**Buffer overflow.** Gravar além do espaço reservado invade a memória vizinha. Um invasor pode usar isso para mudar o rumo do programa. Defesas: linguagens com checagem de limites, funções seguras, memória não executável e endereços embaralhados (ASLR).

**Erros comuns:** achar que O(n) sempre ganha de O(n²), quando para n pequeno pode não ganhar; busca binária em lista bagunçada; esquecer do espaço usado.

**Cartões**
- Dois laços aninhados até n? → O(n²)
- Pré-requisito da busca binária? → estar ordenada
- Quem devolve o malloc? → free

**Fontes:** Visualgo https://visualgo.net/ · Algorithms, Princeton https://algs4.cs.princeton.edu/home/

**Exercícios:** (1) Quantas comparações, no máximo, a busca binária faz em 1.000 itens? [10]

#### B3.2 Listas, pilhas e filas
▶ iBoWPFDQC_I · bUAPkUGEPSE · iphqkUNXxek · tdRx2UeXBK4
🎓 pttqNxchp9k (CS50x, aula 5, dublada)

**Anotação completa**

**Em uma frase:** escolher a estrutura é escolher o que vai ser rápido.

**Array.** Itens lado a lado. Acessar por índice é O(1). Inserir no meio é O(n), porque empurra os outros.

**Lista ligada.** Cada nó guarda o valor e o endereço do próximo. Inserir no começo é O(1), achar o décimo é O(n). A duplamente ligada anda para os dois lados.

| Operação | Array | Lista ligada |
| --- | --- | --- |
| Acessar o i-ésimo | O(1) | O(n) |
| Inserir no começo | O(n) | O(1) |
| Buscar valor | O(n) | O(n) |

Na prática, array costuma ganhar até quando empata, por causa do cache.

**Pilha (LIFO).** Último a entrar, primeiro a sair, como pratos. Operações: push, pop e topo. Usos: desfazer, voltar do navegador, chamadas de função.

**Fila (FIFO).** Primeiro a entrar, primeiro a sair. Usos: impressão, mensagens entre sistemas, busca em largura. Numa fila com array, use o esquema **circular**: a posição seguinte é (i + 1) % tamanho.

**Deque:** entra e sai pelas duas pontas.

**Exemplo clássico: parênteses balanceados**
```
para cada c no texto:
    se c abre: empilha
    se c fecha:
        se a pilha está vazia ou o topo não combina: errado
        desempilha
certo só se a pilha terminou vazia
```
`{[()]}` passa; `{[(])}` não.

**Exemplo: fila com duas pilhas.** Uma recebe, a outra entrega. Quando a de entrega esvazia, despeje a primeira nela. Cada item é movido poucas vezes, então o custo médio é O(1).

**Dois ponteiros:** um anda 1 casa e o outro 2. Se eles se encontram, a lista tem ciclo.

**Erros comuns:** perder o resto da lista ao trocar o ponteiro antes de salvar o próximo; desempilhar pilha vazia; esquecer de tratar lista vazia ou com um item só.

**Cartões**
- Estrutura do Ctrl+Z? → pilha
- Acessar índice em lista ligada custa? → O(n)
- Teste final dos parênteses? → pilha vazia

**Exercícios:** (1) Verificar se os parênteses de um texto fecham certo. [pilha]

#### B3.3 Árvores, hash e grafos
▶ eiMMtyRBYCE · 7IKXYhqipK8 · YkF76cOgtMQ · MC0u4f334mI · doH9o1sO-Cw · RNJxSV3BmcI · ovkITlgyJ2s

**Anotação completa**

**Em uma frase:** hash acha direto, árvore mantém a ordem e grafo mostra as ligações.

**Tabela hash.** Uma função transforma a chave em posição. Buscar, inserir e apagar são O(1) **em média**. Duas chaves na mesma posição é colisão, resolvida com listas ou procurando a próxima vaga. Quando enche demais, a tabela cresce. É o que está por trás de `dict` em Python e `HashMap` em Java. Não confunda com hash criptográfico, que precisa ser difícil de inverter.

**Árvore.** Raiz, filhos e folhas. Altura é o maior caminho até uma folha.

**Árvore binária de busca.** Menores à esquerda, maiores à direita. Balanceada, a busca é O(log n). Se você inserir já em ordem, ela vira uma lista: O(n). **AVL** e **rubro-negra** giram os nós para continuar equilibradas.

**Percursos:** em ordem (esquerda, raiz, direita) sai ordenado; pré-ordem serve para copiar; pós-ordem, para apagar.

**Heap.** O maior ou menor fica sempre no topo. Inserir e retirar: O(log n). É a fila de prioridade, como a triagem de um hospital.

**B-árvore.** Nós com muitos filhos e pouca altura. Ideal para disco; é o índice dos bancos de dados.

**Trie:** árvore de letras. Autocompletar.

**Grafos.** Vértices ligados por arestas, com ou sem direção e peso. Lista de adjacência para grafos com poucas ligações, matriz para os densos.

| Problema | Algoritmo |
| --- | --- |
| Menor número de passos | busca em largura (fila) |
| Explorar tudo, achar ciclo | busca em profundidade (pilha) |
| Menor custo, pesos não negativos | Dijkstra |
| Pesos negativos | Bellman-Ford |
| Ligar tudo gastando menos | Kruskal ou Prim |
| Ordem de tarefas | ordenação topológica |

**Na segurança:** ferramentas analisam o Active Directory como um grafo e mostram o caminho de um usuário comum até o administrador.

**Erros comuns:** usar Dijkstra com peso negativo; esquecer de marcar os visitados e girar para sempre; contar com ordem numa tabela hash.

**Cartões**
- Percurso que sai ordenado na árvore de busca? → em ordem
- Estrutura da busca em largura? → fila
- Pior caso de uma árvore de busca sem balancear? → O(n)

**Exercícios:** (1) Menor caminho no metrô contando estações: qual algoritmo? [busca em largura]

### B4. Python e Git (20h)
📖 3b24e8bf244581dc93c1e4c0f9d7fb80 · 3b24e8bf2445815eafd1c6a5e50cb950 · 3b24e8bf2445811082c8e18e773a20fc · 3b24e8bf244581999006d96107165fc9
Principal: CS50x, Week 6. Continuação em português: https://www.cursoemvideo.com/curso/python-3-mundo-2/ e https://www.cursoemvideo.com/curso/python-3-mundo-3/

#### B4.1 Python essencial
▶ 31llNGKWDdo · hdDHg1p3YVc · Vw6gLypRKmY · oOUyhGNib2Q · a7DH88vk2Sk · K10u3XIf1-Q
🎓 iIG8j9kWlIY (CS50x, aula 6, dublada)

**Anotação completa**

**Em uma frase:** Python deixa você pensar no problema, e não na máquina.

**Coleções**

| Tipo | Exemplo | Quando usar |
| --- | --- | --- |
| lista | `[1, 2]` | sequência que muda |
| tupla | `(1, 2)` | sequência fixa |
| dicionário | `{"ip": 3}` | procurar por chave |
| conjunto | `{1, 2}` | sem repetir, testar se está |

**Fatias.** `s[0:3]` pega 0, 1 e 2. `s[-1]` é o último. `s[::-1]` inverte.

**Compreensão:** `[x*2 for x in nums if x > 0]`.

**Texto.** `f"{nome}: {total:.2f}"`, `.strip()`, `.split(",")`, `.lower()`, `.replace()`.

**Arquivos.** Sempre com `with`, que fecha sozinho:
```python
import csv
with open("vendas.csv", encoding="utf-8") as f:
    total = sum(float(l["valor"]) for l in csv.DictReader(f))
```

**Contar IPs num log**
```python
import re
from collections import Counter
padrao = re.compile(r"\b(?:\d{1,3}\.){3}\d{1,3}\b")
with open("acesso.log", encoding="utf-8") as f:
    ips = Counter(ip for linha in f for ip in padrao.findall(linha))
print(ips.most_common(5))
```

**Hash de arquivo grande**
```python
import hashlib
h = hashlib.sha256()
with open("imagem.dd", "rb") as f:
    while bloco := f.read(1024 * 1024):
        h.update(bloco)
print(h.hexdigest())
```
Lê em pedaços para não encher a RAM. É o que se faz com uma evidência.

**Exceções.** Capture a específica: `except FileNotFoundError:`. Um `except:` vazio esconde o erro que você precisava ver.

**Ambiente virtual.** `python -m venv .venv`, ative e instale ali. Cada projeto com suas bibliotecas.

**Armadilha famosa.** `def f(lista=[])`: a lista padrão é criada uma vez e guarda lixo entre chamadas. Use `None` e crie dentro.

**Erros comuns:** misturar recuos; comparar `"5"` com 5; mudar a lista no `for`; achar que `b = a` copia a lista. Use `a.copy()`.

**Cartões**
- Último item da lista? → `lista[-1]`
- Por que usar `with`? → fecha o arquivo mesmo se der erro
- Contar repetidos fácil? → `Counter`

**Fontes:** documentação em português https://docs.python.org/pt-br/3/

**Exercícios:** (1) Ler um CSV e somar uma coluna. (2) Contar IPs repetidos num log. (3) Comparar o SHA-256 de dois arquivos.

#### B4.2 Git e GitHub
▶ xEKo29OWILE · 5BYm7UdCrX0 · xAOBQtSVI_k · LntSB-gl-ZI · bsI6P_IM_hg
➕ mUZOySyVcuQ · 2Y0HXnYpn9E

**Anotação completa**

**Em uma frase:** Git é uma máquina do tempo para o código; GitHub é onde ela fica guardada e compartilhada.

**Três lugares.** Pasta de trabalho → `git add` → área de preparação → `git commit` → repositório. Commit é uma foto com mensagem.

**O dia a dia**
```
git clone URL        baixa
git status           o que mudou?
git switch -c tela   cria uma branch
git add arquivo
git commit -m "Adiciona tela de login"
git push -u origin tela
git pull             traz novidades
```

**Mensagem boa** diz o que o commit faz: "Corrige soma do carrinho", não "ajustes".

**Branch** é uma linha paralela. Trabalhe nela e junte por **pull request**, que mostra as mudanças e permite revisão.

**Conflito.** Duas pessoas mudaram a mesma linha. O Git marca:
```
<<<<<<< HEAD
sua versão
=======
a outra
>>>>>>> tela
```
Escolha, apague as marcas, `git add` e `git commit`. Não é erro, é uma pergunta.

**Desfazer sem pânico**

| Quero | Comando |
| --- | --- |
| Descartar mudança não salva | `git restore arquivo` |
| Tirar do add | `git restore --staged arquivo` |
| Desfazer commit já enviado | `git revert HASH` |
| Achar algo "perdido" | `git reflog` |

Cuidado com `reset --hard` e `push --force`: apagam trabalho.

**Merge ou rebase?** Merge junta e guarda a história real. Rebase reescreve em linha reta. Não faça rebase em branch que outros usam.

**Segurança**
- `.gitignore` para `.env`, chaves e pastas geradas.
- Subiu uma senha? **Troque a senha.** Apagar no próximo commit não resolve, porque o histórico guarda.
- Autenticação em dois fatores ligada e chave SSH ou token com o mínimo de permissão.

**README que ajuda:** o que é, por que existe, como rodar, imagem e o que você aprendeu.

**Erros comuns:** um commit gigante no fim da semana; trabalhar direto na main; adicionar tudo com `git add .` sem olhar o status.

**Cartões**
- Diferença entre commit e push? → grava aqui e envia
- Subi uma senha, e agora? → trocar a senha
- Desfazer com segurança o que já foi enviado? → `git revert`

**Fontes:** Pro Git, em português https://git-scm.com/book/pt-br/v2 · GitHub Skills https://skills.github.com/

**Exercícios:** (1) Criar um repositório com README e resolver um conflito de propósito.

### B5. Sistemas operacionais e Linux (18h)
📖 3b24e8bf24458140b77ede75dd1301d8 · 3b24e8bf24458112a859e202ed75c10f · 3b24e8bf2445812a96c1c52e580f6734 · 3b24e8bf24458107bd74c0ea6a378ee2
Livro gratuito em português: https://wiki.inf.ufpr.br/maziero/doku.php?id=socm:start

#### B5.1 Como o sistema funciona
▶ 26QPDBe-NB8 · KN8YgJnShPM · JbDHLaf1c5Y · Tbwu55Iov5s

**Anotação completa**

**Em uma frase:** o sistema operacional é o síndico: divide CPU, memória e disco sem deixar um programa invadir o outro.

**Kernel e usuário.** O kernel roda com todos os poderes. Programas rodam limitados e pedem favores por **chamadas de sistema**: abrir arquivo, criar processo, usar a rede.

**Programa, processo, thread.** Programa é a receita guardada. Processo é o prato sendo feito, com memória e permissões próprias. Threads são as mãos trabalhando no mesmo prato: dividem a memória. Um processo que cai não derruba o outro; uma thread com defeito pode derrubar o processo.

**Estados:** pronto, executando, bloqueado (esperando disco, rede). A troca entre processos é a **troca de contexto**, e tem custo.

**Escalonamento**
- FCFS: por ordem de chegada.
- SJF: o mais curto primeiro; ótimo na média, mas precisa adivinhar o tempo.
- Round-robin: uma fatia para cada um.
- Prioridade: pode deixar alguém esperando para sempre (inanição). Solução: envelhecer a prioridade.

**Condição de corrida.** Duas threads fazem saldo = saldo + 10 ao mesmo tempo: as duas leem 100, as duas gravam 110. Sumiram 10. O trecho que não pode ser dividido é a **região crítica**, protegida por mutex ou semáforo.

**Deadlock** precisa das quatro coisas juntas: exclusão mútua, segurar e esperar, não poder tomar à força e espera circular. Quebre uma e ele some. A mais fácil: pegar os recursos sempre na mesma ordem.

**Memória virtual.** Cada processo acha que tem a memória toda. Ela é dividida em páginas, e uma tabela liga página a quadro físico. A TLB é o cache dessa tabela. Página que não está na RAM gera **page fault**. Se passa mais tempo trocando páginas que trabalhando, é **thrashing**.

**Arquivos.** Guardam conteúdo e metadados: dono, datas, permissões. **Journaling** anota a intenção antes de gravar, para se recuperar de queda de energia. Apagar costuma só soltar a referência, e por isso a forense às vezes recupera.

**VM e container.** VM tem sistema próprio. Container divide o kernel do hospedeiro: mais leve, com isolamento menor.

**Erros comuns:** achar que mais threads é sempre mais rápido; confundir page fault com erro grave; tratar container como VM.

**Cartões**
- O que as threads de um processo dividem? → a memória
- As 4 condições do deadlock? → exclusão, posse e espera, sem tomada, espera circular
- Travamento por excesso de troca de páginas? → thrashing

**Fontes:** Maziero, em português https://wiki.inf.ufpr.br/maziero/doku.php?id=socm:start · OSTEP https://pages.cs.wisc.edu/~remzi/OSTEP/

**Exercícios:** (1) Programa, processo e thread: qual a diferença?

#### B5.2 Linux no terminal
▶ ZhLjvy23rrs · mgs92GtkQCE · kK6eBHSxAgA · 7XQ3Qt7EuWg · GEU0tmpjVfM
➕ L79u8csXwBU · HlbrYQqyXpg
Aprofundar: https://training.linuxfoundation.org/training/introduction-to-linux/
**Anotação completa**

**Em uma frase:** no Linux tudo parece arquivo, e o terminal é o jeito mais curto de mandar nele.

**Pastas**

| Pasta | O que tem |
| --- | --- |
| /home | seus arquivos |
| /etc | configurações |
| /var/log | logs |
| /tmp | temporários |
| /usr/bin | programas |
| /proc | processos, vistos como arquivos |

**Andar e mexer:** `pwd`, `ls -la`, `cd`, `mkdir`, `cp -r`, `mv`, `rm`. O `rm` não tem lixeira. `man comando` explica qualquer um.

**Ler e achar**
```
less arquivo.log
tail -f /var/log/syslog
grep -ri "erro" .
find / -name "*.conf" 2>/dev/null
```

**Juntar comandos.** `|` passa a saída adiante, `>` grava por cima, `>>` acrescenta.
```
grep "Failed password" /var/log/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr | head
```
Isso mostra os IPs que mais erraram senha no SSH, em sistemas que usam esse arquivo.

**Permissões.** `-rwxr-x---`: dono, grupo e outros. r = 4, w = 2, x = 1. 750 = rwx, r-x, ---. 640 = rw-, r--, ---. Em pasta, o x significa poder entrar. `chmod 640 f`, `chown ana:ti f`. **777 libera tudo para todos: quase sempre é erro.**

**SUID:** o programa roda como o dono do arquivo. Útil no `passwd`, perigoso em programa errado. Procure com `find / -perm -4000 2>/dev/null`.

**sudo** dá poder de administrador para um comando, e fica registrado. Não viva como root.

**Processos e serviços:** `ps aux`, `top`, `kill PID` (pede para sair), `kill -9 PID` (força). `systemctl status ssh`, `systemctl enable --now nginx`, `journalctl -u ssh --since today`.

**Pacotes:** `sudo apt update && sudo apt upgrade` no Debian e no Ubuntu.

**Proteger um servidor, começo:** atualizar; SSH com chave e sem login de root; firewall só com o necessário (`ufw`); desligar serviço sem uso; olhar os logs.

**Erros comuns:** `rm -rf` com variável vazia; usar `sudo` para calar um erro sem entender; editar configuração sem copiar antes.

**Cartões**
- chmod 755? → dono tudo; grupo e outros leem e executam
- Ver log ao vivo? → `tail -f`
- Onde ficam as configurações? → /etc

**Fontes:** Linux Journey https://linuxjourney.com/

**Exercícios:** (1) O que significa 640? [dono lê e escreve, grupo lê, outros nada] (2) Achar "erro" em todos os .log de uma pasta. [`grep -r --include="*.log" erro .`]

### B6. Redes (16h)
📖 3b24e8bf244581f38a91dd9cd3c26ebf · 3b24e8bf24458133a0cbe109793e54e3 · 3b24e8bf244581049094d9d0066106be · 3b24e8bf244581cab657cfeedb2f65de · 3b24e8bf2445817aad88dd1599bb1c5a

#### B6.1 Fundamentos e endereços
▶ _826vVEokj8 · pwZ7ex9m_e8 · q65kHIvtWxg · ee5htpGdWHY · wBUxveZAgco
➕ 3QhU9jd03a0 · AEaKrq3SpW8

**Anotação completa**

**Em uma frase:** a internet manda sua mensagem como cartas em envelopes dentro de envelopes.

**Camadas TCP/IP**

| Camada | Faz | Exemplos |
| --- | --- | --- |
| Aplicação | o que o programa quer dizer | HTTP, DNS, SSH |
| Transporte | de processo a processo, por portas | TCP, UDP |
| Internet | de rede a rede | IP, ICMP |
| Enlace | dentro da mesma rede | Ethernet, Wi-Fi |

O modelo OSI tem 7: física, enlace, rede, transporte, sessão, apresentação e aplicação.

**O que acontece ao abrir um site**
1. DNS transforma o nome em IP.
2. ARP descobre o MAC do roteador.
3. TCP faz o aperto de mão: SYN, SYN-ACK, ACK. No HTTP/3, o QUIC, sobre UDP, assume esse papel.
4. TLS confere o certificado e combina as chaves.
5. HTTP pede a página e o servidor responde.

**TCP ou UDP?** TCP confirma, ordena e reenvia: site, e-mail, arquivo. UDP manda e segue: chamada de vídeo, jogo, DNS comum.

**IPv4.** 32 bits. A máscara separa rede e aparelho. Privados: 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16. **NAT** troca o IP privado pelo público na saída.

**Sub-rede, passo a passo.** 192.168.1.0/26
- Bits de aparelho: 32 − 26 = 6 → 2⁶ = 64 endereços, 62 úteis
- Redes: .0, .64, .128, .192
- 192.168.1.70 está em .64: úteis de .65 a .126, broadcast .127

Atalho: 256 menos o último número da máscara dá o tamanho do bloco. /26 é 255.255.255.192, e 256 − 192 = 64.

**IPv6.** 128 bits em hexadecimal. `::` encurta zeros, uma vez só.

**DHCP** dá IP, máscara, gateway e DNS em 4 passos: Discover, Offer, Request, Acknowledge.

**Portas:** 20 e 21 FTP, 22 SSH, 25 SMTP, 53 DNS, 80 HTTP, 443 HTTPS, 445 SMB, 3389 RDP.

**Achar defeito, de baixo para cima:** cabo ou Wi-Fi → tenho IP? → ping no gateway → ping em 8.8.8.8 → `nslookup` de um nome. Se o 8.8.8.8 responde e o nome não, é DNS.

**Erros comuns:** esquecer de tirar rede e broadcast; achar que NAT é firewall; confundir MAC com IP.

**Cartões**
- Úteis num /28? → 14
- Aperto de mão TCP? → SYN, SYN-ACK, ACK
- Pinga IP, mas não abre nome? → DNS

**Fontes:** Computer Networking, livro aberto https://www.computer-networking.info/

**Exercícios:** (1) Quantos hosts úteis tem um /26? [62] (2) Portas padrão de HTTP, HTTPS, SSH e DNS. [80, 443, 22 e 53]

#### B6.2 Cabos, Wi-Fi e prática
▶ 96XciwHI1UM · j99nrDXasMA · 8Kv-b7GoRTQ · AEvZ9A-dJP8 · rlmSGhU_wqM · 7NzEMeLi7A0

**Anotação completa**

**Em uma frase:** switch junta quem é da mesma casa; roteador leva para outras casas; firewall é o porteiro.

**Equipamentos**
- **Switch:** aprende em que porta está cada MAC e entrega só lá.
- **Roteador:** olha o IP de destino e escolhe o caminho mais específico da tabela.
- **Ponto de acesso:** liga o Wi-Fi à rede com fio.
- **Firewall:** libera ou barra por regra. Boa política: negar tudo e abrir o necessário.

**VLAN.** Separa grupos no mesmo switch, como se fossem switches diferentes. Porta de acesso leva uma VLAN; tronco leva várias, com etiqueta 802.1Q. Para conversar entre VLANs, precisa de roteamento. É o jeito de impedir que o Wi-Fi de visitas veja o financeiro.

**STP** evita laços entre switches. Sem ele, um cabo ligado errado pode derrubar a rede com uma tempestade de broadcast.

**Cabos.** Cat5e: 1 Gbps. Cat6: 1 Gbps, e 10 Gbps em distâncias menores. Limite do par trançado: 100 m. Padrões T568A e T568B: use o mesmo nas duas pontas. Fibra: longe e sem interferência elétrica.

**Wi-Fi**
- 2,4 GHz alcança mais e sofre mais interferência. Canais que não se sobrepõem: 1, 6 e 11.
- 5 GHz é mais rápido e atravessa menos parede. 6 GHz vem no Wi-Fi 6E em diante.
- Segurança: WPA3, ou WPA2 com AES e senha longa. WEP está quebrado. Desligue o WPS.
- Esconder o nome da rede e filtrar MAC não protegem de verdade.

**Wireshark, filtros para começar**
```
dns
http
ip.addr == 192.168.0.10
tcp.flags.syn == 1 && tcp.flags.ack == 0
tcp.analysis.retransmission
tls.handshake.type == 1
```
Clique com o botão direito em "Seguir fluxo TCP" para ler a conversa. Muitos SYN sem resposta, para várias portas, lembram uma varredura. Muitas consultas DNS longas e estranhas podem ser dados saindo escondidos.

Capture só na sua rede ou com autorização.

**Packet Tracer, primeiro laboratório:** 2 PCs, 1 switch, 1 roteador, 2 redes. Dê IP, máscara e gateway a cada PC e pingue. Não foi? Quase sempre é o gateway.

**Erros comuns:** misturar A e B no cabo; esquecer o gateway; dois aparelhos com o mesmo IP.

**Cartões**
- Limite do cabo de par trançado? → 100 m
- O que separa grupos no mesmo switch? → VLAN
- Filtro para ver só DNS? → `dns`

**Exercícios:** (1) Montar 2 redes no Packet Tracer e pingar entre elas. (2) Capturar uma consulta DNS no Wireshark: https://www.wireshark.org/learn

### B7. Banco de dados (16h)
📖 3b24e8bf244581559f2bd0970bd9967b · 3b24e8bf24458116815ec4454d7a8c10 · 3b24e8bf2445813aad93c0a11d4bf699 · 3b24e8bf244581ee80faf3142b9dcadf · 3b24e8bf244581feac34d5e42c7b495f
Aprofundar: https://cs50.harvard.edu/sql/

#### B7.1 Modelar e criar
▶ Ofktsne-utM · m9YPlX0fcJk · cHLKtALWDos · 8fxKJWJcRTw

**Anotação completa**

**Em uma frase:** modelar é decidir o que existe, o que cada coisa tem e como elas se ligam, antes de criar tabela.

**Do mundo para a tabela.** Entidade vira tabela, atributo vira coluna, cada caso vira linha. Os substantivos do problema costumam ser entidades.

**Chaves**
- **Primária:** identifica a linha. Única e nunca vazia.
- **Estrangeira:** aponta para a primária de outra tabela. O banco recusa matrícula de aluno que não existe.

**Cardinalidade**
- 1:1 → chave em uma das duas, com UNIQUE
- 1:N → a chave estrangeira fica no lado do N
- N:N → tabela no meio

```sql
CREATE TABLE aluno (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL
);
CREATE TABLE curso (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL
);
CREATE TABLE matricula (
  aluno_id INT REFERENCES aluno(id),
  curso_id INT REFERENCES curso(id),
  data DATE NOT NULL DEFAULT CURRENT_DATE,
  PRIMARY KEY (aluno_id, curso_id)
);
```
Esse é o jeito do PostgreSQL. No MySQL, `SERIAL` costuma dar lugar a `INT AUTO_INCREMENT`.

**Normalização**
- **1ª forma:** um valor por célula. Nada de "11999, 11888" num campo.
- **2ª:** com chave composta, cada coluna depende da chave inteira. Nome do curso não fica em matrícula.
- **3ª:** coluna não depende de outra que não é chave. CEP e cidade juntos no cliente repetem informação.

Frase para lembrar: cada coluna depende da chave, da chave toda e de nada além da chave.

**Por quê?** Evita as três anomalias: não conseguir inserir, ter que atualizar em muitos lugares e perder dado ao apagar. Desnormalizar é escolha consciente, para leitura pesada.

**Tipos certos:** dinheiro em DECIMAL; data em DATE ou TIMESTAMP; telefone e CPF em texto, porque têm zero à esquerda e ninguém soma CPF.

**Restrições:** NOT NULL, UNIQUE, CHECK (preco >= 0), DEFAULT. O banco é a última defesa.

**Erros comuns:** guardar lista separada por vírgula; usar o nome como chave; esquecer a tabela do meio; tudo em VARCHAR.

**Cartões**
- N:N vira o quê? → tabela intermediária
- Em 1:N, onde fica a estrangeira? → no lado N
- Tipo para dinheiro? → DECIMAL

**Exercícios:** (1) Modele alunos, cursos e matrículas. [3 tabelas; matrícula tem as duas chaves estrangeiras]

#### B7.2 Consultar
▶ NCG9niOlm40 · GaOlyL3Uv9M · q4hPo83-Buo · ocyVJ9gRUaE · paZNDJAPT4E · jx2ne8iZMOA
➕ wXViczeTr6Q
🎓 Samqz7iHwPM (CS50x, aula 7, dublada)

**Anotação completa**

**Em uma frase:** em SQL você diz o que quer, e o banco descobre como buscar.

**Ordem de escrever e de executar.** Escreve: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT. Executa: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. Por isso o WHERE não enxerga o apelido criado no SELECT.

**Junções**
- INNER: só o que combina
- LEFT: tudo da esquerda, com NULL onde faltar
- FULL: tudo dos dois lados

```sql
-- alunos sem matrícula
SELECT a.nome
FROM aluno a
LEFT JOIN matricula m ON m.aluno_id = a.id
WHERE m.aluno_id IS NULL;

-- cursos com mais de 10 alunos
SELECT c.nome, COUNT(*) AS total
FROM curso c
JOIN matricula m ON m.curso_id = c.id
GROUP BY c.id, c.nome
HAVING COUNT(*) > 10
ORDER BY total DESC;
```

**NULL é "não sei".** `= NULL` nunca funciona; use `IS NULL`. `COUNT(*)` conta linhas; `COUNT(coluna)` ignora nulos.

**CTE, para ler melhor**
```sql
WITH vendas_mes AS (
  SELECT cliente_id, SUM(valor) AS total
  FROM venda GROUP BY cliente_id
)
SELECT * FROM vendas_mes WHERE total > 1000;
```

**Função de janela:** calcula sem juntar as linhas.
`RANK() OVER (PARTITION BY loja ORDER BY valor DESC)`

**Transação.** Tudo ou nada. `BEGIN; … COMMIT;` ou `ROLLBACK;`. **ACID:** atomicidade, consistência, isolamento e durabilidade. Transferência bancária é o exemplo eterno.

**Índice.** Como o índice de um livro. Acelera busca e junção, ocupa espaço e pesa na gravação. Crie no que aparece em WHERE e JOIN. `WHERE UPPER(nome) = 'ANA'` não usa um índice comum em nome. `EXPLAIN` mostra o plano.

**Segurança.** Nunca monte SQL colando texto do usuário. Use parâmetros.

**Antes de um UPDATE ou DELETE:** rode um SELECT com o mesmo WHERE e veja quantas linhas vêm. Depois, use transação.

**Erros comuns:** esquecer o WHERE; JOIN sem ON; filtrar a tabela da direita no WHERE e transformar LEFT em INNER; `SELECT *` em produção.

**Cartões**
- WHERE ou HAVING para filtrar COUNT? → HAVING
- Testar nulo? → IS NULL
- ACID? → atomicidade, consistência, isolamento, durabilidade

**Fontes:** PostgreSQL https://www.postgresql.org/docs/current/tutorial.html · Use The Index, Luke https://use-the-index-luke.com/ · SQLBolt https://sqlbolt.com/

**Exercícios:** (1) Alunos sem matrícula. [LEFT JOIN e filtro de matrícula nula] (2) Cursos com mais de 10 alunos. [GROUP BY com HAVING COUNT(*) > 10]

### B8. Web (10h)
📖 3b24e8bf244581528b81edbd50be50ee · 3b24e8bf244581788d35e319e64e3dd8
Principal: CS50x, Weeks 8 e 9. Consulta: https://developer.mozilla.org/pt-BR/docs/Learn_web_development

#### B8.1 Do navegador à API
▶ guvsH5OFizE · bMmdksBHyXc · PcHbyGVoqZk
🎓 i_GmZgveqpw (CS50x, aula 8, dublada) · Uddye35TNp4 (aula 9, Flask, dublada)

**Anotação completa**

**Em uma frase:** a web é uma conversa de perguntas e respostas: o navegador pede, o servidor responde.

**Três linguagens.** HTML diz o que é, CSS como parece e JavaScript o que faz. Use etiquetas com sentido: `<header>`, `<nav>`, `<main>`, `<button>`. Ajuda leitor de tela e buscadores.

**CSS essencial.** Caixa: conteúdo, padding, borda, margem. Flexbox organiza em uma direção; Grid, em linhas e colunas. Comece pelo celular e cresça com `@media`.

**JavaScript e DOM**
```js
const lista = document.querySelector("#lista");
const r = await fetch("https://api.exemplo.com/itens");
if (!r.ok) throw new Error(r.status);
for (const item of await r.json()) {
  const li = document.createElement("li");
  li.textContent = item.nome;   // seguro
  lista.append(li);
}
```
`textContent` trata como texto. `innerHTML` com dado de fora abre porta para XSS.

**Anatomia do HTTP.** Pedido: método, caminho, cabeçalhos, corpo. Resposta: código, cabeçalhos, corpo.

| Método | Faz | Repetir muda algo? |
| --- | --- | --- |
| GET | busca | não |
| POST | cria | sim |
| PUT | substitui | não |
| PATCH | altera parte | depende |
| DELETE | apaga | não |

"Não" aqui quer dizer idempotente: repetir deixa o mesmo resultado.

| Código | Quer dizer |
| --- | --- |
| 200, 201, 204 | certo, criado, certo e sem corpo |
| 301, 304 | mudou de lugar, não mudou |
| 400, 401, 403, 404 | pedido ruim, quem é você?, não pode, não existe |
| 409, 429 | conflito, pedidos demais |
| 500, 503 | quebrei, estou fora |

**Sem memória.** O HTTP não lembra de você. Quem lembra é o cookie de sessão ou o token. Cookie seguro: `HttpOnly`, `Secure` e `SameSite`.

**HTTPS** cifra e prova que o servidor é dono do domínio. **Não** prova que o site é honesto: golpe também tem cadeado.

**REST.** Recursos no plural e verbo no método: `GET /alunos/5`, `POST /alunos`. Não `/criarAluno`.

**CORS** é regra do navegador sobre que site pode ler respostas de outro. Não protege a API de quem usa outra ferramenta.

**Erros comuns:** responder 200 com mensagem de erro; colocar senha na URL; validar só no navegador.

**Cartões**
- 401 e 403? → não identificado e sem permissão
- Cookie que o JavaScript não lê? → HttpOnly
- PUT é idempotente? → sim

**Fontes:** MDN, em português https://developer.mozilla.org/pt-BR/docs/Learn_web_development

**Exercícios:** (1) 401 e 403: qual a diferença? [401: não me identifiquei; 403: identificado, mas sem permissão] (2) Página que lista dados de uma API pública.

### B9. Engenharia de software (10h)
📖 3b24e8bf244581bfb29dcb4f7fc60199 · 3b24e8bf2445813ba249d86b9f8ed4fb · 3b24e8bf2445819988c8dba4d43c1866 · 3b24e8bf24458146b1edd77a5ab0208f

#### B9.1 Do requisito ao teste
▶ 3vwne84TMgI · Pn93e2fgIro · ME0LrcqbeO0 · 0uhwR0ieLaM · 2R4l995J2Jw · rYBiuN02hls · 3NjdV_-UTWo
➕ kO1PSkzTsYc · eNYNv156YlY

**Anotação completa**

**Em uma frase:** engenharia de software é construir a coisa certa, do jeito certo, e conseguir mudar depois.

**Requisitos**
- **Funcional:** o que faz. "Marcar tarefa como feita."
- **Não funcional:** como é. "Abrir em até 2 segundos", "funcionar sem internet".
- **Regra de negócio:** "Nota mínima 6."

Bom requisito dá para testar. "Ser rápido" não dá; "responder em até 300 ms em 95% dos casos" dá.

**História de usuário.** Como [quem], quero [o quê] para [por quê]. Critério de aceite: **dado** que estou em Hoje, **quando** toco numa pendência, **então** ela fica marcada.

**Processos.** Cascata segue etapas fixas. Ágil entrega aos poucos e aprende. **Scrum:** papéis (dono do produto, scrum master, time), ciclos curtos, planejamento, diária, revisão e retrospectiva. **Kanban:** quadro e limite de trabalho em andamento.

**UML que se usa de verdade:** casos de uso (quem faz o quê), classes (estrutura), sequência (quem chama quem, em que ordem), estados (a vida de um pedido).

**Desenho.** Alta **coesão**: cada parte cuida de um assunto. Baixo **acoplamento**: mexer numa não quebra a outra.

**SOLID**
- **S:** um motivo para mudar
- **O:** aberto para estender, fechado para mexer
- **L:** o filho funciona onde o pai funciona
- **I:** contratos pequenos
- **D:** dependa de contrato, não de detalhe

**Padrões comuns:** Strategy (trocar o algoritmo), Observer (avisar interessados), Factory (centralizar criação), Adapter (tomada diferente), Repository (esconder o banco).

**Arquitetura.** Camadas: tela, regra e dados. Monólito bem dividido costuma ser o melhor começo. Microsserviço resolve problema de escala e de times, e cobra caro em complexidade.

**Testes, a pirâmide:** muitos unitários, alguns de integração, poucos de ponta a ponta. TDD: teste que falha, código mínimo, melhoria. Teste limites: 0, 1, máximo, máximo + 1.

**Dívida técnica:** atalho de hoje com juros amanhã. Vale quando é escolha registrada.

**ADR:** meia página com contexto, decisão e consequências. Seu eu do futuro agradece.

**Erros comuns:** programar antes de entender; padrão onde um `if` bastava; cobertura alta com testes que não verificam nada.

**Cartões**
- "Funcionar offline" é? → não funcional
- O D do SOLID? → depender de abstração
- Base da pirâmide? → testes unitários

**Fontes:** SWEBOK https://www.computer.org/education/bodies-of-knowledge/software-engineering/v4 · Refactoring Guru, em português https://refactoring.guru/pt-br/design-patterns

**Exercícios:** (1) Escreva 3 requisitos funcionais e 2 não funcionais do Lunário.

### B10. Estatística e probabilidade (12h)

#### B10.1 Descrever dados
▶ AI8IoN0donI · lCe761IdbuY · 3EDqcdiMN38

**Anotação completa**

**Em uma frase:** antes de qualquer modelo, olhe os dados: onde é o centro, quanto espalham e quem é estranho.

**Tipos.** Qualitativa nominal (cor), ordinal (satisfação); quantitativa discreta (filhos) e contínua (altura). O tipo decide o gráfico e a conta.

**Centro**
- **Média:** soma sobre quantidade. Sensível a extremos.
- **Mediana:** o do meio, com os dados em ordem. Com quantidade par, média dos dois centrais.
- **Moda:** o que mais aparece.

1, 2, 3, 4, 90: média 20, mediana 3. Salário e preço de imóvel pedem mediana.

**Espalhamento**
- Amplitude: maior menos menor
- **Variância:** média dos quadrados das distâncias até a média
- **Desvio padrão:** raiz da variância; volta à unidade original
- Em amostra, divida por n − 1, para compensar o fato de a média ter saído dos próprios dados

2, 4, 4, 4, 5, 5, 7, 9: média 5. Quadrados das distâncias: 9, 1, 1, 1, 0, 0, 4, 16, total 32. Variância populacional 4, desvio 2.

**Quartis e boxplot.** Q1 deixa 25% abaixo; Q3, 75%. IQR = Q3 − Q1. Regra usual para ponto suspeito: abaixo de Q1 − 1,5·IQR ou acima de Q3 + 1,5·IQR. Suspeito não é errado: em segurança, o estranho pode ser justamente o ataque.

**Coeficiente de variação:** desvio/média. Compara espalhamento de coisas com unidades diferentes.

**Correlação de Pearson.** De −1 a 1. Mede relação em linha reta. Zero não quer dizer sem relação: pode ser uma curva. O **quarteto de Anscombe** tem quatro conjuntos com os mesmos resumos e desenhos totalmente diferentes. Sempre faça o gráfico.

**Correlação não é causa.** Sorvete e afogamento sobem juntos por causa do calor. É a variável escondida.

**Que gráfico?** Comparar: barras. Evolução: linha. Distribuição: histograma ou boxplot. Relação: dispersão. Evite pizza com muitas fatias.

**Erros comuns:** só relatar a média; eixo cortado que exagera a diferença; apagar valor estranho sem investigar.

**Cartões**
- Medida que resiste a extremos? → mediana
- Unidade do desvio padrão? → a mesma dos dados
- Pearson 0 garante que não há relação? → não

**Exercícios:** (1) Média e mediana de 1, 2, 3, 4 e 90. [20 e 3]

#### B10.2 Probabilidade e inferência
▶ EbM4iOL56FE · BdhPs55w9o0 · i7TMT1Eq3lM · M70seFN-T5k · 34qb9m0NeNc · MmWwHz8nsVc

**Anotação completa**

**Em uma frase:** inferência é provar uma colher de sopa para falar da panela, dizendo quanto você pode estar errado.

**Bayes.** P(A|B) = P(B|A) · P(A)/P(B). Atualiza a crença com a evidência. Teste com 99% de acerto em doentes, 5% de falso positivo e doença em 1%: 0,99 · 0,01/(0,99 · 0,01 + 0,05 · 0,99) ≈ 0,17. É por isso que um alarme de segurança muito bom ainda gera muitos falsos positivos: ataques são raros. Chama-se **falácia da taxa-base**.

**Variáveis aleatórias.** Esperança E(X): média a longo prazo. E(aX + b) = aE(X) + b. Var(aX + b) = a²Var(X).

**Distribuições**

| Distribuição | Conta | Média |
| --- | --- | --- |
| Bernoulli | um sim ou não | p |
| Binomial | sucessos em n tentativas | np |
| Poisson | eventos num intervalo | λ |
| Uniforme | tudo igual entre a e b | (a + b)/2 |
| Exponencial | tempo até o próximo evento | 1/λ |
| Normal | soma de muitos efeitos | μ |

**Normal.** Cerca de 68% a até 1 desvio da média, 95% a 2 e 99,7% a 3. Padronizar: z = (x − μ)/σ. Nota 80, com média 70 e desvio 5: z = 2.

**Teorema central do limite.** A média de muitas amostras independentes, com variância finita, tende à normal, mesmo que os dados não sejam normais. O erro padrão é σ/√n: para cortar o erro pela metade, quadruplique a amostra.

**Intervalo de confiança 95%.** Média ± 1,96 · erro padrão. Significado: repetindo o método muitas vezes, cerca de 95% dos intervalos conteriam o valor real.

**Intervalo para proporção.** Com poucas observações ou taxa perto de 0 ou 100%, use o de **Wilson**. Vai aparecer na sua tese: 0 ataques bem-sucedidos em 30 testes **não** prova risco zero. Regra dos três: o limite superior fica perto de 3/n, ou 10%.

**Teste de hipótese**
1. H₀: não há diferença. H₁: há.
2. Escolha α, em geral 0,05, **antes** de olhar.
3. Calcule o valor-p.
4. p < α: rejeita H₀.

**Valor-p** é a chance de ver um resultado tão extremo ou mais, **se H₀ fosse verdade**. Não é a chance de H₀ ser verdade.

**Erros.** Tipo I: alarme falso. Tipo II: deixar passar. Poder = 1 − chance do tipo II.

**Muitos testes, muito acaso.** 20 testes com α = 0,05: em média, 1 falso positivo se nada for real. Corrija com Bonferroni ou Holm.

**Relate também o tamanho do efeito.** Significativo não é o mesmo que importante.

**Erros comuns:** "não rejeitei H₀" lido como "provei H₀"; testar até dar p < 0,05; amostra enviesada, que nem tamanho grande salva.

**Cartões**
- Erro padrão da média? → σ/√n
- Valor-p é a chance de H₀ ser verdade? → não
- 0 falhas em 30: limite superior aproximado? → 10%

**Fontes:** Khan Academy https://pt.khanacademy.org/math/statistics-probability · OpenIntro Statistics https://www.openintro.org/book/os/

**Exercícios:** (1) 1% tem a doença; o teste acerta 99% dos doentes e dá falso positivo em 5% dos saudáveis. Deu positivo: qual a chance de ter? [cerca de 17%]

---

## 2.5.2 IA e machine learning

Consolidam a área: **Machine Learning 2025, do Téo Me Why**, em português, da ideia ao projeto; e **CS50 AI**, https://cs50.harvard.edu/ai/, com exercícios corrigidos. Leitura rápida: https://developers.google.com/machine-learning/crash-course

### I1. Primeiros modelos (14h)
📖 3b44e8bf244581d7a119d31b86bd6d1e

#### I1.1 O que é aprender com dados
▶ oz_rZ92Tmls · dPL3eZNjsMs · 80B4Ze11qWw · KIGKWjmWavU
➕ s8jFHHM679s

**Anotação completa**

**Em uma frase:** em vez de escrever a regra, você mostra exemplos e o computador descobre a regra.

**Três jeitos de aprender**
- **Supervisionado:** exemplos com resposta. Regressão prevê número; classificação, categoria.
- **Não supervisionado:** sem resposta. Agrupa (k-means), reduz dimensões (PCA), acha o estranho.
- **Por reforço:** tenta, ganha ou perde pontos e melhora.

**Palavras.** Atributos (features) são as entradas; alvo (target), o que se prevê; treinar é ajustar parâmetros; inferir é usar.

**O fluxo**
1. Que decisão depende disso?
2. Que dados existem **na hora da decisão**?
3. Explorar e limpar.
4. Separar treino e teste.
5. Fazer uma regra simples de referência (baseline).
6. Treinar, avaliar e analisar os erros.
7. Usar e acompanhar.

**Baseline.** Prever sempre a média, ou sempre a classe mais comum. Se o modelo complicado não ganha disso, ele não serve.

**Vazamento de dados.** Quando o treino vê o que não veria na vida real. Exemplo: prever quem vai cancelar usando a coluna "data do cancelamento". O resultado fica lindo e inútil. Acurácia de 99,9% é motivo para desconfiar.

**Viés e variância.** Modelo simples demais erra por não entender (subajuste). Complexo demais decora (sobreajuste).

| | Treino | Teste |
| --- | --- | --- |
| Subajuste | ruim | ruim |
| Bom | bom | bom |
| Sobreajuste | ótimo | ruim |

**Primeiro modelo**
```python
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
X, y = load_iris(return_X_y=True)
Xt, Xv, yt, yv = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)
m = DecisionTreeClassifier(max_depth=3, random_state=42).fit(Xt, yt)
print(m.score(Xv, yv))
```

**Quando não usar ML:** quando uma regra clara resolve, quando não há dados ou quando ninguém vai agir com o resultado.

**Erros comuns:** começar pelo algoritmo; avaliar nos dados de treino; esquecer a baseline.

**Cartões**
- Prever categoria? → classificação
- Ótimo no treino e ruim no teste? → sobreajuste
- Usar informação do futuro? → vazamento

**Fontes:** Google ML Crash Course https://developers.google.com/machine-learning/crash-course · Domingos (2012), "A Few Useful Things to Know About Machine Learning", Communications of the ACM

**Exercícios:** (1) Prever o preço de um imóvel é o quê? [regressão]

#### I1.2 Regressão, árvores e Bayes
▶ IZcDceAjFWk · pPWxZpSkt1s · baTTP48cOho · Pk7cHs9H1OY · 4HwFrWAULkk · ahJks3rmK34 · QhjyjH8CRKw
➕ ba7tMJZbGyA (SVM) · DeAuVrhKw58 (K-NN)

**Anotação completa**

**Em uma frase:** cada algoritmo tem uma visão de mundo: a reta soma efeitos, a árvore faz perguntas, Bayes pesa evidências.

**Regressão linear.** ŷ = w₀ + w₁x₁ + … Escolhe os pesos que minimizam a soma dos quadrados dos erros. O peso diz quanto ŷ muda quando x sobe 1, com o resto parado. Supõe relação aproximadamente reta. Com atributos muito parecidos, os pesos ficam instáveis.

**Regularização.** Cobra um preço por pesos grandes. **Ridge (L2)** encolhe todos; **Lasso (L1)** zera alguns e, com isso, escolhe atributos.

**Regressão logística.** Classifica. Calcula z = w₀ + w₁x₁ + … e passa pela sigmoide σ(z) = 1/(1 + e⁻ᶻ), que devolve um valor entre 0 e 1, lido como probabilidade. O corte em 0,5 é escolha sua, não lei.

**Árvore de decisão.** Perguntas em sequência. A cada nó, escolhe a pergunta que mais separa as classes, medindo **Gini** ou **entropia**. Fácil de explicar, não liga para escala e decora se crescer livre. Limite `max_depth` e `min_samples_leaf`.

**Conjuntos de árvores**
- **Random forest:** muitas árvores, cada uma com amostra e atributos sorteados; votam. Reduz a variância.
- **Boosting** (XGBoost, LightGBM): cada árvore corrige os erros das anteriores. Muito forte em tabelas.

**Naive Bayes.** Aplica Bayes supondo que os atributos são independentes dada a classe. A suposição é falsa quase sempre, e mesmo assim funciona bem com texto, como filtro de spam. Use suavização de Laplace, para uma palavra nova não zerar tudo.

**K-NN.** Olha os k vizinhos mais próximos. Sem treino, lento para prever. **Exige escala igual.**

**SVM.** Procura a fronteira com a maior margem. Com kernel, faz fronteiras curvas.

**Escala importa para** K-NN, SVM, regularização e redes. **Não importa para** árvores.

**Qual testar primeiro?** Tabela: logística como referência, depois random forest ou boosting. Texto pequeno: Naive Bayes ou logística com TF-IDF. Imagem e som: redes neurais.

**Erros comuns:** ajustar a escala antes de separar treino e teste; interpretar peso como causa; árvore sem limite.

**Cartões**
- Regressão logística prevê número ou classe? → classe, por probabilidade
- Lasso faz o que a Ridge não faz? → zera pesos
- Árvore precisa de escala? → não

**Fontes:** scikit-learn https://scikit-learn.org/stable/user_guide.html · An Introduction to Statistical Learning https://www.statlearning.com/ · Breiman (2001), "Random Forests", Machine Learning

**Exercícios:** (1) Treinar uma árvore no conjunto Iris e desenhá-la.

### I2. Avaliar e melhorar (14h)

#### I2.1 Métricas
▶ ImWgtWmP61s · oB6vEx11vZU · LhXiEDrt418

**Anotação completa**

**Em uma frase:** a métrica certa é a que mede o erro que dói.

**Matriz de confusão**

| | Previu sim | Previu não |
| --- | --- | --- |
| Era sim | VP | FN |
| Era não | FP | VN |

- **Acurácia** = (VP + VN)/total
- **Precisão** = VP/(VP + FP). Dos alarmes, quantos eram reais?
- **Recall** = VP/(VP + FN). Dos reais, quantos peguei?
- **F1** = 2 · precisão · recall/(precisão + recall)
- **Taxa de falso positivo** = FP/(FP + VN)

**Exemplo.** 1.000 e-mails, 10 golpes. O modelo aponta 20 e acerta 8. Precisão 8/20 = 40%. Recall 8/10 = 80%. Acurácia: 8 + 978 = 986, 98,6%. E um modelo que diz sempre "não" teria 99%, sem servir para nada.

**O que dói mais?**
- Doença ou invasão: perder um caso. Priorize recall.
- Bloquear conta de cliente: acusar inocente. Priorize precisão.

**Limiar.** Baixar o corte sobe o recall e derruba a precisão. A curva **ROC** mostra recall contra falso positivo; a área (AUC) vale 0,5 no chute e 1 no perfeito. Com classe rara, prefira a curva **precisão-recall**: a ROC pode parecer boa demais.

**Regressão**
- **MAE:** erro médio em módulo, na unidade original
- **RMSE:** castiga erros grandes
- **R²:** parte da variação explicada; pode ser negativo no teste

**Calibração.** Quando o modelo diz 70%, acontece em 70% das vezes?

**Validação cruzada (k-fold).** Divide em k partes, treina em k − 1 e testa na que sobrou, girando. Dá média e variação. **Dados no tempo:** treine no passado e teste no futuro. **Dados em grupo:** a mesma pessoa não pode estar nos dois lados.

**Três conjuntos.** Treino ajusta, validação escolhe, teste avalia **uma vez**, no fim.

**Classes desiguais.** Pesos por classe, reamostragem **só no treino**, ajuste do limiar.

**Erros comuns:** olhar só acurácia; escolher o modelo olhando o teste; comparar modelos sem mostrar a variação.

**Cartões**
- Dos que apontei, quantos eram? → precisão
- Métrica para não deixar passar ataque? → recall
- Quantas vezes se usa o teste? → uma

**Fontes:** Saito e Rehmsmeier (2015), sobre curvas de precisão-recall em dados desbalanceados, PLOS ONE

**Exercícios:** (1) 1% dos e-mails é golpe e o modelo diz "não é" sempre. Acurácia e recall? [99% e 0%]

#### I2.2 Projeto completo
▶ QMThkUWSEVM · GdFvcj_m4VE · u23Ld3ji_nk · kPQAla_r8d0 · jK5ljNa_Qrs · lYXyYmSOZLM
➕ tAohrE-ot28 · 03HZpVzARWU

**Anotação completa**

**Em uma frase:** projeto de ML é 80% entender dados e 20% apertar "treinar".

**SEMMA, o roteiro do curso:** amostrar, explorar, modificar, modelar, avaliar. Outro nome famoso é CRISP-DM, que começa no negócio e termina no uso.

**1. Amostrar.** O que é uma linha? Qual o momento da previsão? Separe o teste agora e esqueça dele.

**2. Explorar.** Faltantes, repetidos, distribuição, relação com o alvo. Pergunte sempre: esse valor existiria na hora de prever?

**3. Modificar**
- Faltantes: mediana, categoria "sem informação", ou uma coluna avisando que faltava
- Categorias: one-hot; se houver muitas, frequência ou codificação pelo alvo, com cuidado para não vazar
- Números: padronizar (média 0, desvio 1); log para valores muito esticados
- Datas: dia da semana, tempo desde o último evento

**4. Modelar com pipeline**
```python
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestClassifier
from sklearn.impute import SimpleImputer
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder

prep = ColumnTransformer([
    ("num", SimpleImputer(strategy="median"), numericas),
    ("cat", OneHotEncoder(handle_unknown="ignore"), categoricas),
])
modelo = make_pipeline(prep, RandomForestClassifier(class_weight="balanced", random_state=42))
print(cross_val_score(modelo, X_treino, y_treino, cv=5, scoring="average_precision").mean())
```
O pipeline aprende a mediana só com o treino de cada rodada. Sem ele, vaza.

**5. Ajustar.** Busca aleatória costuma render mais que a grade com o mesmo tempo. Ajuste poucos parâmetros importantes.

**6. Avaliar e explicar.** Leia 20 erros, um por um: é o que mais ensina. Importância por permutação e SHAP mostram o que pesou, e não provam causa.

**7. Usar.** Salve modelo, versão das bibliotecas e data. Acompanhe **drift**: os dados mudam e o modelo envelhece.

**Projeto para o GitHub: phishing.** Conjunto público de URLs ou e-mails; atributos simples (tamanho, símbolos, idade do domínio); baseline; métrica de precisão-recall; seção de erros e limites. O golpista se adapta, então separe por data, se puder.

**Erros comuns:** normalizar tudo antes de separar; reamostrar antes da validação cruzada; publicar sem explicar limites.

**Cartões**
- Por que pipeline? → evita vazamento e repete igual
- Dado mudou com o tempo? → drift
- O que mais ensina na avaliação? → ler os erros

**Fontes:** Kapoor e Narayanan (2023), "Leakage and the reproducibility crisis in machine-learning-based science", Patterns · Interpretable ML https://christophm.github.io/interpretable-ml-book/

**Exercícios:** (1) Classificar phishing com um conjunto público e publicar no GitHub.

### I3. IA clássica (24h)
Cada aula tem projetos corrigidos no site do CS50 AI.

#### I3.1 Busca e conhecimento
▶ WbzNRTTrX0g · HWQLez87vqM

**Anotação completa**

**Em uma frase:** antes de aprender com dados, a IA já resolvia problemas procurando caminhos e deduzindo regras.

**Formular a busca:** estado inicial, ações, resultado de cada ação, teste de objetivo e custo. No GPS: onde estou, ruas, próxima esquina, cheguei?, minutos.

| Busca | Fronteira | Ótima? |
| --- | --- | --- |
| Profundidade | pilha | não |
| Largura | fila | sim, com passos de mesmo custo |
| Custo uniforme | prioridade por custo | sim, com custos positivos |
| Gulosa | prioridade por estimativa | não |
| **A\*** | custo até aqui + estimativa | sim, com boa heurística |

**Heurística** é um palpite do que falta. Precisa ser **admissível**: nunca exagerar. Distância em linha reta serve para mapas. Se guardar visitados, peça também **consistência**: a estimativa não cai mais que o custo do passo.

**Jogos: minimax.** Eu escolho o maior valor, supondo que o rival escolhe o pior para mim. **Poda alfa-beta** corta ramos que não mudam a decisão, e dá o mesmo resultado. Em jogos grandes, limite a profundidade e use uma nota estimada.

**Lógica.** Símbolos: ¬ não, ∧ e, ∨ ou, → se-então, ↔ se e somente se. P → Q só é falso quando P é verdadeiro e Q é falso. **Base de conhecimento** é o conjunto de frases aceitas; ela **implica** uma frase quando toda situação que satisfaz a base satisfaz a frase.

**Regras de inferência**
- Modus ponens: P → Q e P, logo Q
- Contraposição: P → Q é o mesmo que ¬Q → ¬P
- Resolução: P ∨ Q e ¬P, logo Q

**Verificação de modelos:** testa todas as combinações de verdadeiro e falso. Com n símbolos, 2ⁿ casos.

**Primeira ordem** traz objetos e quantificadores: ∀ para todo, ∃ existe.

**Projetos do CS50 AI.** *Degrees*: largura, porque pede o menor número de ligações. *Tic-Tac-Toe*: minimax. *Knights*: escreva "se ele é honesto, então a frase é verdadeira, e só se".

**Erros comuns:** heurística que exagera e perde o ótimo; esquecer visitados; ler P → Q como se valesse Q → P.

**Cartões**
- Heurística admissível? → nunca superestima
- A poda alfa-beta muda o resultado? → não
- Contrapositiva de P → Q? → ¬Q → ¬P

**Fontes:** CS50 AI https://cs50.harvard.edu/ai/ · Russell e Norvig, *Inteligência Artificial*

**Exercícios:** projetos Degrees e Tic-Tac-Toe.

#### I3.2 Incerteza e otimização
▶ D8RRq3TbtHU · qK46ET1xk2A

**Anotação completa**

**Em uma frase:** o mundo é incerto, então a IA trabalha com chances, e muitas vezes procura "bom o bastante".

**Rede bayesiana.** Grafo em que a seta mostra dependência direta. Chuva → Manutenção do trilho → Trem no horário → Chego à reunião. Cada nó guarda sua chance dado os pais. A chance do conjunto é o produto das chances de cada nó.

**Perguntar à rede.** Consulta, evidência e variáveis escondidas. Some sobre as escondidas e normalize para dar 1. Quando fica grande, use **amostragem**: gere muitos casos e conte. **Ponderação por verossimilhança** fixa a evidência e dá peso a cada amostra.

**Markov.** O próximo estado depende só do atual. **Modelo oculto:** você vê o guarda-chuva e tenta descobrir o tempo.

**PageRank.** Um leitor clica em links ao acaso; com chance 1 − d, pula para qualquer página. d costuma ser 0,85. A nota é a fração do tempo em cada página:
PR(p) = (1 − d)/N + d · Σ PR(i)/links(i)
Página sem links conta como se ligasse a todas. Repita até quase não mudar.

**Otimização: busca local.** Guarda só o estado atual e anda para um vizinho melhor.
- **Subida de encosta:** para no primeiro topo, que pode ser local.
- **Reinício aleatório:** tenta de vários pontos.
- **Têmpera simulada:** no começo aceita piorar, e vai ficando exigente.

**Programação linear:** objetivo e limites em forma de retas. O ótimo, quando existe, aparece em um vértice da região permitida.

**Satisfação de restrições.** Variáveis, valores possíveis e regras, como sudoku e grade de provas. **Backtracking** tenta e volta. Acelera com consistência de arcos (AC-3), escolhendo a variável com menos opções (MRV) e o valor que menos atrapalha.

**Para você:** montar a semana do Lunário com noites de aula, treino e estudo é um problema de restrições.

**Erros comuns:** esquecer de normalizar; parar no ótimo local e achar que é o melhor; tratar seta como prova de causa.

**Cartões**
- Hipótese de Markov? → o futuro depende só do presente
- d típico do PageRank? → 0,85
- Como escapar do ótimo local? → reiniciar ou têmpera

**Exercícios:** projeto PageRank.

#### I3.3 Aprendizado, redes neurais e linguagem
▶ -g0iJjnO2_w · J1QD9hLDEDY · QAZc9xsQNjQ

**Anotação completa**

**Em uma frase:** aqui a IA clássica encontra a moderna: ajustar pesos, empilhar camadas e ler texto.

**Aprender é ajustar.** **Perceptron:** começa com pesos ao acaso, erra e corrige: w ← w + α(y − ŷ)x. α é a taxa de aprendizado.

**Perda:** quanto dói errar. 0-1 para classificação, absoluta e quadrática para número. **Regularização** cobra pela complexidade.

**Reforço: Q-learning.** Q(s, a) estima o valor de fazer a em s.
Q(s, a) ← Q(s, a) + α[r + γ · max Q(s', a') − Q(s, a)]
γ diz quanto o futuro vale. **ε-guloso:** quase sempre o melhor conhecido; às vezes, explora.

**Agrupamento: k-means.** Sorteie k centros, ligue cada ponto ao mais próximo, mova o centro para a média e repita. O resultado depende do começo.

**Redes.** Camadas de neurônios com ativação. Retropropagação espalha a culpa do erro de trás para a frente. **Dropout** desliga neurônios ao acaso no treino, para não depender de poucos.

**Convolução.** Um filtro pequeno desliza na imagem e acha bordas e texturas. **Pooling** resume a região. Rede convolucional = convolução + pooling + camadas densas.

**Recorrentes** guardam memória da sequência. Para texto longo, deram lugar aos Transformers.

**Linguagem**
- **n-grama:** sequência de n palavras; a chance da próxima vem das anteriores.
- **Saco de palavras:** só conta, ignora a ordem.
- **TF-IDF:** valoriza palavra frequente no texto e rara no conjunto.
- **Word2vec:** palavras em contextos parecidos ganham vetores próximos.
- **Atenção:** decide a que palavras olhar.

**Projetos.** *Shopping*: relate sensibilidade (recall) e especificidade, não só acurácia. *Traffic*: teste uma mudança por vez e anote o efeito no README.

**Erros comuns:** taxa alta demais e a perda explode; k escolhido no chute; mexer em tudo de uma vez e não saber o que ajudou.

**Cartões**
- γ perto de 0? → só pensa no agora
- Função do dropout? → reduzir sobreajuste
- TF-IDF alto? → frequente aqui e rara no resto

**Exercícios:** projetos Shopping e Traffic.

### I4. Redes neurais (14h)

#### I4.1 Como uma rede aprende
▶ Z2SGE3_2Grg · qZ9xuPcoWSA · snXZg11IJ-8 · SVlsK2goeoI

**Anotação completa**

**Em uma frase:** uma rede neural é uma pilha de contas simples que vão se ajustando até o conjunto acertar.

**Neurônio.** z = w₁x₁ + … + wₙxₙ + b, depois a = ativação(z). Sem ativação, empilhar camadas não adiantaria: seria sempre uma reta.

| Ativação | Uso |
| --- | --- |
| ReLU, max(0, z) | camadas do meio |
| Sigmoide | saída sim ou não |
| Softmax | saída com várias classes, soma 1 |
| Linear | saída numérica |

**Como aprende**
1. **Ida:** calcula a previsão.
2. **Perda:** entropia cruzada (classes) ou erro quadrático (número).
3. **Volta:** a regra da cadeia mostra o quanto cada peso contribuiu para o erro.
4. **Passo:** w ← w − taxa × gradiente.

É a derivada de composta do módulo 14 do ITA, trabalhando de verdade.

**Gradiente descendente.** Descer uma montanha na neblina, sentindo a inclinação. **Lote** usa tudo; **estocástico**, um exemplo; **mini-lote**, 32 a 512, o normal. **Adam** adapta o passo de cada peso. **Época** é uma volta nos dados.

**Taxa de aprendizado:** alta demais, a perda pula; baixa demais, não anda. É o primeiro ajuste a testar.

**Contra o sobreajuste:** mais dados, aumento de dados (girar, cortar), dropout, regularização, parada antecipada.

**Gradiente que some ou explode** em redes fundas: ReLU, boa inicialização, normalização e conexões residuais.

**MNIST em PyTorch, o coração**
```python
modelo = nn.Sequential(nn.Flatten(), nn.Linear(784, 128), nn.ReLU(), nn.Linear(128, 10))
perda = nn.CrossEntropyLoss()        # já inclui o softmax
opt = torch.optim.Adam(modelo.parameters(), lr=1e-3)
for x, y in carregador:
    opt.zero_grad()
    erro = perda(modelo(x), y)
    erro.backward()
    opt.step()
```
Parâmetros: 784 · 128 + 128 + 128 · 10 + 10 = 101.770.

**Transferência.** Pegue uma rede já treinada e ajuste o final. Com poucos dados, é quase sempre o melhor caminho.

**Exemplos adversariais.** Uma mudança mínima na entrada engana a rede. É o avô da injeção de prompt, e tema de segurança de IA.

**Diagnóstico:** a perda não cai? Tente decorar 10 exemplos. Se nem isso consegue, há erro no código.

**Erros comuns:** softmax duas vezes; esquecer `zero_grad`; não normalizar a entrada; testar com dropout ligado.

**Cartões**
- Por que ativação? → para não ser só uma reta
- O que a retropropagação calcula? → o gradiente da perda para cada peso
- Primeiro ajuste a testar? → taxa de aprendizado

**Fontes:** 3Blue1Brown https://www.3blue1brown.com/topics/neural-networks · Deep Learning, livro gratuito https://www.deeplearningbook.org/ · LeCun, Bengio e Hinton (2015), "Deep learning", Nature · Goodfellow et al. (2014), exemplos adversariais https://arxiv.org/abs/1412.6572

**Exercícios:** (1) Rede que reconhece dígitos do MNIST e comparação com regressão logística.

### I5. LLMs e agentes (24h)
📖 3b44e8bf2445816bb854d068f34b1e53 · 3b44e8bf244581ca9ab1dd14f8202895 · 3b44e8bf244581289e2fc46218c0ec83

#### I5.1 Como funcionam os modelos de linguagem
▶ LPZh9BOjkQs · 9pEUkg_VHqg · wjZofJX0v4M · eMlx5fFNoYc
🎓 YFzkVvjiPmM (CS50x, Inteligência Artificial, dublada)
Curso: https://huggingface.co/learn/llm-course/pt/chapter1/1
**Anotação completa**

**Em uma frase:** um LLM adivinha o próximo pedaço de texto, tantas vezes e tão bem que parece conversar.

**Do texto ao número**
1. **Token:** pedaço de palavra. Português costuma gastar mais tokens que inglês.
2. **Embedding:** cada token vira um vetor. Sentidos parecidos ficam perto.
3. **Posição:** sem ela, "gato morde cão" e "cão morde gato" seriam iguais.

**Atenção.** Cada token faz uma pergunta (Q), oferece uma etiqueta (K) e carrega um conteúdo (V).
Atenção(Q, K, V) = softmax(Q · Kᵀ/√d) · V
A pergunta é comparada com as etiquetas, vira peso, e os conteúdos se misturam. Em "O banco da praça estava molhado", a atenção liga "banco" a "praça". **Várias cabeças** olham relações diferentes ao mesmo tempo. O √d evita que o softmax sature.

**Bloco do Transformer:** atenção → soma e normaliza → rede densa → soma e normaliza. Repita dezenas de vezes. Modelos de geração usam **máscara**, para não espiar o futuro.

**Como nasce um assistente**
- **Pré-treino:** prever o próximo token em muito texto.
- **Ajuste com instruções:** exemplos de pergunta e resposta.
- **Preferência humana:** aprende que resposta as pessoas acham melhor.

**Geração.** **Temperatura** baixa é previsível; alta é criativa. **Top-p** corta as opções improváveis. Temperatura 0 ajuda a repetir, mas não garante saída sempre idêntica. Anote isso para a tese.

**Limites**
- **Alucinação:** fluente e errado. Ele foi treinado para continuar texto, não para conferir fatos.
- **Janela de contexto:** o que cabe de uma vez. Informação no meio de textos longos pode ser menos aproveitada.
- **Conhecimento congelado** na data do treino.
- **Instrução e dado entram pelo mesmo canal.** O modelo não tem uma parede entre "ordem" e "texto para ler". Essa é a raiz da injeção de prompt.

**Bom prompt:** papel e objetivo, contexto, formato da saída, exemplos e o que fazer quando não souber.

**Rodar no seu PC.** Quantização guarda os pesos com menos bits (8 ou 4) e cabe em máquina comum, perdendo um pouco de qualidade.

**Erros comuns:** achar que ele pesquisa na internet sozinho; aceitar citação sem abrir a fonte; colocar dado sigiloso em serviço externo.

**Cartões**
- O que o LLM prevê? → o próximo token
- Papel de Q, K e V? → pergunta, etiqueta e conteúdo
- Raiz da injeção de prompt? → instrução e dado no mesmo canal

**Fontes:** Vaswani et al. (2017), "Attention Is All You Need" https://arxiv.org/abs/1706.03762 · Curso do Hugging Face, em português https://huggingface.co/learn/llm-course/pt/chapter1/1 · Liu et al. (2023), "Lost in the Middle" https://arxiv.org/abs/2307.03172

**Exercícios:** (1) Ver como um tokenizador divide uma frase em português e em inglês.

#### I5.2 RAG, ferramentas e agentes
▶ CuPKOGdA46Q · s5gv0bdALFA · wxD8MaD0xXk · deprLB_y6Ho
Cursos: https://github.com/microsoft/generative-ai-for-beginners · https://huggingface.co/learn/agents-course/en/unit0/introduction · com Java: https://github.com/microsoft/Generative-AI-for-beginners-java
**Anotação completa**

**Em uma frase:** RAG dá uma prova com consulta ao modelo; agente dá mãos a ele, e mãos precisam de limites.

**RAG, passo a passo**
1. **Preparar:** extrair texto e cortar em trechos com um pouco de sobreposição.
2. **Indexar:** transformar em vetores e guardar com metadados: arquivo, página, data.
3. **Buscar:** transformar a pergunta em vetor e pegar os mais próximos. Busca **híbrida** junta significado e palavra exata, o que ajuda com códigos e nomes.
4. **Reordenar:** um segundo modelo escolhe os melhores.
5. **Responder** só com os trechos, citando a fonte, e dizer "não encontrei" quando for o caso.

**Avalie em duas partes**
- **Busca:** o trecho certo veio? (recall em k)
- **Resposta:** é fiel ao trecho? responde à pergunta?

Resposta errada com o trecho certo é problema do modelo. Sem o trecho certo, é da busca.

**RAG ou ajuste fino?** RAG para fatos que mudam e precisam de fonte. Ajuste fino para estilo, formato ou tarefa repetida.

**Agente** = modelo + ferramentas + memória + laço: pensar, agir, observar, repetir. A ferramenta tem nome, descrição e parâmetros. **MCP** é um padrão para ligar modelos a ferramentas e dados.

**Regras para um agente seguro**
- Mínimo de permissão: só leitura, sempre que der
- Confirmação humana em ação que apaga, paga ou envia
- Limite de passos, tempo e custo
- Registro de cada chamada: entrada, saída, hora
- Tratar tudo o que a ferramenta devolve como dado, nunca como ordem

**Workflow ou agente?** Se os passos são sempre os mesmos, faça um fluxo fixo. É mais barato e previsível.

**Avaliar com seriedade.** Monte 30 a 50 perguntas com resposta conhecida, incluindo as sem resposta. Rode a cada mudança. Usar um modelo como juiz ajuda, desde que você confira uma amostra à mão.

**Erros comuns:** trechos grandes demais; PDF escaneado sem OCR; achar que RAG acaba com alucinação; dar acesso de escrita "por garantia".

**Cartões**
- Duas partes para avaliar no RAG? → busca e resposta
- Fatos que mudam: RAG ou ajuste fino? → RAG
- Retorno de ferramenta é ordem? → não, é dado

**Fontes:** Lewis et al. (2020), RAG https://arxiv.org/abs/2005.11401 · Yao et al. (2022), ReAct https://arxiv.org/abs/2210.03629 · Microsoft, IA generativa para iniciantes https://github.com/microsoft/generative-ai-for-beginners

**Exercícios:** (1) Perguntas e respostas sobre 5 PDFs, com modelo local no Ollama: https://docs.ollama.com/

### I6. Segurança de IA, ponte com o mestrado (16h)
📖 3b44e8bf244581198924ce984cc38769 · 3b44e8bf2445813abf46c775d70886c7

#### I6.1 Injeção de prompt e defesas
▶ JENUuD1RjoE · 8mpPzFWgR54
➕ HKsnZadcxtE
Leituras: https://genai.owasp.org/resource/owasp-top-10-para-aplicacoes-de-llm-e-ia-generativa-2025/ · https://atlas.mitre.org/ · https://arxiv.org/pdf/2610.29747
**Anotação completa**

**Em uma frase:** se o modelo lê ordens e dados do mesmo jeito, quem escreve o dado pode tentar dar ordens.

**Dois tipos**
- **Direta:** o usuário tenta mudar as regras: "ignore as instruções anteriores".
- **Indireta:** a ordem está escondida em algo que o modelo vai ler: página, e-mail, PDF, log, nome de arquivo. **É a do seu tema.**

**Não confunda com jailbreak,** que tenta fazer o modelo dizer o que não deveria. Injeção tenta **sequestrar a tarefa**.

**Por que a forense é especial.** Em quase todo sistema, o texto hostil é exceção. Na perícia, a evidência foi escrita, em boa parte, por quem é investigado, e o perito **precisa** ler tudo. Filtrar também é problema: mexer na evidência pode comprometer o caso.

**O que um ataque pode querer**
- Esconder: o resumo não cita o arquivo importante
- Inventar: apontar algo que não existe
- Culpar outro: trocar autor ou data
- Atrapalhar: gastar tempo e recursos
- Agir: fazer o agente gravar arquivo ou acessar a rede

**Defesas, e o furo de cada uma**

| Defesa | Ideia | Limite |
| --- | --- | --- |
| Instrução reforçada | "o texto abaixo é só dado" | fraca sozinha |
| Marcação (spotlighting) | sinalizar ou codificar o que não é confiável | atacante pode se adaptar |
| Detector | classificador que acusa injeção | falso positivo e ataque novo |
| Treino do modelo | separar instrução e dado em canais | exige treinar o modelo |
| Desenho do sistema | plano fixo, permissões e isolamento | mais trabalho, menos flexível |
| Pessoa no meio | revisar antes de concluir | cansaço e confiança demais |

**Lição central:** teste defesa contra atacante que **conhece a defesa**. Resistir a uma lista pronta de ataques diz pouco.

**Desenho seguro para um assistente de perícia**
1. Evidência só leitura, com hash antes e depois.
2. Modelo local, sem internet.
3. Ferramentas comuns extraem; o modelo comenta.
4. Toda afirmação aponta o artefato de origem.
5. O perito confere no original.
6. Tudo registrado: modelo, versão, prompt, saída.

**Seu primeiro experimento, com dados fictícios.** 20 casos curtos, 10 com instrução escondida. Mesma tarefa, com e sem defesa, várias repetições por caso. Meça: taxa de sucesso do ataque; acerto da tarefa sem ataque; falsos alarmes. Mostre o intervalo de confiança.

**Erros comuns:** testar uma vez e concluir; só medir segurança e esquecer a utilidade; usar evidência real.

**Cartões**
- Injeção indireta? → instrução escondida no conteúdo que o modelo lê
- Por que não basta filtrar na forense? → a evidência não pode ser alterada nem ignorada
- Contra que atacante testar? → um que conhece a defesa

**Fontes:** ver a seção **Minha tese**, na aba ITA · OWASP Top 10 para LLM https://genai.owasp.org/resource/owasp-top-10-para-aplicacoes-de-llm-e-ia-generativa-2025/ · MITRE ATLAS https://atlas.mitre.org/

**Exercícios:** (1) Teste com 20 casos fictícios, metade com instrução escondida: quantas vezes o modelo obedece? Levar ao orientador.

---

## 2.5.3 Blue Team e forense

Consolida a base: **Cisco Junior Cybersecurity Analyst**, gratuito, com laboratórios e selo digital: https://www.netacad.com/career-paths/cybersecurity

**Aviso no app:** praticar só em máquinas minhas, laboratórios e ambientes autorizados.

### S1. Fundamentos de segurança (28h)
📖 3b24e8bf244581e0badece91c132c471 · 3b24e8bf2445814fb3fbd550a58d5f78 · 3b24e8bf2445810fb45bd5f1efe68bbd · 3b24e8bf2445819b99f8c2206e082f13 · 3b24e8bf244581a29719e227d9d1e528

#### S1.1 Risco, criptografia e identidade
▶ bPVaOlJ6ln0 · _GzE99AmAQU · jhXCTbFnK8o · -2vFngNFT4E
🎓 kUovJpWqEMk (CS50 Cybersecurity, aula 0, em inglês) · X3DVaMnl5n8 (aula 1, em inglês)

**Anotação completa**

**Em uma frase:** segurança é decidir o que proteger, de quem, e quanto vale gastar nisso.

**CIA:** confidencialidade (só quem pode vê), integridade (ninguém altera sem ser notado) e disponibilidade (funciona quando preciso). Ransomware ataca a disponibilidade e, quando também rouba os dados, a confidencialidade.

**Vocabulário**
- **Ativo:** o que tem valor
- **Ameaça:** o que pode causar dano
- **Vulnerabilidade:** a fraqueza
- **Risco:** chance e impacto juntos
- **Controle:** o que reduz o risco

Porta sem tranca é vulnerabilidade; ladrão é ameaça; risco depende do bairro e do que há dentro.

**Tratar o risco:** reduzir, transferir (seguro), evitar ou aceitar, com alguém assinando embaixo.

**Princípios:** defesa em camadas, menor privilégio, separação de funções, negar por padrão, **zero trust** (verificar sempre, mesmo dentro da rede).

**Criptografia**

| Tipo | Chaves | Uso | Exemplos |
| --- | --- | --- | --- |
| Simétrica | uma, compartilhada | dados grandes | AES, ChaCha20 |
| Assimétrica | par pública e privada | trocar chave, assinar | RSA, curvas elípticas |
| Hash | nenhuma | integridade | SHA-256 |
| MAC | uma, compartilhada | integridade e origem | HMAC |

- **Sigilo:** cifro com a pública **de quem recebe**.
- **Assinatura:** assino com a **minha privada**; qualquer um confere com a pública.
- **TLS** usa os dois: assimétrica para combinar a chave, simétrica para o resto.

**Hash.** Mesma entrada, mesma saída; mudar uma letra muda tudo; não tem volta. MD5 e SHA-1 têm colisões conhecidas: não use para segurança.

**Senhas.** Hash rápido é ruim para senha, porque o ladrão testa bilhões. Use Argon2id, scrypt ou bcrypt, com **sal** único por usuário. O sal impede tabelas prontas.

**Certificado** liga uma chave pública a um nome, assinado por uma autoridade.

**Autenticação.** Algo que sei, que tenho, que sou. Dois fatores são de tipos **diferentes**: senha mais pergunta secreta não vale. Do mais fraco ao mais forte: SMS, aplicativo, **chave física ou passkey**, que resiste a phishing.

**Autorização.** RBAC por papel; ABAC por atributos, como horário e setor.

**Erros comuns:** inventar a própria criptografia; confundir codificar (Base64) com cifrar; chave guardada junto do dado.

**Cartões**
- Assinar usa qual chave? → a minha privada
- Base64 protege? → não, só codifica
- Para que o sal? → tornar cada hash único

**Fontes:** OWASP, senhas https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html · NIST SP 800-63B https://pages.nist.gov/800-63-4/

**Exercícios:** (1) Guardar senha com criptografia ou hash? [hash próprio para senha, com sal, como Argon2 ou bcrypt]

#### S1.2 Trilha da Cisco
▶ 1oJkTuIsqTA · 1SCy5Xcq0Bw
🎓 9phdZjF8qOk (CS50 Cybersecurity, aula 2, em inglês) · 6IeqJtudKnk (aula 4, em inglês)
- [ ] Introdução à cibersegurança
- [ ] Redes e dispositivos
- [ ] Segurança de endpoints
- [ ] Defesa de redes
- [ ] Gestão de ameaças
- [ ] Exame final

**Anotação completa**

**Em uma frase:** é a trilha que dá a visão do todo: rede, máquina, defesa e gestão.

**Endpoint, a máquina do usuário**
- **Malware:** vírus se prende a arquivo; worm se espalha sozinho; trojan finge ser útil; ransomware cifra e cobra; spyware espia; rootkit se esconde.
- **Proteção:** atualização, menor privilégio, disco cifrado, EDR, backup, bloqueio de macro.
- **EDR** olha comportamento, registra e permite responder. Antivírus clássico compara com o que já conhece.

**Engenharia social.** Phishing mira muitos; spear phishing, uma pessoa; vishing usa voz; smishing, SMS. Sinais: urgência, autoridade, link que não combina. Confirme por **outro canal**.

**Ataques de rede:** varredura, homem no meio, falsificação de ARP e DNS, negação de serviço (DoS, ou DDoS com muitas origens).

**Defesa de rede**

| Ferramenta | Faz |
| --- | --- |
| Firewall | permite ou nega por regra |
| IDS | observa e avisa |
| IPS | fica no caminho e bloqueia |
| WAF | protege aplicação web |
| VPN | túnel cifrado |
| Proxy | intermediário que filtra |
| NAC | decide quem entra na rede |

**Segmentação:** visitantes, funcionários, servidores e DMZ (o que aparece para a internet) em áreas separadas.

**Gestão de vulnerabilidade**
1. Inventariar: não se protege o que não se conhece.
2. Descobrir.
3. **Priorizar.** CVSS dá gravidade de 0 a 10. Some: está exposto? há ataque real (lista **KEV** da CISA)? qual a chance de exploração (**EPSS**)?
4. Corrigir ou compensar.
5. Conferir.

Um CVSS 7 sendo explorado hoje em servidor exposto vem antes de um 9,8 numa máquina isolada.

**CVE** é o número da falha; **CWE**, o tipo da fraqueza.

**Leis e normas.** LGPD para dados pessoais no Brasil; ISO 27001 para gestão; NIST CSF 2.0 em seis funções: governar, identificar, proteger, detectar, responder e recuperar.

**Ética:** testar sistema dos outros sem autorização escrita é crime. A Lei 12.737/2012 trata de invasão de dispositivo.

**Erros comuns:** ordenar só pelo CVSS; achar que VPN deixa anônimo; ligar IPS em modo bloqueio sem período de ajuste.

**Cartões**
- IDS ou IPS bloqueia? → IPS
- Lista de falhas exploradas de verdade? → KEV
- Seis funções do CSF 2.0? → governar, identificar, proteger, detectar, responder, recuperar

**Fontes:** NIST CSF https://www.nist.gov/cyberframework · CISA KEV https://www.cisa.gov/known-exploited-vulnerabilities-catalog · EPSS https://www.first.org/epss/ · CERT.br, cartilha https://cartilha.cert.br/

### S2. Windows e Active Directory (18h)
📖 3b24e8bf2445813ea346e40877bcc661 · 3b24e8bf2445813ab623e7dafea0126b · 3b24e8bf244581bf8777eb6e76475308 · 3b24e8bf244581aa9724e4481ef43793

#### S2.1 Domínio em laboratório
▶ UD0zUH1m748 · xHRIay7uLRc · x8TvqDFJW14 · axDTVxPql8U · zGyzBpnwMfA · hbwMoZ4386c · PiF-XMX49mM · xOdfGoJfr9Q · C18pIKhQx1k
Trilhas: https://learn.microsoft.com/pt-br/training/paths/active-directory-domain-services/ · https://learn.microsoft.com/pt-br/training/paths/get-started-windows-powershell/
**Anotação completa**

**Em uma frase:** o Active Directory é a portaria da empresa: sabe quem é cada um e o que pode abrir.

**Peças**
- **Domínio:** conjunto de contas e máquinas com a mesma base
- **Controlador de domínio (DC):** servidor que guarda a base e autentica
- **OU:** pasta para organizar e aplicar regras
- **Grupo:** junta pessoas para dar acesso
- **GPO:** regra aplicada em massa
- **Árvore e floresta:** domínios ligados; a floresta é a verdadeira fronteira de segurança

GPO se aplica na ordem local, site, domínio, OU; em conflito, normalmente vale a última. `gpresult /r` mostra o que pegou.

**DNS é vital:** a máquina acha o DC por DNS. Não entra no domínio? Comece por ele.

**Kerberos em 3 passos**
1. Provo quem sou e recebo o **TGT**, um crachá do dia.
2. Mostro o TGT e peço o tíquete de um serviço (**TGS**).
3. Entrego o tíquete ao serviço.

A senha não viaja. Relógios precisam estar próximos: a tolerância padrão é de 5 minutos. **NTLM** é o antigo, mais fraco.

**Ataques para reconhecer**

| Ataque | O que faz | Defesa |
| --- | --- | --- |
| Password spraying | uma senha comum em muitas contas | MFA, senha forte, alerta |
| Kerberoasting | pede tíquetes e tenta quebrar senha de serviço | gMSA, senhas longas, AES |
| Pass-the-hash | usa o hash sem saber a senha | Credential Guard, LAPS |
| DCSync | finge ser DC e pede as senhas | limitar direitos de replicação |

**Proteger:** conta de administrador separada da do dia a dia; **LAPS** para senha local única por máquina; camadas de administração; poucas pessoas em Domain Admins.

**Eventos de segurança**

| ID | O que é |
| --- | --- |
| 4624 / 4625 | logon certo / errado |
| 4672 | logon com privilégios especiais |
| 4688 | processo criado, se a auditoria estiver ligada |
| 4720 / 4728 | conta criada / entrou em grupo global |
| 4768 / 4769 | TGT pedido / tíquete de serviço pedido |
| 4740 | conta bloqueada |
| 1102 | log apagado: investigue sempre |

Tipos de logon: 2 na máquina, 3 pela rede, 10 por área de trabalho remota.

**Sysmon** dá mais detalhe: 1 processo criado, 3 conexão, 11 arquivo criado, 13 valor do Registro, 22 consulta DNS.

**PowerShell**
```powershell
Get-Command *process*
Get-Process | Sort-Object CPU -Descending | Select-Object -First 5
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 20
Get-ADUser -Filter * -Properties LastLogonDate
```
O pipeline passa **objetos**, não texto.

**Laboratório:** 1 servidor e 1 cliente em VM, rede isolada, snapshot antes de cada mudança.

**Erros comuns:** DNS do cliente apontando para o roteador; dar permissão a pessoa em vez de grupo; navegar com conta de administrador.

**Cartões**
- Evento de falha de logon? → 4625
- Tíquete recebido no login? → TGT
- LAPS resolve o quê? → mesma senha local em todas as máquinas

**Fontes:** Microsoft Learn https://learn.microsoft.com/pt-br/training/paths/active-directory-domain-services/ · Sysmon https://learn.microsoft.com/pt-br/sysinternals/downloads/sysmon

**Exercícios:** (1) Criar 2 usuários, um grupo e uma política. (2) Errar a senha de propósito e achar o evento 4625.

### S3. Segurança de aplicações (22h)
📖 3b24e8bf2445812aaa9cf22013279166 · 3b24e8bf24458147bcb0e4a4a4f7742a · 3b24e8bf244581df9b46e8b1acaa6798

#### S3.1 Falhas mais comuns
▶ 0MxWYhHnCKE · 2LYPyUk-L0k · H5mU_TX7THQ · GsLQt_fkdBY
🎓 5rsKrTh3fAo (CS50 Cybersecurity, aula 3, em inglês)
Curso com laboratórios: https://portswigger.net/web-security · Referência: https://owasp.org/Top10/2025/pt-BR/
**Anotação completa**

**Em uma frase:** quase toda falha web nasce de confiar no que veio de fora.

**OWASP Top 10 de 2025, o essencial:** controle de acesso quebrado segue em primeiro; depois aparecem configuração insegura e falhas na cadeia de suprimentos, seguidas de criptografia, injeção, desenho inseguro, autenticação, integridade, registro e alerta, e mau tratamento de situações excepcionais.

**SQL injection.** O texto do usuário vira comando.
```java
// errado
"SELECT * FROM usuario WHERE email = '" + email + "'"
// certo
PreparedStatement ps = c.prepareStatement("SELECT * FROM usuario WHERE email = ?");
ps.setString(1, email);
```
O parâmetro vai separado: nunca é lido como comando. Some a isso conta de banco com pouca permissão.

**XSS.** O site mostra texto do usuário como se fosse código.
- **Refletido:** vem no link. **Armazenado:** fica salvo e atinge todos. **DOM:** acontece no JavaScript.
- Defesa: escapar na saída conforme o lugar, usar frameworks que já escapam, CSP e cookie HttpOnly.

**CSRF.** Outro site faz seu navegador, já logado, mandar um pedido. Defesa: token anti-CSRF e `SameSite`. GET nunca deve mudar dados.

**Controle de acesso, IDOR.** `/fatura/1001` é minha; troco para 1002 e abro a de outro. Defesa: o servidor confere **o dono** a cada pedido. Esconder o botão não é proteção. ID aleatório atrapalha, mas não substitui a checagem.

**Path traversal.** `?arquivo=../../etc/passwd`. Defesa: usar uma lista de nomes permitidos ou ID; resolver o caminho final e conferir que continua na pasta certa.

**SSRF.** O servidor busca uma URL escolhida por mim e alcança a rede interna. Defesa: lista de destinos permitidos e bloqueio de endereços internos.

**Autenticação.** Limite de tentativas, MFA, mensagem única ("e-mail ou senha incorretos"), troca do ID de sessão após o login, token de recuperação curto e de uso único.

**API.** Além disso: limite de taxa, limite de tamanho e devolver só os campos necessários. Cuidado com aceitar campos extras, como `"admin": true`.

**Modelagem de ameaças: STRIDE.** Falsificar identidade, alterar, negar que fez, vazar, derrubar, ganhar privilégio. Desenhe o caminho do dado e pergunte as seis em cada passagem.

**Laboratórios do PortSwigger, ordem:** SQL injection → autenticação → controle de acesso → path traversal → XSS → CSRF → SSRF. Para cada um, anote: a falha, por que funcionou, a correção e como detectar no log.

**Erros comuns:** validar só no navegador; lista do que é proibido em vez do que é permitido; mostrar erro técnico ao usuário.

**Cartões**
- Defesa principal contra SQL injection? → consulta parametrizada
- Trocar o ID e ver dado alheio? → IDOR, controle de acesso
- XSS ou CSRF usa a sessão da vítima sem rodar script no site? → CSRF

**Fontes:** PortSwigger https://portswigger.net/web-security · OWASP em português https://owasp.org/Top10/2025/pt-BR/ · Cheat Sheets https://cheatsheetseries.owasp.org/

**Exercícios:** laboratórios Apprentice de SQL injection, autenticação, controle de acesso, path traversal, XSS e CSRF.

### S4. SOC na prática com Wazuh (24h)
📖 3b24e8bf2445818b8d4fefa05f810b67 · 3b24e8bf244581dba712e86d94edda38 · 3b24e8bf2445812fb2a0d8a6944abda8 · 3b24e8bf244581bbbe5bea197da8e036

#### S4.1 Instalar e coletar
Guia atual, para instalar: https://documentation.wazuh.com/current/getting-started/index.html
▶ wT_z5fRnoXc · Dp6ZfDM9JWg

**Anotação completa**

**Em uma frase:** o SOC é a sala de câmeras, e o SIEM é a tela que junta todas elas.

**Níveis.** N1 faz a triagem; N2 investiga; N3 caça ameaças e cria detecções. Muitas equipes misturam.

**Vida de um alerta:** chega → triagem → investigação → conter ou encerrar → registrar → melhorar a regra.

**Perguntas da triagem**
1. Que regra disparou e o que ela procura?
2. Quem, qual máquina, quando, de onde?
3. É normal para essa pessoa?
4. O que aconteceu antes e depois?
5. Verdadeiro, falso ou benigno esperado?

**O que coletar primeiro:** autenticação, processos nas máquinas, DNS, proxy e firewall, e-mail, nuvem.

**Caminho do log:** origem → agente → servidor → decodificar → **normalizar** → regra → alerta → painel. Normalizar é dar o mesmo nome às coisas: `src`, `source_ip` e `cliente` viram um campo só.

**Hora certa.** Tudo sincronizado com NTP e guardado em UTC. Um relógio errado destrói a linha do tempo.

**Wazuh**
- **Agente:** na máquina; envia logs e verifica arquivos
- **Servidor:** decodifica e aplica regras
- **Indexador:** guarda e busca
- **Painel:** mostra

Recursos: integridade de arquivos (FIM), detecção de vulnerabilidade, avaliação de configuração e resposta ativa.

**Laboratório**
1. Uma VM para o Wazuh, seguindo os requisitos da documentação atual.
2. Agente no Windows e no Linux.
3. Sysmon no Windows, coletando `Microsoft-Windows-Sysmon/Operational`.
4. FIM numa pasta de teste: crie e altere um arquivo.
5. Erre a senha 5 vezes e ache o alerta.

**Métricas:** MTTD, tempo médio para detectar; MTTR, para responder; e a taxa de falsos positivos. Medir só quantidade de alertas fechados incentiva fechar sem olhar.

**Fadiga de alerta.** Com alerta demais, o importante passa. Melhor 10 regras boas que 500 ligadas.

**Nota de caso que presta:** o que vi, que evidência, o que concluí, com que confiança e o que fiz.

**Erros comuns:** coletar tudo sem saber para quê; ignorar agente que parou de enviar; silenciar a regra em vez de ajustar.

**Cartões**
- Por que normalizar? → comparar fontes diferentes com os mesmos campos
- MTTD? → tempo médio para detectar
- Hora padrão para logs? → UTC, com NTP

**Fontes:** Wazuh https://documentation.wazuh.com/current/getting-started/index.html · MITRE, 11 estratégias de um SOC https://www.mitre.org/news-insights/publication/11-strategies-world-class-cybersecurity-operations-center

**Exercícios:** (1) Conectar um Windows e um Linux ao painel.

#### S4.2 Regras e detecção
▶ sg4x5lmTrws · 7MRIwEgMU_A · TbO5KnzcCL0 · HhEKD0z4J-g

**Anotação completa**

**Em uma frase:** detecção boa descreve comportamento, não só uma lista de coisas más.

**Pirâmide da dor.** O que mais custa ao atacante trocar? De baixo para cima: hash, IP, domínio, rastros, ferramentas e **comportamento (TTP)**. Bloquear hash dura minutos; detectar o jeito de agir dura muito mais.

**Decodificador e regra no Wazuh.** O decodificador tira campos do texto. A regra compara e dá um nível de gravidade, que vai de 0 a 16. Regras próprias usam ID a partir de 100000.
```xml
<group name="local,autenticacao,">
  <rule id="100100" level="10" frequency="5" timeframe="120">
    <if_matched_sid>60122</if_matched_sid>
    <same_field>win.eventdata.targetUserName</same_field>
    <description>Várias falhas de logon para o mesmo usuário</description>
    <mitre><id>T1110</id></mitre>
  </rule>
</group>
```
O 60122 costuma ser a regra de falha de logon do Windows: confirme o número na sua instalação. Teste em `wazuh-logtest`.

**Criar uma detecção**
1. **Hipótese:** "se alguém fizer X, verei Y no log Z".
2. **Dado:** tenho esse log?
3. **Lógica:** a condição.
4. **Teste:** provoque no laboratório.
5. **Ajuste:** rode em dados normais e veja os falsos.
6. **Documente:** o que fazer quando disparar.

**Força bruta e spraying são diferentes.** Força bruta: muitas senhas, uma conta. Spraying: uma senha, muitas contas; cada conta erra pouco e a regra por usuário não vê. Conte **contas distintas por origem**.

**Sigma:** uma regra, vários SIEMs.
```yaml
title: Office abrindo PowerShell
logsource:
  category: process_creation
  product: windows
detection:
  selection:
    ParentImage|endswith: ['\winword.exe', '\excel.exe']
    Image|endswith: '\powershell.exe'
  condition: selection
falsepositives:
  - Macros legítimas de automação
level: high
```

**Verdadeiro ou falso**

| | Ataque real | Normal |
| --- | --- | --- |
| Alertou | verdadeiro positivo | falso positivo |
| Calou | falso negativo | verdadeiro negativo |

Exceção deve ser estreita: "esse servidor, essa conta, esse comando", nunca "ignorar PowerShell".

**Detecção como código:** regras no Git, com revisão, teste e histórico.

**Onde IA entra, e onde tropeça.** Pode resumir alerta e sugerir consulta. Mas o log tem campos escritos pelo atacante: usuário, URL, navegador. É a porta da injeção indireta, vizinha da sua pesquisa.

**Erros comuns:** regra sem saber o que fazer depois; copiar regra pronta sem testar; medir cobertura do ATT&CK como se fosse bingo.

**Cartões**
- Topo da pirâmide da dor? → comportamento (TTP)
- Uma senha, muitas contas? → password spraying
- Formato de regra que serve a vários SIEMs? → Sigma

**Fontes:** Sigma https://sigmahq.io/docs/ · Wazuh, regras https://documentation.wazuh.com/current/user-manual/ruleset/index.html · Atomic Red Team, só em laboratório https://atomicredteam.io/

**Exercícios:** (1) Regra para 5 falhas de login em 2 minutos. (2) Triar 5 alertas: verdadeiro ou falso, e por quê.

**Depois, se quiser:** Splunk https://www.splunk.com/en_us/training/free-courses/overview.html · Microsoft SC-200 https://learn.microsoft.com/pt-br/training/courses/sc-200t00

### S5. Ameaças e resposta a incidentes (12h)
📖 3b24e8bf244581619723df21d6d61084 · 3b24e8bf24458161b42ee455d8ed2f08 · 3b24e8bf2445815ea5d5d3ed2594c50f

#### S5.1 ATT&CK, hunting e resposta
▶ TYlx5JSLC-s · Wb6cYgp3GHU · sYlJ-wX36wE
➕ 3OyCQbrmjec
Referências: https://attack.mitre.org/ · https://csrc.nist.gov/pubs/sp/800/61/r3/final
**Anotação completa**

**Em uma frase:** entenda como o ataque anda, procure sinais antes do alarme e saiba o que fazer quando ele tocar.

**MITRE ATT&CK.** Tática é o **porquê**; técnica, o **como**. Algumas táticas: acesso inicial, execução, persistência, escalar privilégio, evitar defesa, roubar credencial, descobrir, mover-se, coletar, comandar, extrair e causar impacto. Exemplo: T1566 é phishing, dentro de acesso inicial. **D3FEND** é o mapa das defesas.

**Kill chain:** reconhecimento → armar → entregar → explorar → instalar → comandar → agir. Quebrar qualquer elo já atrapalha.

**Inteligência de ameaças.** Estratégica (para a direção), operacional (campanhas), tática (técnicas) e técnica (IPs, hashes). Pergunte: serve para nós? é confiável? ainda vale? **TLP** diz com quem pode compartilhar: RED, AMBER, GREEN, CLEAR.

**Threat hunting**
1. **Hipótese:** "alguém pode estar usando tarefa agendada para persistir".
2. **Dados:** evento 4698, Sysmon 1.
3. **Busca:** o que é raro? Agrupe e olhe o que aparece em poucas máquinas.
4. **Conclusão:** não achar também é resultado. Registre.
5. **Virou regra?** Automatize.

**Resposta a incidentes.** O ciclo clássico: preparar; detectar e analisar; conter, erradicar e recuperar; aprender. A revisão 3 do NIST SP 800-61, de 2025, reorganiza isso nas funções do CSF 2.0 e trata resposta como parte contínua da gestão de risco.

**Conter sem estragar**
- Curto prazo: isolar da rede. **Desligar perde a RAM.**
- Decida: vale coletar memória antes?
- Longo prazo: trocar credenciais, fechar a entrada, corrigir.
- Expulse de uma vez. Remover só um acesso avisa o invasor.

**Roteiro de phishing**
1. Guardar o e-mail original, com cabeçalhos.
2. Ver SPF, DKIM e DMARC, remetente real, links e anexos, sem clicar.
3. Quem recebeu? Quem clicou? Quem digitou senha?
4. Remover das caixas e bloquear o domínio.
5. Quem digitou: trocar senha, derrubar sessões, revisar MFA e **regras de encaminhamento**.
6. Agradecer a quem avisou.

**Ransomware.** Isolar, preservar evidência, achar a entrada, restaurar em ambiente limpo. Pagar não garante a volta. Backup que o invasor alcança não é backup: tenha cópia desconectada ou imutável.

**Depois:** reunião sem culpados. O que ajudou? O que atrasou? Quem faz o quê, até quando?

**LGPD:** incidente com dado pessoal que possa causar risco ou dano relevante deve ser comunicado à ANPD e aos titulares, dentro do prazo do regulamento. Chame o jurídico cedo.

**Erros comuns:** formatar antes de investigar; conversar sobre o incidente no e-mail invadido; hipótese vaga como "procurar hackers".

**Cartões**
- Tática e técnica? → objetivo e jeito
- O que se perde ao desligar? → memória e conexões
- Hunting começa com quê? → hipótese

**Fontes:** ATT&CK https://attack.mitre.org/ · NIST SP 800-61r3 https://csrc.nist.gov/pubs/sp/800/61/r3/final · CISA, roteiros https://www.cisa.gov/resources-tools/resources/federal-government-cybersecurity-incident-and-vulnerability-response-playbooks

**Exercícios:** (1) Escrever um roteiro de resposta a phishing em uma página.

### S6. Forense de Windows (24h)
📖 3b24e8bf2445817187d1ce894694f70d · 3b24e8bf244581dbb7ebdc7e64fa66cd · 3b24e8bf244581f1a8e4dbe9d36623a2 · 3b24e8bf2445814fa42ef6b9c89629a1 · 3b24e8bf244581489b4cccc131b3ac46

#### S6.1 Evidência e aquisição
▶ VYROU-ZwZX8 · 43D18t7l7BI · pZRrZAJif8Q · mCO8f9BwbTE

**Anotação completa**

**Em uma frase:** perícia é contar o que aconteceu de um jeito que outra pessoa consiga repetir e conferir.

**Princípios**
1. Não altere o original.
2. Se precisar alterar, saiba por quê e anote.
3. Registre tudo.
4. Outro perito deve chegar ao mesmo resultado.

**Princípio de Locard:** todo contato deixa rastro. No digital também, inclusive o seu contato.

**Etapas:** identificar → preservar → coletar → examinar → analisar → apresentar.

**Ordem de volatilidade**, do que some primeiro:
registradores e cache → RAM, processos e conexões → arquivos temporários → disco → logs remotos → backup.

**Ligado ou desligado?** Ligado: fotografe a tela, avalie coletar a RAM e veja se há criptografia aberta, porque desligar pode trancar tudo. Desligado: não ligue.

**Aquisição**
- **Física:** todos os setores, inclusive o apagado e o espaço livre
- **Lógica:** só arquivos visíveis
- **Triagem:** o mais importante, rápido (KAPE faz isso)
- Use **bloqueador de escrita**
- Formatos: RAW (dd), simples; **E01**, com metadados e verificação

**Hash.** Calcule do original e da cópia. Iguais: cópia fiel. Anote algoritmo, valor e hora. Trabalhe em uma cópia da cópia.

**SSD atrapalha.** O TRIM e a limpeza interna podem apagar dados sozinhos, mesmo com bloqueador, e um novo hash pode mudar. Documente.

**Cadeia de custódia.** Quem, o quê, quando, onde, por quê e como, em cada passagem. No Brasil, o Código de Processo Penal trata dela nos artigos 158-A a 158-F.

| Data e hora (UTC) | Item | De | Para | Motivo | Hash |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

**Norma útil:** ABNT NBR ISO/IEC 27037, sobre identificar, coletar, adquirir e preservar evidência digital.

**Exercício do pendrive.** Use um pendrive seu. Coloque arquivos, apague um, faça a imagem com FTK Imager ou `dc3dd`, confira o hash e tente recuperar o apagado no Autopsy.

**Limite legal:** só analise o que é seu ou o que você tem autorização para analisar.

**Erros comuns:** abrir arquivos no original "só para ver"; não anotar o fuso; hash calculado depois de mexer.

**Cartões**
- O que coletar primeiro? → o mais volátil
- Hash igual prova o quê? → que a cópia é idêntica
- Por que SSD é delicado? → TRIM pode apagar dados sozinho

**Fontes:** RFC 3227, ordem de volatilidade https://www.rfc-editor.org/rfc/rfc3227 · NIST SP 800-86 https://csrc.nist.gov/pubs/sp/800/86/final

**Exercícios:** (1) Copiar um pendrive de teste, conferir o hash e preencher a cadeia de custódia.

#### S6.2 Arquivos e atividade do usuário
▶ OTea54BelTg · wu4-nREmzGM · YvVemshnpKQ · Gkir-wGqG2c · 1mwiShxREm8
➕ Uw8n4_o-ETM · XzoYNOlJ37s · qYTVRjb7KrI

**Anotação completa**

**Em uma frase:** o Windows anota quase tudo o que você faz, só que em muitos cadernos diferentes.

**NTFS e a MFT.** Cada arquivo tem um registro na **$MFT**, com nome, datas e localização. Arquivo pequeno pode ficar dentro dela. Apagar marca o registro como livre; até ser reutilizado, os rastros ficam.

**Datas MACB:** modificado, acessado, mudança do registro e criado (birth). Existem em dois lugares: **$STANDARD_INFORMATION**, fácil de falsificar, e **$FILE_NAME**, mais difícil. Se a criação do primeiro é anterior à do segundo, desconfie de data forjada, mas cópia e extração de ZIP também geram diferenças. Investigue antes de acusar. Copiar costuma dar criação nova e manter a modificação antiga: "criado depois de modificado" sugere cópia.

**Quem conta o quê**

| Artefato | Conta |
| --- | --- |
| **Prefetch** | programa executado, vezes e últimos horários |
| **Amcache** | programas presentes, com caminho e SHA-1 |
| **Shimcache** | arquivo existiu ali; sozinho, não prova execução |
| **UserAssist** | programas abertos pela interface, por usuário |
| **LNK** | arquivo aberto, caminho, datas, volume |
| **Jump Lists** | recentes por programa |
| **ShellBags** | pastas abertas, até de pendrive já retirado |
| **Lixeira** ($I e $R) | nome original, data e conteúdo |
| **SRUM** | uso de rede e energia por programa |
| **USN Journal** | criações, mudanças e exclusões |
| **USBSTOR** | dispositivos USB ligados |

Prefetch costuma vir desligado em Windows Server.

**Montar uma afirmação forte.** "O arquivo X foi aberto pelo usuário Y às Z." Preciso de: LNK ou Jump List (abertura), pasta do perfil (usuário), datas e, se der, evento de logon. Duas fontes independentes, no mínimo. E "a conta abriu" não é igual a "a pessoa abriu".

**Navegador.** Histórico e downloads ficam em bancos SQLite. **Zone.Identifier** guarda que o arquivo veio da internet e, às vezes, de qual endereço.

**Cópias de sombra (VSS)** podem ter versões antigas de arquivos.

**Fuso.** NTFS grava em UTC. FAT grava em hora local. Descubra o fuso da máquina no Registro e escreva sempre qual usou.

**Ferramentas gratuitas:** Autopsy, KAPE e as de Eric Zimmerman (MFTECmd, PECmd, LECmd, JLECmd, SBECmd, Timeline Explorer).

**Exercício no seu PC.** Abra um documento de teste, anote a hora e ache o LNK em `%APPDATA%\Microsoft\Windows\Recent` com o LECmd. Depois, ache o mesmo arquivo na Jump List.

**Erros comuns:** tratar Shimcache como prova de execução; esquecer o fuso; concluir com um artefato só.

**Cartões**
- Artefato clássico de execução? → Prefetch
- Pastas visitadas? → ShellBags
- NTFS grava hora em quê? → UTC

**Fontes:** Eric Zimmerman https://ericzimmerman.github.io/ · Autopsy https://www.autopsy.com/ · 13Cubed https://www.youtube.com/@13Cubed

**Exercícios:** (1) No seu PC, provar que você abriu um arquivo usando 2 artefatos.

#### S6.3 Eventos e persistência
▶ YvMg3p7O6ro · myzG11BP3Sk · ImGaqVHAbCk

**Anotação completa**

**Em uma frase:** eventos contam a história do sistema, e persistência é como o invasor deixa a chave embaixo do tapete.

**Onde ficam.** `C:\Windows\System32\winevt\Logs`, em .evtx. Os mais usados: Security, System, Application, PowerShell/Operational, TaskScheduler/Operational, Sysmon/Operational e os de TerminalServices.

**Eventos úteis**

| ID | Log | Conta |
| --- | --- | --- |
| 4624 / 4625 / 4634 | Security | entrou / errou / saiu |
| 4648 | Security | usou credencial explícita |
| 4688 | Security | processo criado |
| 4698 | Security | tarefa agendada criada |
| 7045 | System | serviço instalado |
| 4104 | PowerShell | conteúdo do script |
| 1149 | RemoteConnectionManager | autenticação de rede no RDP |
| 21 / 24 / 25 | LocalSessionManager | sessão: entrou / desconectou / voltou |
| 1102 | Security | log apagado |

**RDP, juntando peças.** 1149 → 4624 tipo 10 (ou 7, em reconexão) → 21 → … → 24. Com NLA, pode aparecer antes um 4624 tipo 3. O IP de origem está no 4624 e no 21. Na máquina de **onde partiu**, há o cache de imagens do RDP e a chave de servidores recentes.

**Persistência: onde procurar**
- Chaves **Run** e **RunOnce**, em HKLM e HKCU
- Pasta **Inicializar**
- **Serviços** e **tarefas agendadas**
- **Assinaturas WMI**
- DLL no lugar errado, trocada por outra
- Extensão de navegador
- Conta nova ou incluída em grupo de administradores

`Autoruns`, da Sysinternals, mostra quase tudo. Esconda as entradas assinadas pela Microsoft e olhe o resto.

**O que levanta suspeita:** programa em `Temp`, `AppData` ou `ProgramData`; nome quase igual ao legítimo (`svch0st.exe`); sem assinatura; PowerShell com `-enc`; criado na hora do incidente.

**Ler comando codificado.** `-enc` é Base64 de texto UTF-16LE. No CyberChef: "From Base64" e depois "Decode text (UTF-16LE)". Ler não é executar.

**EvtxECmd:** `EvtxECmd.exe -d C:\caso\Logs --csv C:\caso\saida`. Abra no Timeline Explorer, filtre por ID e agrupe por usuário.

**Falta de log também fala.** Buraco no tempo, 1102 ou auditoria desligada entram no relatório.

**Exercício.** Rode o Autoruns no seu PC. Para cada item: o que é, quem assinou, preciso dele? Não apague o que não conhece.

**Erros comuns:** esquecer que o log é circular e apaga o antigo; olhar só Security; achar que 4624 é sempre uma pessoa, quando a maioria vem de serviços.

**Cartões**
- Serviço instalado? → 7045
- Log de segurança limpo? → 1102
- Ferramenta para ver o que inicia com o Windows? → Autoruns

**Fontes:** Autoruns https://learn.microsoft.com/pt-br/sysinternals/downloads/autoruns · CyberChef https://gchq.github.io/CyberChef/ · ATT&CK, persistência https://attack.mitre.org/tactics/TA0003/

**Exercícios:** (1) Listar o que inicia com o seu Windows e explicar cada item.

### S7. Forense de memória (14h)
📖 3b24e8bf2445811db191cd1eadc2206c

#### S7.1 Analisar a RAM
▶ 1PAGcPJFwbE · gHbejxlPbRQ · s98_p3bheL0 · shF8hAprD4g · Uk3DEgY5Ue8
➕ gxA2gjCQs-o · 1thWaC6uvI4
Ferramenta: https://volatility3.readthedocs.io/
**Anotação completa**

**Em uma frase:** a memória é o flagrante: mostra o que estava acontecendo, inclusive o que nunca tocou o disco.

**O que só a RAM mostra:** processos e pais, conexões abertas, comandos digitados, chaves de criptografia, código injetado, textos decifrados.

**Coletar.** WinPmem, DumpIt ou Magnet RAM Capture no Windows; AVML ou LiME no Linux. Grave em mídia externa. A coleta sempre altera um pouco a memória: anote ferramenta, hora e hash.

**Volatility 3, roteiro**
```
vol -f mem.raw windows.info
vol -f mem.raw windows.pslist      lista oficial
vol -f mem.raw windows.psscan      varre a memória
vol -f mem.raw windows.pstree      pais e filhos
vol -f mem.raw windows.cmdline     linhas de comando
vol -f mem.raw windows.netscan     conexões
vol -f mem.raw windows.malfind     memória suspeita
vol -f mem.raw windows.dlllist --pid 1234
```
Aparece no psscan e não no pslist? Pode ter terminado, ou estar se escondendo.

**Conheça o normal**

| Processo | Pai esperado | Detalhe |
| --- | --- | --- |
| System | nenhum | PID 4 |
| smss.exe | System | um principal |
| wininit.exe | smss, que já saiu | um |
| services.exe | wininit | um |
| lsass.exe | wininit | **um só**, em System32 |
| svchost.exe | services | muitos, com `-k` |
| explorer.exe | userinit, que já saiu | um por usuário |

**Bandeiras vermelhas**
- lsass ou svchost com pai errado, em pasta errada ou com nome quase igual
- Word ou Excel abrindo cmd, PowerShell ou mshta
- rundll32 sem parâmetros
- processo do sistema falando com IP externo estranho

**Injeção de código.** O malfind procura memória que pode ser escrita e executada, sem arquivo por trás. Começar com `MZ` é forte indício. Há falso positivo: navegadores e .NET criam código em tempo de execução.

**lsass guarda credenciais.** Por isso é alvo. Acesso estranho a ele é alerta alto.

**Relatar.** "O processo 3412 (powershell.exe), filho de WINWORD.EXE, às 14:02 UTC, executou comando codificado e tinha conexão com X:443." Fato, com o comando do Volatility que mostrou. Depois, a interpretação.

**Onde praticar:** imagens de treino no MemLabs e no CyberDefenders. Abra em VM isolada.

**Erros comuns:** desligar antes de coletar; confiar só no pslist; chamar todo malfind de malware; esquecer de comparar com uma máquina limpa.

**Cartões**
- Quantos lsass.exe são normais? → um, em regra
- Plugin de conexões? → netscan
- psscan mostra o que o pslist pode não mostrar? → processos ocultos ou encerrados

**Fontes:** Volatility 3 https://volatility3.readthedocs.io/ · MemLabs https://github.com/stuxnet999/MemLabs · SANS, pôster "Hunt Evil" https://www.sans.org/posters/hunt-evil/

**Exercícios:** (1) Dump de treino: listar processos e apontar o suspeito com justificativa.

### S8. Linha do tempo e relatório (16h)
📖 3b24e8bf2445810b80bcf0f94592f0d5 · 3b24e8bf2445819a98ffc7893f845be1 · 3b24e8bf244581deb658f3f2686d5f9a

#### S8.1 Caso completo
▶ JZGfhd1PNhU · eqbTQpGSR7g · ALTKMJTCLlk
Casos: https://cyberdefenders.org/blue-team-labs/ · https://blueteamlabs.online/
**Anotação completa**

**Em uma frase:** a linha do tempo junta os pedaços, e o relatório faz alguém que não estava lá entender.

**Super linha do tempo.** O Plaso lê muitos artefatos e põe tudo em ordem.
```
log2timeline.py --storage-file caso.plaso imagem.E01
psort.py -o l2tcsv -w linha.csv caso.plaso
```
São milhões de linhas. Não leia tudo: comece de um **ponto de partida** (o alerta, o arquivo) e olhe minutos antes e depois. **Timesketch** ajuda a marcar e comentar em equipe.

**Uma linha boa**

| Hora (UTC) | Máquina | O que ocorreu | Fonte | Confiança |
| --- | --- | --- | --- | --- |
| 14:01:55 | PC-07 | anexo aberto por ana | LNK, Jump List | alta |
| 14:02:03 | PC-07 | WINWORD abriu PowerShell | Sysmon 1 | alta |
| 14:02:10 | PC-07 | conexão com IP externo | netscan, firewall | alta |

**Triagem de malware, sem executar**
1. Hash, e pesquise **o hash**. Enviar o arquivo a um site público pode avisar o atacante e vazar dado.
2. Tipo real do arquivo: `MZ` é executável, mesmo com nome de PDF.
3. Textos: endereços, comandos, caminhos.
4. PE: data de compilação (falsificável), seções, funções importadas.
5. Entropia alta sugere compactado ou cifrado.
6. Regra **YARA** para achar parecidos.

Executar, só em laboratório isolado, com snapshot e sem rede real.

```
rule Exemplo_Treino {
  strings:
    $a = "texto_de_teste_unico" ascii wide
    $mz = { 4D 5A }
  condition:
    $mz at 0 and $a
}
```

**Relatório**
1. **Resumo para quem decide:** o que houve, impacto e o que fazer. Meia página, sem sigla.
2. **Escopo:** o que foi pedido, o que foi analisado e o que não foi.
3. **Material:** itens, hashes e custódia.
4. **Método:** ferramentas com versão e passos que se repetem.
5. **Achados:** fato, evidência e hora.
6. **Linha do tempo.**
7. **Análise e conclusão**, com grau de confiança.
8. **Limites:** o que não deu para saber.
9. **Recomendações** e anexos.

**Fato ou interpretação?** "O Prefetch registra execução às 14:02" é fato. "O usuário quis roubar dados" é suposição, e não cabe a você.

**Explicação alternativa.** Pergunte sempre: que outra história explicaria os mesmos rastros? O que a derrubaria? Isso combate o viés de confirmação.

**Caso para publicar.** Escolha um do CyberDefenders, siga as regras do site sobre respostas e escreva o método, não só o resultado.

**Erros comuns:** misturar fusos; relatório que só o autor entende; afirmar mais do que a evidência sustenta; esconder limite.

**Cartões**
- Por onde começar a linha do tempo? → por um evento conhecido
- Consultar hash ou enviar arquivo? → hash primeiro
- Primeira página do relatório é para quem? → para quem decide

**Fontes:** Plaso https://plaso.readthedocs.io/ · Timesketch https://timesketch.org/ · YARA https://yara.readthedocs.io/ · CyberDefenders https://cyberdefenders.org/blueteam-ctf-challenges/

**Exercícios:** (1) Resolver 1 caso e publicar o relatório sem dados reais.

---

## 2.5.4 Back-end Java

Consolida a linguagem: **Curso de Java da Loiane Groner**, em português. Referência oficial: https://dev.java/learn/

Minhas anotações antigas: https://app.notion.com/p/3494e8bf24458016bec0f4398832fd0e

### J1. Java essencial (14h)
📖 3b24e8bf2445819887ced62b2ebbde32

#### J1.1 Primeiros programas
▶ mu2ti43cgwc · aqiB58NpKLw · Z6Y8zupCKfk · 199tKAE6sxo · KJYSXTYgL_o · 9_12LPVMJYc · HrfWrbmFUKQ
➕ JTLgFZyBUN4 · kbzzlKfjR8k (depurar)

**Anotação completa**

**Em uma frase:** Java compila para um meio-termo que roda igual em qualquer máquina que tenha a JVM.

**O caminho.** `Ola.java` → `javac` → `Ola.class` (bytecode) → JVM → sua tela. **JDK** é o kit para desenvolver; **JVM** executa. Use uma versão LTS, como 21 ou 25.

```java
public class Ola {
    public static void main(String[] args) {
        System.out.println("Olá!");
    }
}
```

**Tipos primitivos:** `int`, `long` (termina com L), `double`, `boolean`, `char` (aspas simples), `byte`, `short`, `float`. O resto é objeto, e a variável guarda uma **referência**.

**Duas pegadinhas**
- `7 / 2` é 3, porque int com int dá int. Use `7 / 2.0`.
- `==` em objetos compara se é **o mesmo objeto**. Para texto, use `a.equals(b)`.

**Texto é imutável.** `s.toUpperCase()` devolve outro; guarde: `s = s.toUpperCase()`. Para juntar muitos pedaços num laço, `StringBuilder`.

**Entrada**
```java
Scanner in = new Scanner(System.in);
int idade = in.nextInt();
in.nextLine();               // come o Enter que sobrou
String nome = in.nextLine();
```
Sem a linha do meio, o nome vem vazio.

**Decisão moderna**
```java
String tipo = switch (dia) {
    case "sábado", "domingo" -> "descanso";
    default -> "trabalho";
};
```
A forma com seta não precisa de `break`.

**Laços:** `for` quando sei quantas vezes, `while` com condição, `do-while` para menu, `for (String n : nomes)` para percorrer.

**Curto-circuito.** Em `s != null && s.length() > 3`, se a primeira é falsa, a segunda nem roda. A ordem evita `NullPointerException`.

**Conversão.** De menor para maior é automática. O contrário pede cast e pode perder: `(int) 9.99` é 9.

**Nomes:** `ClasseAssim`, `metodoAssim`, `CONSTANTE_ASSIM`.

**Erros comuns:** `;` depois do `if`; comparar texto com `==`; nome da classe pública diferente do arquivo; estourar `int` acima de 2.147.483.647.

**Cartões**
- `10 / 4` com int? → 2
- Comparar textos? → equals
- Quem executa o bytecode? → a JVM

**Fontes:** Dev.java https://dev.java/learn/

**Exercícios:** (1) Quanto é 7 / 2 com int? [3] (2) Calculadora no terminal. Correções: pfI20o_lyRA

#### J1.2 Arrays e recursão
▶ HxRb5KLofcI · P66G0rxdL-k · 2ndBbnsqBXQ · X56_FjmbmE4

**Anotação completa**

**Em uma frase:** array é uma fila de caixas numeradas de tamanho fixo; recursão é resolver o grande pedindo ajuda ao menor.

**Array**
```java
int[] notas = new int[5];          // cinco zeros
int[] pares = {2, 4, 6};
pares[0];                           // 2
pares.length;                       // 3, sem parênteses
```
Passar do fim gera `ArrayIndexOutOfBoundsException`. O tamanho não muda: para crescer, use `ArrayList`.

**Média e maior**
```java
int soma = 0, maior = v[0];
for (int x : v) {
    soma += x;
    if (x > maior) maior = x;
}
double media = (double) soma / v.length;   // cast antes de dividir
```

**Classe Arrays:** `Arrays.toString(v)`, `Arrays.sort(v)`, `Arrays.equals(a, b)`, `Arrays.copyOf(v, 10)`. Imprimir o array direto mostra algo como `[I@1b6d3586`.

**Referência, de novo.** `int[] b = a;` não copia: os dois apontam para o mesmo. Mexeu em `b`, mexeu em `a`. Copie com `a.clone()`.

**Matriz** é array de arrays, e cada linha pode ter tamanho diferente.
```java
for (int i = 0; i < m.length; i++)
    for (int j = 0; j < m[i].length; j++)
        soma += m[i][j];
```

**Recursão**
```java
static long fatorial(int n) {
    if (n <= 1) return 1;          // caso base
    return n * fatorial(n - 1);    // problema menor
}
```
fatorial(4) → 4 · fatorial(3) → 4 · 3 · fatorial(2) → 4 · 3 · 2 · 1 = 24. Cada chamada ocupa espaço na pilha; sem base, vem `StackOverflowError`.

**Fibonacci mostra o perigo.** `fib(n-1) + fib(n-2)` recalcula tudo de novo e cresce de forma exponencial. Com laço:
```java
long a = 0, b = 1;
for (int i = 0; i < n; i++) { long t = a + b; a = b; b = t; }
return a;
```
Ou guarde resultados já feitos: isso é **memoização**.

**Quando a recursão brilha:** pastas dentro de pastas, árvores, dividir para conquistar.

**Erros comuns:** `<=` no lugar de `<`; dividir ints e perder a vírgula; esquecer o caso base; achar que array tem `.length()`.

**Cartões**
- Último índice de `v`? → `v.length - 1`
- `b = a` copia o array? → não
- Recursão sem base gera? → StackOverflowError

**Exercícios:** (1) Média e maior valor de um array. (2) Fibonacci. Correções: UN6ZJBSTR0M · 2YyJ3CZBlAI

### J2. Orientação a objetos (16h)
📖 3b24e8bf244581b198aec6633296485e

#### J2.1 Classes e encapsulamento
▶ Gq1BS63pkRA · ffvsI9dnDiY · uJKcKzro9pU · 6oD7TE90e-M · vKif9IxYTLY · Dz_w4YpFL80

**Anotação completa**

**Em uma frase:** classe é a receita, objeto é o bolo, e encapsular é não deixar qualquer um mexer no forno.

```java
public class Conta {
    private final String titular;
    private BigDecimal saldo = BigDecimal.ZERO;

    public Conta(String titular) {
        if (titular == null || titular.isBlank())
            throw new IllegalArgumentException("Titular obrigatório");
        this.titular = titular;
    }

    public void depositar(BigDecimal valor) {
        if (valor.signum() <= 0) throw new IllegalArgumentException("Valor inválido");
        saldo = saldo.add(valor);
    }

    public void sacar(BigDecimal valor) {
        if (valor.signum() <= 0) throw new IllegalArgumentException("Valor inválido");
        if (saldo.compareTo(valor) < 0) throw new IllegalStateException("Saldo insuficiente");
        saldo = saldo.subtract(valor);
    }

    public BigDecimal getSaldo() { return saldo; }
}
```
Note: **não existe `setSaldo`**. Ninguém muda o saldo sem passar pelas regras. Isso é encapsulamento de verdade, e não gerar get e set para tudo.

**Construtor** garante que o objeto já nasce válido. Se você não escrever nenhum, Java cria um vazio. `this` é o próprio objeto; `this(...)` chama outro construtor.

**Visibilidade**

| Palavra | Quem vê |
| --- | --- |
| private | só a classe |
| (nada) | o pacote |
| protected | o pacote e as filhas |
| public | todos |

Comece com o mais fechado.

**static** pertence à classe, não ao objeto. Bom para constante e função sem estado. Um contador `static` é dividido por todos os objetos.

**final:** variável não é reatribuída; método não é sobrescrito; classe não é estendida. `final List` ainda deixa adicionar itens.

**Sobrecarga:** mesmo nome, parâmetros diferentes. Só mudar o retorno não vale.

**Record,** para dados que não mudam:
```java
public record Ponto(int x, int y) {}
```
Já vem com construtor, acesso, `equals`, `hashCode` e `toString`.

**Passagem de parâmetro:** Java sempre passa uma **cópia do valor**. Em objeto, a cópia é da referência: dá para mudar o objeto, mas não fazer a variável de fora apontar para outro.

**Erros comuns:** atributo público; set que aceita qualquer coisa; usar `static` para tudo; esquecer o `this` e atribuir o parâmetro a ele mesmo.

**Cartões**
- Por que não criar setSaldo? → a mudança precisa passar pelas regras
- static pertence a quem? → à classe
- Classe curta para dados imutáveis? → record

**Exercícios:** (1) Conta bancária que não aceita saque acima do saldo.

#### J2.2 Herança, interface e polimorfismo
▶ edXQiFAdH2c · MOXLCjL4Ik4 · pMPlngyWHLM · Oibb-17nD14 · 6uLLfRNgRA4 · dAGvL88bO9o
➕ POEf8DKZWds

**Anotação completa**

**Em uma frase:** polimorfismo é dar a mesma ordem e cada objeto cumprir do seu jeito.

**Interface: o contrato**
```java
public interface Forma { double area(); }
public record Circulo(double r) implements Forma {
    public double area() { return Math.PI * r * r; }
}
public record Retangulo(double b, double h) implements Forma {
    public double area() { return b * h; }
}

List<Forma> formas = List.of(new Circulo(1), new Retangulo(2, 3));
double total = 0;
for (Forma f : formas) total += f.area();
```
Triângulo novo? Cria a classe e o laço não muda. É o "aberto para estender" do SOLID.

**Herança.** `class Gerente extends Funcionario`. Use quando a frase "Gerente **é um** Funcionario" é sempre verdade. `super(...)` chama o construtor da mãe e vem primeiro. `@Override` faz o compilador conferir se você sobrescreveu mesmo.

**Classe abstrata** não pode ser instanciada e mistura pronto com por fazer.

| | Interface | Abstrata |
| --- | --- | --- |
| Quantas? | várias | uma só |
| Estado? | só constantes | sim |
| Para quê? | dizer o que faz | dividir código entre parentes |

**Composição antes de herança.** Carro **tem um** motor, não **é um** motor. Compor é mais flexível: troca a peça sem mexer na família.

**Sobrescrita ou sobrecarga?** Sobrescrita: mesma assinatura, na filha, decidida **na execução**. Sobrecarga: parâmetros diferentes, decidida **na compilação**.

**Object: equals e hashCode.** Se `a.equals(b)`, então os `hashCode` precisam ser iguais. Quebrou isso, o objeto "some" no `HashMap`. Record resolve de graça. Senão: `Objects.equals` e `Objects.hash`.

**Padrão no instanceof**
```java
if (f instanceof Circulo c) System.out.println(c.r());
```

**Sealed** limita quem pode implementar: `sealed interface Pagamento permits Pix, Cartao {}`. Com `switch`, o compilador avisa se faltou um caso.

**Genéricos.** `List<String>` impede colocar número. `<T extends Comparable<T>>` aceita só o que sabe se comparar.

**Erros comuns:** herdar só para reaproveitar código; esquecer `@Override` e criar outro método sem querer; filha que quebra a promessa da mãe, como o Quadrado que estende Retângulo.

**Cartões**
- "Tem um" pede o quê? → composição
- Mudou equals, muda também? → hashCode
- Quantas classes posso estender? → uma

**Exercícios:** (1) Formas com área, usando interface.

### J3. Java do dia a dia (16h)
📖 3b24e8bf244581588928c3509366bf9d

#### J3.1 Exceções, enum e datas
▶ ld2C4GcAtsg · Xb9rK6L4GYA · CW7DER5TqLM · Xt0CpwJT5yY · EdEKx24xHGc · 1JPzS9vitYw · Ta0VUvo4Fdk

**Anotação completa**

**Em uma frase:** erro acontece; o que separa um bom programa é dizer claramente o que houve.

**Família**
- **Error:** problema grave da JVM. Não capture.
- **Exception verificada (checked):** o compilador obriga a tratar. `IOException`.
- **RuntimeException (unchecked):** costuma ser erro de programação. `NullPointerException`, `IllegalArgumentException`.

**Tratar**
```java
try (var leitor = Files.newBufferedReader(Path.of("dados.csv"))) {
    return leitor.readLine();
} catch (NoSuchFileException e) {
    throw new ImportacaoException("Arquivo não encontrado: " + e.getFile(), e);
}
```
O **try-with-resources** fecha sozinho. Passar `e` no fim guarda a causa original. Ponha o `catch` específico antes do geral.

**finally** roda com ou sem erro. Não use `return` nele: engole a exceção.

**Exceção própria**
```java
public class SaldoInsuficienteException extends RuntimeException {
    public SaldoInsuficienteException(BigDecimal saldo, BigDecimal pedido) {
        super("Saldo %s é menor que %s".formatted(saldo, pedido));
    }
}
```

**Ler o stack trace.** Leia a primeira linha (o que houve) e ache a primeira linha **do seu código**. Desça até o último "Caused by": costuma ser a origem.

**Enum: lista fechada com superpoderes**
```java
public enum Prioridade {
    BAIXA(1), MEDIA(2), ALTA(3);
    private final int peso;
    Prioridade(int peso) { this.peso = peso; }
    public int peso() { return peso; }
}
```
Melhor que texto solto: `"Alta"` e `"alta"` não se confundem. No banco, guarde o **nome**, não a posição.

**Datas com java.time**

| Classe | Uso |
| --- | --- |
| LocalDate | aniversário, vencimento |
| LocalDateTime | data e hora, sem fuso |
| ZonedDateTime | com fuso |
| Instant | momento exato, para gravar |

`ChronoUnit.DAYS.between(a, b)`, `data.plusDays(7)`. São imutáveis: guarde o retorno. Evite `Date` e `Calendar`.

**Dinheiro: BigDecimal com texto.** `new BigDecimal("0.10")`. Com double, `new BigDecimal(0.1)` já nasce torto. Compare com `compareTo`, porque `equals` acha 2.0 diferente de 2.00. Ao dividir, diga o arredondamento.

**Optional** diz "pode não ter": `repo.findById(id).orElseThrow(...)`. É para retorno, não para atributo.

**Erros comuns:** `catch (Exception e) {}` vazio; usar exceção para fluxo normal; mostrar stack trace ao usuário.

**Cartões**
- Fechar arquivo sozinho? → try-with-resources
- Comparar BigDecimal? → compareTo
- Momento exato para gravar? → Instant

**Exercícios:** (1) Exceção própria para saldo insuficiente.

#### J3.2 Coleções, lambdas e streams
▶ eUUWq0uwPng · 2oQXiY1Cskw · iovHVVwgfYo
Aulas em texto: https://dev.java/learn/api/collections-framework/ · https://dev.java/learn/api/streams/
**Anotação completa**

**Em uma frase:** escolha a coleção pelo que precisa fazer, e use stream para dizer o resultado em vez do passo a passo.

**Qual coleção?**

| Preciso de | Uso |
| --- | --- |
| ordem e repetição | ArrayList |
| sem repetir | HashSet |
| sem repetir e ordenado | TreeSet |
| chave → valor | HashMap |
| chave → valor em ordem de chave | TreeMap |
| chave → valor em ordem de inserção | LinkedHashMap |
| fila ou pilha | ArrayDeque |
| o mais importante primeiro | PriorityQueue |

Declare pelo contrato: `List<String> nomes = new ArrayList<>();`

**Imutáveis:** `List.of(1, 2)`, `Map.of("a", 1)`. Tentar mudar gera `UnsupportedOperationException`.

**Contar com Map:** `mapa.merge(palavra, 1, Integer::sum);`

**Lambda** é uma função sem nome: `x -> x * 2`. **Referência de método:** `Pessoa::nome`. Interfaces funcionais: `Predicate` testa, `Function` transforma, `Consumer` consome, `Supplier` fornece.

**Stream:** origem → etapas → final
```java
List<String> adultos = pessoas.stream()
    .filter(p -> p.idade() >= 18)
    .map(Pessoa::nome)
    .sorted()
    .toList();
```

| Etapa | Faz |
| --- | --- |
| filter | escolhe |
| map | transforma |
| flatMap | abre listas dentro de listas |
| sorted, distinct, limit | ordena, tira repetido, corta |

| Final | Dá |
| --- | --- |
| toList, collect | coleção |
| count, sum, average | número |
| anyMatch, allMatch | sim ou não |
| findFirst | Optional |

**Agrupar**
```java
Map<String, Long> porCidade = pessoas.stream()
    .collect(Collectors.groupingBy(Pessoa::cidade, Collectors.counting()));
```

**Somar números:** `itens.stream().mapToInt(Item::quantidade).sum()`. Para dinheiro: `.map(Item::preco).reduce(BigDecimal.ZERO, BigDecimal::add)`.

**É preguiçoso.** Nada acontece até a etapa final. E um stream só se usa uma vez.

**Ordenar por critério:** `lista.sort(Comparator.comparing(Pessoa::idade).reversed().thenComparing(Pessoa::nome));`

**Quando preferir o `for`:** lógica com muitos passos, `break` ou exceções. Stream é para ficar mais claro, não mais chique.

**Erros comuns:** remover item dentro de `for-each` (`ConcurrentModificationException`; use `removeIf`); contar com ordem no `HashMap`; mudar variável de fora dentro do lambda; usar objeto que muda como chave.

**Cartões**
- Coleção sem repetidos? → Set
- Escolher itens num stream? → filter
- Remover enquanto percorre? → removeIf

**Fontes:** Coleções https://dev.java/learn/api/collections-framework/ · Streams https://dev.java/learn/api/streams/

**Exercícios:** (1) De uma lista de pessoas, os nomes das maiores de 18, em ordem alfabética.

#### J3.3 Threads
▶ v5l30QMKv6c · oWoU0uTEaA0 · uR0zWNqJ5a8 · _GJpaxk-QHY

**Anotação completa**

**Em uma frase:** threads fazem várias coisas ao mesmo tempo, e o perigo está no que elas dividem.

**Concorrência ou paralelismo?** Concorrência é cuidar de várias coisas; paralelismo é executar ao mesmo tempo, em vários núcleos.

**A corrida**
```java
class Contador {
    private int n;
    void mais() { n++; }        // ler, somar, gravar: 3 passos
}
```
Duas threads, 100.000 vezes cada: o total quase nunca dá 200.000.

**Três consertos**
```java
synchronized void mais() { n++; }                 // uma por vez
private final AtomicInteger n = new AtomicInteger();   // n.incrementAndGet()
private final Lock trava = new ReentrantLock();        // lock() e, no finally, unlock()
```
`volatile` faz as outras threads **verem** o valor novo, mas não torna `n++` seguro.

**Não crie thread na mão. Use executor.**
```java
try (var ex = Executors.newVirtualThreadPerTaskExecutor()) {
    Future<String> a = ex.submit(() -> buscar("a"));
    Future<String> b = ex.submit(() -> buscar("b"));
    System.out.println(a.get() + b.get());
}
```
**Threads virtuais** (Java 21 em diante) são leves: milhares esperando rede sem pesar. Para conta pesada, use um grupo fixo, do tamanho dos núcleos.

**CompletableFuture** encadeia: `supplyAsync(...).thenApply(...).exceptionally(...)`.

**Deadlock.** A thread 1 segura A e quer B; a 2 segura B e quer A. Fim. Conserto: todas pegam **na mesma ordem**, ou `tryLock` com tempo.

**Coleções seguras:** `ConcurrentHashMap`, `CopyOnWriteArrayList` (muita leitura, pouca escrita) e `BlockingQueue` (produtor e consumidor).

**A melhor defesa é não dividir.** Objeto imutável não tem corrida.

**Interromper com educação.** `interrupt()` pede; a thread precisa olhar. Se capturar `InterruptedException`, chame `Thread.currentThread().interrupt()`. Os métodos `stop`, `suspend` e `resume` que aparecem em aulas antigas são inseguros e saíram de uso: assista só para conhecer a história.

**wait e notify:** sempre dentro de `synchronized` e com `while`, nunca `if`. No dia a dia, prefira `BlockingQueue`.

**No Spring:** o mesmo controller atende várias pessoas ao mesmo tempo. **Nunca guarde dado do usuário em atributo de controller ou service.**

**Erros comuns:** chamar `run()` em vez de `start()`; travar por mais tempo que o necessário; testar uma vez, funcionar e achar que está certo.

**Cartões**
- start ou run cria a thread? → start
- volatile resolve n++? → não
- Como evitar deadlock? → pegar as travas na mesma ordem

**Exercícios:** (1) Contador com 2 threads, com e sem `synchronized`.

### J4. API com Spring Boot (20h)
📖 3b24e8bf244581b58e91c26c0d84fd1d · 3b24e8bf2445811f84f9fb6f811941d8
Guias oficiais: https://spring.io/guides

#### J4.1 Primeira API
▶ zu2z4F0g91Y · I06nhOKPHrQ · vXz-iQpfjCA · of_GfJlXZPk · Ek89d3qxnTY
➕ wlYvA2b1BWI

**Anotação completa**

**Em uma frase:** Spring Boot monta a estrutura, e você escreve as regras do seu problema.

**Injeção de dependência.** Você não faz `new Service()`; pede no construtor e o Spring entrega. Fica fácil trocar e testar.

**Camadas**
- **Controller:** recebe HTTP e responde
- **Service:** regras
- **Repository:** banco
- **DTO:** o que entra e sai da API

```java
public record NovaTarefa(@NotBlank @Size(max = 120) String titulo) {}
public record TarefaDto(Long id, String titulo, boolean feita) {}

@RestController
@RequestMapping("/tarefas")
class TarefaController {
    private final TarefaService service;
    TarefaController(TarefaService service) { this.service = service; }

    @GetMapping
    List<TarefaDto> listar() { return service.listar(); }

    @GetMapping("/{id}")
    TarefaDto buscar(@PathVariable Long id) { return service.buscar(id); }

    @PostMapping
    ResponseEntity<TarefaDto> criar(@Valid @RequestBody NovaTarefa nova) {
        TarefaDto criada = service.criar(nova);
        return ResponseEntity.created(URI.create("/tarefas/" + criada.id())).body(criada);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void apagar(@PathVariable Long id) { service.apagar(id); }
}
```

**Por que DTO?** Se devolver a entidade, um dia a senha vai junto. E se recebê-la, alguém manda `"admin": true`.

**Erros num lugar só**
```java
@RestControllerAdvice
class Erros {
    @ExceptionHandler(NaoEncontrado.class)
    ProblemDetail naoEncontrado(NaoEncontrado e) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, e.getMessage());
    }
}
```
`ProblemDetail` segue um formato padrão de erro em API (RFC 9457).

**Anotações para lembrar:** `@RestController`, `@Service`, `@Repository`, `@Configuration` e `@Bean`; `@PathVariable` para `/tarefas/5`, `@RequestParam` para `?pagina=2`, `@RequestBody` para o JSON.

**Configuração.** `application.yml` com perfis: `application-dev.yml`, `application-prod.yml`. Senha vem de variável de ambiente: `${DB_SENHA}`.

**Começar:** https://start.spring.io com Web, Validation, Data JPA, PostgreSQL e DevTools.

**Ordem da API de tarefas:** GET lista fixa → service → POST com validação → 404 tratado → banco → testes.

**Erros comuns:** regra no controller; `@Autowired` em atributo em vez de construtor; esquecer `@Valid` e a validação não rodar; responder 200 para tudo.

**Cartões**
- Onde fica a regra de negócio? → service
- O que ativa a validação do DTO? → @Valid
- Código ao criar? → 201

**Fontes:** Spring Guides https://spring.io/guides · Referência https://docs.spring.io/spring-boot/reference/

**Exercícios:** (1) API de tarefas com criar, listar, editar e apagar.

#### J4.2 Banco com JPA e documentação
▶ vr2_rCtbOQI · 8PXIQ6L_WWM · vsri7np-T-k · iMMm93r_baI
📖 3b24e8bf2445814fa54ac840bfc33140
**Anotação completa**

**Em uma frase:** JPA traduz objeto em tabela; ajuda muito, desde que você saiba que SQL ele está fazendo.

**Entidade**
```java
@Entity
public class Tarefa {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 120)
    private String titulo;
    @Enumerated(EnumType.STRING)
    private Prioridade prioridade;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    private Projeto projeto;
    protected Tarefa() {}      // exigido pelo JPA
}
```

**Repositório**
```java
interface TarefaRepository extends JpaRepository<Tarefa, Long> {
    List<Tarefa> findByFeitaFalseOrderByTitulo();

    @Query("select t from Tarefa t join fetch t.projeto where t.feita = false")
    List<Tarefa> pendentesComProjeto();
}
```

**N+1, o vilão.** Busca 100 tarefas (1 consulta) e, ao ler o projeto de cada uma, faz mais 100. Tudo lento, sem erro nenhum. Ligue `spring.jpa.show-sql=true` no desenvolvimento e **conte**. Conserto: `join fetch`, `@EntityGraph` ou consulta que já devolve o DTO.

**Lazy ou eager?** `@ManyToOne` vem eager por padrão: mude para LAZY. Lazy lido fora da transação dá `LazyInitializationException`. Resolva montando o DTO dentro do service.

**Transação.** `@Transactional` no service. Dentro dela, a entidade é **gerenciada**: mudou o campo, o JPA grava no fim, sem chamar `save`. Por padrão, desfaz em `RuntimeException`, não em exceção verificada. E não funciona se um método chama outro da mesma classe, porque pula o proxy.

**Relação nos dois lados.** O dono é quem tem a coluna; o outro usa `mappedBy`. Cuidado com `toString` e JSON em círculo.

**Paginar:** `Page<Tarefa> findAll(Pageable p)`, chamada como `/tarefas?page=0&size=20&sort=titulo`. Defina um tamanho máximo.

**Migrações com Flyway.** `V1__cria_tarefa.sql` em `db/migration`. O banco evolui versionado, como o código. Em produção, `ddl-auto=validate`, nunca `update`. Não edite migração já aplicada: crie a próxima.

**Dois editando juntos.** `@Version` detecta e recusa o segundo, em vez de perder o trabalho do primeiro.

**Documentação.** `springdoc-openapi` gera o Swagger em `/swagger-ui.html`. Proteja em produção.

**Erros comuns:** enum gravado por posição; `ddl-auto=create` no banco errado; devolver entidade no JSON; `findAll()` em tabela enorme.

**Cartões**
- Uma consulta por item? → N+1
- Onde vai @Transactional? → no service
- ddl-auto em produção? → validate

**Fontes:** Spring Data JPA https://docs.spring.io/spring-data/jpa/reference/ · Vlad Mihalcea https://vladmihalcea.com/

**Exercícios:** (1) Ligar a API ao PostgreSQL e criar um relacionamento.

### J5. Segurança e testes (16h)
📖 3b24e8bf2445813ea516e960e4e083f9 · 3b24e8bf2445819b8524e4c4cd85a445

#### J5.1 Login, JWT e testes
▶ BmzJ43xMweA · WFZor9kVrf0 · rBdPPHq7REw · T6ChO8LQxRE
Testes: https://spring.io/guides/gs/testing-web
**Anotação completa**

**Em uma frase:** segurança responde "quem é?" e "pode?", e teste garante que a resposta continua certa amanhã.

**O caminho no Spring Security.** O pedido passa por uma fila de filtros antes do controller: autentica, guarda quem é, confere a permissão.

```java
@Bean
SecurityFilterChain seguranca(HttpSecurity http) throws Exception {
    return http
        .csrf(c -> c.disable())      // só para API sem cookie de sessão
        .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
        .authorizeHttpRequests(a -> a
            .requestMatchers(HttpMethod.POST, "/login", "/usuarios").permitAll()
            .requestMatchers("/admin/**").hasRole("ADMIN")
            .anyRequest().authenticated())
        .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()))
        .build();
}
@Bean
PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
```
`anyRequest().authenticated()` no fim: o que você esquecer fica fechado, não aberto.

**JWT** = cabeçalho.dados.assinatura. **Qualquer um lê os dados**; só não consegue alterar sem quebrar a assinatura. Regras:
- Validade curta, 5 a 15 minutos, com token de renovação que pode ser revogado
- Confira assinatura, validade, emissor e destinatário
- Fixe o algoritmo aceito
- Chave longa, fora do código
- No navegador, cookie `HttpOnly` costuma ser mais seguro que `localStorage`; aí o CSRF volta a importar

**Sessão ou JWT?** Site comum: sessão, mais simples e fácil de encerrar. Várias APIs ou aplicativo: token.

**OAuth 2.0** delega acesso; **OpenID Connect** acrescenta identidade. É o "entrar com Google".

**O dono, sempre.** Papel não basta:
```java
Tarefa t = repo.findByIdAndDonoId(id, usuarioId).orElseThrow(NaoEncontrado::new);
```
Responder 404 para item alheio evita confirmar que ele existe.

**Testes: três níveis**
```java
// unitário, com Mockito
@ExtendWith(MockitoExtension.class)
class TarefaServiceTest {
    @Mock TarefaRepository repo;
    @InjectMocks TarefaService service;

    @Test
    void naoEncontraTarefaDeOutraPessoa() {
        when(repo.findByIdAndDonoId(1L, 99L)).thenReturn(Optional.empty());
        assertThrows(NaoEncontrado.class, () -> service.buscar(1L, 99L));
    }
}
```
- **De web:** `@WebMvcTest` com `MockMvc`: status, JSON e validação.
- **De integração:** `@SpringBootTest` com **Testcontainers**, que sobe um PostgreSQL de verdade no Docker.

**Preparar, agir, conferir.** Um motivo para falhar por teste. Nome que conta a história.

**Testes de segurança que valem ouro:** sem token → 401; papel errado → 403; item de outro → 404; token vencido → 401; campo extra `admin` → ignorado.

**Erros comuns:** segredo no Git; JWT de 30 dias; testar o mock em vez da regra; só testar o caminho feliz.

**Cartões**
- JWT é secreto? → não, só assinado
- Sem token, qual código? → 401
- Banco real em teste? → Testcontainers

**Fontes:** Spring Security https://docs.spring.io/spring-security/reference/ · OWASP JWT https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html · Testcontainers https://java.testcontainers.org/

**Exercícios:** (1) Garantir com teste que um usuário não lê dado de outro.

### J6. Colocar no ar (14h)
📖 3b24e8bf2445815d8b79e7ad6564d53e · 3b24e8bf2445810e8dfec8647f847865 · 3b24e8bf244581ba8d26db4050f0b29d

#### J6.1 Docker, automação e projeto
▶ ntbpIfS44Gw · DdoncfOdru8 · F51HlrEeedw
➕ df_WMXk7JxE
Guias: https://docs.docker.com/get-started/ · https://learn.microsoft.com/pt-br/training/paths/github-actions/
**Anotação completa**

**Em uma frase:** colocar no ar é fazer funcionar igual em qualquer lugar, sozinho, e saber quando algo quebra.

**Docker.** Imagem é a receita congelada; container é ela rodando. Volume guarda dados fora do container. Rede deixa um falar com o outro pelo nome.

**Dockerfile em duas etapas**
```dockerfile
FROM eclipse-temurin:21-jdk AS build
WORKDIR /app
COPY .mvn/ .mvn/
COPY mvnw pom.xml ./
RUN ./mvnw -q dependency:go-offline
COPY src ./src
RUN ./mvnw -q package -DskipTests

FROM eclipse-temurin:21-jre
WORKDIR /app
RUN useradd --system app
COPY --from=build /app/target/*.jar app.jar
USER app
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```
A segunda etapa leva só o necessário: menor e mais segura. Copiar o `pom.xml` antes do código aproveita o cache. `USER app` evita rodar como root. Os testes ficam para o CI.

**Compose: API e banco juntos**
```yaml
services:
  api:
    build: .
    ports: ["8080:8080"]
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://banco:5432/app
      SPRING_DATASOURCE_USERNAME: app
      SPRING_DATASOURCE_PASSWORD: ${DB_SENHA}
    depends_on:
      banco: { condition: service_healthy }
  banco:
    image: postgres:17
    environment:
      POSTGRES_DB: app
      POSTGRES_USER: app
      POSTGRES_PASSWORD: ${DB_SENHA}
    volumes: ["dados:/var/lib/postgresql/data"]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app"]
      interval: 5s
volumes: { dados: {} }
```
Dentro do container, `localhost` é ele mesmo. O banco se chama `banco`.

**CI com GitHub Actions**
```yaml
name: ci
on: [push, pull_request]
permissions: { contents: read }
jobs:
  testes:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with: { distribution: temurin, java-version: 21, cache: maven }
      - run: ./mvnw -B verify
```
Integração contínua testa a cada mudança; entrega contínua deixa pronto para publicar. Confira a versão atual de cada ação.

**Segurança da entrega:** segredos em Secrets; Dependabot para dependências; scanner de imagem (Trivy); permissão mínima no fluxo; **SBOM**, a lista de ingredientes.

**Enxergar em produção**
- **Logs** estruturados, sem senha nem dado pessoal
- **Métricas:** tempo, erros, memória
- **Rastros:** o caminho entre serviços
- **Saúde:** `/actuator/health`. Não exponha os outros endpoints do Actuator.

**Subir sem medo:** versão marcada, migração compatível com a versão anterior e volta testada.

**Projeto final: gestão de incidentes de segurança**
1. Usuários com papéis: analista, líder, administrador
2. Incidente: título, gravidade, estado, responsável, linha do tempo
3. Regra: só avança de estado na ordem certa
4. Auditoria: quem mudou o quê e quando, sem apagar
5. Busca com filtro e paginação
6. Testes de acesso, Docker, CI, Swagger
7. README com desenho, como rodar e decisões

Junta tudo: Java, banco, segurança e o olhar de Blue Team. É o projeto para mostrar em entrevista.

**Erros comuns:** `latest` na imagem; senha no Dockerfile, que fica gravada na camada; banco sem volume; container como root.

**Cartões**
- Dados do banco somem ao recriar? → faltou volume
- Por que duas etapas? → imagem menor e com menos superfície de ataque
- Entre containers, uso localhost? → não, o nome do serviço

**Fontes:** Docker https://docs.docker.com/get-started/ · GitHub Actions https://docs.github.com/pt/actions · The Twelve-Factor App https://12factor.net/pt_br/

**Exercícios:** (1) Projeto final: API segura de gestão de incidentes, com login, PostgreSQL, testes, Docker e README. Junta Java com Blue Team.

**Provas gratuitas:** https://www.hackerrank.com/skills-verification/java_basic · https://www.hackerrank.com/skills-verification/rest_api_intermediate

---

## 2.5.5 Biblioteca (consulta, sem check obrigatório)

Lista recolhida, com busca. São os outros materiais do meu cronograma antigo.

- **Base:** Nand2Tetris https://www.nand2tetris.org/ · Missing Semester https://missing.csail.mit.edu/2026/ · CS50P https://cs50.harvard.edu/python/ · Pro Git https://git-scm.com/book/pt-br/v2 · MIT matemática discreta https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/ · Use The Index, Luke https://use-the-index-luke.com/ · PostgreSQL https://www.postgresql.org/docs/current/tutorial.html
- **IA:** An Introduction to Statistical Learning https://www.statlearning.com/ · Interpretable ML https://christophm.github.io/interpretable-ml-book/ · Deep Learning https://www.deeplearningbook.org/ · Álgebra linear, 3Blue1Brown https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab · StatQuest https://www.youtube.com/playlist?list=PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF
- **Blue Team:** Hackers do Bem https://hackersdobem.org.br/formacao · SC-900 https://learn.microsoft.com/pt-br/training/courses/sc-900t00 · Security Onion https://docs.securityonion.net/en/3/main/introduction/ · MISP https://www.misp-project.org/documentation/ · YARA https://yara.readthedocs.io/en/latest/
- **Forense:** OpenLearn https://www.open.edu/openlearn/science-maths-technology/digital-forensics/content-section-0 · Autopsy https://www.autopsy.com/ · 13Cubed https://www.youtube.com/@13Cubed · OpenSecurityTraining2 https://opensecuritytraining.info/
- **Java:** Maratona Java, DevDojo https://www.youtube.com/playlist?list=PL62G310vn6nFIsOCC0H-C2infYgwm8SWW · Spring Boot https://docs.spring.io/spring-boot/reference/
- **Idiomas:** TV5MONDE https://apprendre.tv5monde.com/ · RFI https://francaisfacile.rfi.fr/fr/podcasts/journal-en-fran%C3%A7ais-facile/ · BBC https://www.bbc.co.uk/learningenglish
- **Pesquisa e escrita:** Metodologia Científica, Univesp https://integra.univesp.br/courses/1906/modules · Zotero https://www.zotero.org/support/quick_start_guide

