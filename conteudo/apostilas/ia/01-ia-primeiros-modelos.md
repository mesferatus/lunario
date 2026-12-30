# Primeiros modelos de IA
resumo: O que é aprender com dados, e os modelos simples que ainda resolvem muita coisa.
modulo: I1
# O que você vai saber fazer
Dizer se um problema é de classificação, regressão ou agrupamento, separar treino e teste e treinar um modelo simples que sirva de comparação para os seguintes.
# *
# Caso resolvido: prever o preço de um imóvel
**1. Pergunta.** A saída é um número: regressão.

**2. Linha de base.** Antes de qualquer modelo, preveja sempre a mediana. Se o modelo não ganhar disso, não aprendeu nada.

**3. Separe.** 80% treino e 20% teste, antes de olhar os dados com calma.

**4. Modelo.**

```python
from sklearn.compose import make_column_transformer
from sklearn.linear_model import LinearRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

preparo = make_column_transformer(
    (StandardScaler(), ['area', 'quartos']),
    (OneHotEncoder(handle_unknown='ignore'), ['bairro']),
)
modelo = make_pipeline(preparo, LinearRegression())
```

**5. Leia o erro na unidade certa.** Erro médio de R$ 40 mil: é muito? Depende do preço típico.

**6. Procure onde erra.** Se erra sempre para menos nos caros, falta uma variável, ou a relação não é uma reta.
# Teste-se
**1.** 99% de acerto no treino e 70% no teste. O que é? *Resposta:* sobreajuste. O modelo decorou.

**2.** Posso escalar os dados antes de separar o teste? *Resposta:* não. A média do teste vazaria para o treino.

**3.** Qual modelo mostra a decisão passo a passo? *Resposta:* a árvore de decisão.

**4.** Por que o Naive Bayes é "ingênuo"? *Resposta:* supõe que as palavras, ou variáveis, são independentes entre si.
# Folha para consultar
- Treino ensina, validação escolhe, teste mede uma vez só.
- Pouco dado ou muita variável: regularize.
- Comece simples. Só complique se ganhar da linha de base.
