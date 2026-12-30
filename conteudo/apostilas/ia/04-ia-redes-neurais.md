# Redes neurais
resumo: Do neurônio ao Transformer e à difusão, com o gradiente feito à mão uma vez.
modulo: I4
# O que você vai saber fazer
Seguir o gradiente por uma rede pequena, ler uma curva de treino e explicar o que uma convolução e uma camada de atenção fazem.
# *
# Caso resolvido: um passo de treino à mão
**A rede.** Um neurônio sem ativação: ŷ = w x + b. Dado x = 2 e y = 7. Começo: w = 1, b = 0. Erro: L = (ŷ − y)². Taxa 0,05.

**1. Ida.** ŷ = 2. L = 25.

**2. Volta.** dL/dŷ = 2(ŷ − y) = −10. dL/dw = −10 · 2 = −20. dL/db = −10.

**3. Passo.** w = 1 + 0,05 · 20 = 2. b = 0 + 0,05 · 10 = 0,5.

**4. Confira.** ŷ = 2 · 2 + 0,5 = 4,5. L = 6,25. Caiu de 25 para 6,25.

**5. E com taxa 0,5?** w = 11, b = 5, ŷ = 27, L = 400. O passo foi grande demais e o erro explodiu.

**A lição.** Uma rede de bilhões de pesos faz exatamente isto, com a regra da cadeia passando por muitas camadas.
# Teste-se
**1.** O erro de treino cai e o de validação sobe. O que fazer? *Resposta:* parar antes, regularizar ou conseguir mais dados.

**2.** Sem função de ativação, dez camadas valem quanto? *Resposta:* uma. Composição de retas é reta.

**3.** Para que servem as conexões residuais? *Resposta:* deixam o gradiente chegar às primeiras camadas.

**4.** O que a atenção calcula? *Resposta:* quanto cada posição deve olhar para as outras, e a média ponderada delas.
# Folha para consultar
- Atenção: softmax(QKᵀ/√d) V.
- Convolução: saída (n + 2p − k)/s + 1, arredondada para baixo.
- Gradiente explode: corte a norma. Some: residual e normalização.
- Laço em PyTorch: zerar, prever, medir, `backward()`, `step()`.
