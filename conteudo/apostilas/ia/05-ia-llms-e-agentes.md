# LLMs e agentes
resumo: Como os modelos de linguagem funcionam, quando buscar em documentos e quando ajustar.
modulo: I5
# O que você vai saber fazer
Montar um sistema que responde com base em documentos, medir se ele presta e decidir entre prompt, RAG e ajuste fino.

| Falta… | Use |
| --- | --- |
| instrução clara | prompt melhor, com exemplos |
| informação nova ou particular | RAG |
| formato ou estilo constante | ajuste fino |
| agir em outro sistema | ferramentas, com limites |
# *
# Caso resolvido: o RAG que responde errado
**A situação.** O assistente diz que o prazo de troca é 30 dias. O manual diz 7.

**1. Olhe o que foi recuperado.** O trecho certo estava entre os escolhidos? Esta pergunta separa os dois tipos de defeito.

**2. Não estava: defeito na busca.** O trecho foi cortado no meio da tabela? A pergunta usa outra palavra? Teste cortes maiores com sobreposição, busca por palavra junto da busca por significado e uma reordenação no fim.

**3. Estava: defeito na geração.** Havia dois manuais, um antigo? Guarde a data e filtre. Peça a resposta com citação do trecho.

**4. Meça.** Monte 50 perguntas com resposta e trecho esperados. Conte em quantas o trecho certo está entre os 5 primeiros, e em quantas a resposta se apoia nele.

**5. Permita o "não sei".** Sem trecho que sustente, a resposta certa é dizer que não encontrou.
# Teste-se
**1.** Temperatura 0 garante a verdade? *Resposta:* não. Só deixa a escolha mais previsível.

**2.** Por que o modelo inventa referências? *Resposta:* ele gera o texto mais provável, e uma referência falsa pode ser provável.

**3.** O que um agente com acesso a e-mail não deve fazer sozinho? *Resposta:* enviar para fora sem confirmação.

**4.** Para que serve a quantização? *Resposta:* usa menos bits por peso: menos memória, com alguma perda.
# Folha para consultar
- Token não é palavra. Em português, uma palavra costuma ter mais de um.
- Janela de contexto cheia: o meio costuma ser menos lembrado.
- LoRA treina só matrizes pequenas ao lado dos pesos.
- Avalie com casos fixos antes e depois de cada mudança.
