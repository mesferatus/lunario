# Python e Git
resumo: Escrever código que outra pessoa entende, testar e guardar a história.
modulo: B4
# O que você vai saber fazer
Criar um projeto pequeno em Python com ambiente próprio, testes e histórico no Git, e desfazer um erro sem desespero.
# *
# Caso resolvido: do arquivo solto ao projeto
**A situação.** Você tem um script que lê gastos de um CSV e soma por categoria.

**1. Separe a conta da leitura.** Uma função que recebe uma lista é fácil de testar; uma que abre arquivo, não.

```python
from collections import defaultdict

def somar(gastos):
    total = defaultdict(float)
    for categoria, valor in gastos:
        total[categoria] += valor
    return dict(total)
```

**2. Teste.**

```python
def test_soma_por_categoria():
    gastos = [('casa', 10.0), ('lazer', 5.0), ('casa', 2.5)]
    assert somar(gastos) == {'casa': 12.5, 'lazer': 5.0}

def test_lista_vazia():
    assert somar([]) == {}
```

**3. Guarde em passos pequenos.** `git add`, depois `git commit -m "Soma gastos por categoria"`. Um commit, uma ideia.

**4. Trabalhe num ramo.** `git switch -c relatorio`. Se der errado, o principal continua bom.

**5. Errou?** Antes do commit: `git restore arquivo`. Já enviado: `git revert <commit>`, que desfaz criando um commit novo.
# Teste-se
**1.** Por que `def f(x, lista=[])` é perigoso? *Resposta:* a lista é criada uma vez só e fica compartilhada entre as chamadas. Use None.

**2.** Qual a diferença entre `git fetch` e `git pull`? *Resposta:* fetch só traz; pull traz e junta.

**3.** Uma senha foi para o repositório. Apagar o arquivo resolve? *Resposta:* não, ela continua no histórico. Troque a senha.

**4.** Para que serve o ambiente virtual? *Resposta:* cada projeto fica com as próprias versões de bibliotecas.
# Folha para consultar
- `python -m venv .venv` cria o ambiente. `pip freeze` lista as versões.
- Lista muda, tupla não. Dicionário acha pela chave. Conjunto não repete.
- `git status` antes de tudo. `git log --oneline` para ver a história.
- `git reset --hard` apaga trabalho não salvo. Pense duas vezes.
