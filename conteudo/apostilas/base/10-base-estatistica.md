# Estatística e probabilidade
resumo: Resumir dados, medir incerteza e não se enganar com um resultado bonito.
modulo: B10
# O que você vai saber fazer
Descrever uma amostra, dizer quanto confiar numa média e escolher um teste. É a base de IA e da pesquisa do mestrado.
# *
# Caso resolvido: o modelo novo é melhor?
**A situação.** O modelo antigo acerta 80% e o novo, 84%, cada um em 200 exemplos diferentes.

**1. Diferença.** 0,04.

**2. Erro padrão.** √(0,80 · 0,20/200 + 0,84 · 0,16/200) = √(0,0008 + 0,000672) ≈ 0,038.

**3. Intervalo de 95%.** 0,04 ± 1,96 · 0,038 = de −0,035 a 0,115.

**4. Leitura.** O zero está dentro. Com esses dados, não dá para afirmar que o novo é melhor. Também não dá para afirmar que é igual.

**5. O que fazer.** Mais exemplos: com 2.000 em cada, o erro padrão cai para 0,012 e a mesma diferença passaria a contar. Ou avaliar os dois modelos nos **mesmos** exemplos e usar um teste pareado, que enxerga diferenças menores.
# Teste-se
**1.** Salários: média ou mediana? *Resposta:* mediana. Poucos valores enormes puxam a média.

**2.** p = 0,03 quer dizer 3% de chance de a hipótese nula ser verdadeira? *Resposta:* não. É a chance de um resultado assim, ou mais extremo, **se** ela fosse verdadeira.

**3.** Correlação prova causa? *Resposta:* não. Pode haver um terceiro fator.

**4.** Testei 20 hipóteses e uma deu p < 0,05. Achei algo? *Resposta:* em 20 testes, espera-se um falso por acaso. Corrija pelo número de testes.
# Folha para consultar
- Desvio padrão: espalhamento dos dados. Erro padrão: incerteza da média, s/√n.
- Para dividir o erro por 2, use 4 vezes mais dados.
- Bayes: P(A | B) = P(B | A) · P(A)/P(B).
- Relate o tamanho do efeito e o intervalo, não só o p.
