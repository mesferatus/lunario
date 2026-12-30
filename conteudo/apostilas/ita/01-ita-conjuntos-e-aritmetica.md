# Conjuntos e aritmética
resumo: Contar sem repetir, taxas de trabalho, porcentagem, divisibilidade e suficiência de dados.
modulo: ita-1
# O que cai e como reconhecer
Este é o assunto que mais aparece na prova: quase toda edição traz de duas a quatro questões de taxas, porcentagem ou contagem de múltiplos. São as mais rápidas de ganhar, porque a conta é curta. O que decide é montar a equação certa.

| A questão fala de… | Pense em… |
| --- | --- |
| "juntos fazem em…", bombas, torneiras | somar taxas, nunca tempos |
| "sobe x% e depois cai y%" | multiplicar fatores |
| velocidade média, trechos | espaço total sobre tempo total |
| "quantos não são múltiplos de…" | inclusão e exclusão |
| "algarismo das unidades", "resto" | ciclo das potências |
| "I basta? II basta?" | testar cada uma sozinha antes de juntar |

**Ordem de estudo:** leia um capítulo, faça os exercícios dele sem olhar a resolução e só depois siga. As questões de prova ficam no fim, para juntar tudo.
# Conjuntos | 1.1
**Pergunta que guia o capítulo:** como contar quem está em pelo menos um grupo sem contar ninguém duas vezes? Desenhe o diagrama e preencha sempre do centro para fora.
# Divisibilidade, primos, MDC e MMC | 1.2
**Pergunta que guia o capítulo:** a situação pede o maior pedaço que cabe (MDC) ou o primeiro encontro (MMC)? Fatorar os números responde as duas.
# Razão, porcentagem e taxas | 1.3
**Pergunta que guia o capítulo:** quanto é feito em **uma** hora? Quem escreve essa linha antes de qualquer conta quase nunca erra.
# Congruências e inteiros | 1.4
**Pergunta que guia o capítulo:** o que sobra na divisão? Restos se somam e se multiplicam, e isso troca números enormes por números pequenos.
# Suficiência de dados e lógica | 1.5
**Pergunta que guia o capítulo:** com isso, a resposta é **única**? Você não precisa calcular o valor, só saber se ele fica determinado.
# Questões comentadas no estilo da prova
**Questão 1. Duas máquinas e uma parada.** A máquina X faz um lote em 10 h e a Y, em 15 h. Começam juntas, mas X para depois de 4 h. Em quanto tempo, ao todo, o lote fica pronto?
- Taxas: X faz 1/10 e Y faz 1/15 por hora. Juntas: 3/30 + 2/30 = 1/6.
- Em 4 h, fazem 4/6 = 2/3 do lote. Falta 1/3.
- Y sozinha: (1/3) ÷ (1/15) = 5 h.
- Total: 9 h.
**O que a questão testa:** separar em etapas. Em cada etapa, taxa vezes tempo dá a parte feita.

**Questão 2. Porcentagem com volta.** Um equipamento perdeu 20% do valor no primeiro ano. Quanto precisa subir no segundo para voltar ao preço inicial?
- Suponha 100. Depois da queda, 80.
- De 80 para 100 são 20 sobre 80: 25%.
**Armadilha:** responder 20%. A base mudou de 100 para 80.

**Questão 3. Múltiplos.** Quantos inteiros de 1 a 300 são múltiplos de 4 ou de 6, mas não dos dois?
- Múltiplos de 4: 75. De 6: 50. Dos dois, isto é, de 12: 25.
- Só de 4: 50. Só de 6: 25. Total: 75.
**Armadilha:** usar 24 no lugar de 12. O MMC de 4 e 6 é 12.

**Questão 4. Resto de potência.** Qual o resto de 7²⁰²⁶ na divisão por 10?
- Últimos algarismos: 7, 9, 3, 1. O ciclo tem 4.
- 2026 = 4 · 506 + 2: vale o segundo do ciclo.
- Resto 9.

**Questão 5. Suficiência.** Quanto custa um caderno? I: 3 cadernos e 2 canetas custam 34. II: 3 cadernos custam 24 a mais que uma caneta.
- I sozinha: uma equação e duas incógnitas. Não basta.
- II sozinha: também não.
- Juntas: 3c + 2k = 34 e 3c − k = 24. São duas equações independentes: há resposta única. Pare aqui, a resposta é "as duas juntas".
- Se quiser conferir: subtraindo, 3k = 10. O preço da caneta sai quebrado, 10/3, mas é único. É isso que importa.
# Folha de véspera
**Fórmulas**
- |A ∪ B| = |A| + |B| − |A ∩ B|. Com três: soma os três, tira os pares e devolve o trio.
- Subconjuntos: 2ⁿ. Divisores de p^a · q^b: (a + 1)(b + 1).
- MDC · MMC = produto dos dois números.
- Juntos: 1/t = 1/a + 1/b. Ralo entra com menos.
- Sobe p% e cai p%: perde (p/100)².

**Antes de marcar, confira**
- Somei tempos em vez de taxas?
- A porcentagem é sobre qual valor?
- A média de velocidade foi feita com o tempo total?
- Em "ou", tirei quem contei duas vezes?
- Em suficiência, testei cada informação **sozinha**?
