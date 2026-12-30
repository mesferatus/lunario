# Avaliar e melhorar modelos
resumo: Escolher a métrica que combina com o problema e levar o modelo até o uso real.
modulo: I2
# O que você vai saber fazer
Ler uma matriz de confusão, escolher o corte de decisão pelo custo do erro e perceber quando um modelo em uso começou a piorar.
# *
# Caso resolvido: 99% de acerto que não serve
**A situação.** Entre 10.000 transações, 100 são fraude. O modelo marca 150 e acerta 80 delas.

**1. Matriz.** Acertou 80 fraudes, perdeu 20, acusou 70 inocentes e liberou certo 9.830.

**2. Acurácia.** (80 + 9.830)/10.000 = 99,1%. Parece ótimo. Um modelo que nunca acusa ninguém teria 99%.

**3. Precisão.** 80/150 ≈ 53%: de cada duas acusações, uma está errada.

**4. Revocação.** 80/100 = 80%: uma em cada cinco fraudes passa.

**5. F1.** 2 · 0,533 · 0,8/(0,533 + 0,8) = 0,64.

**6. Decisão pelo custo.** Se uma fraude perdida custa R$ 500 e uma acusação errada custa R$ 10, o custo hoje é 20 · 500 + 70 · 10 = R$ 10.700. Baixar o corte e perder só 10, acusando 300 errado, dá R$ 8.000. Vale a pena.
# Teste-se
**1.** Exame de triagem de doença grave: precisão ou revocação? *Resposta:* revocação. Perder um caso custa mais que repetir o exame.

**2.** Por que validação cruzada? *Resposta:* usa todos os dados para validar e mostra quanto o resultado varia.

**3.** Dados ordenados no tempo podem ser embaralhados? *Resposta:* não. O modelo veria o futuro.

**4.** O que é um modelo calibrado? *Resposta:* entre os casos a que ele dá 70%, cerca de 70% acontecem.
# Folha para consultar
- Precisão: dos que acusei, quantos eram. Revocação: dos que eram, quantos achei.
- Classes desiguais: olhe a curva precisão-revocação, não só a acurácia.
- Bagging reduz variância. Boosting reduz viés.
- Em uso: vigie a entrada, a saída e, quando chegar, o resultado verdadeiro.
