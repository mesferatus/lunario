# Estruturas de dados e complexidade
resumo: Escolher a estrutura certa e prever se o código aguenta crescer.
modulo: B3
# O que você vai saber fazer
Olhar um problema, dizer qual estrutura resolve e estimar o custo antes de escrever.

| Preciso de… | Estrutura | Custo típico |
| --- | --- | --- |
| acessar pela posição | vetor | O(1) |
| achar pela chave | tabela hash | O(1) em média |
| o último que entrou | pilha | O(1) |
| o primeiro que entrou | fila | O(1) |
| sempre o menor | heap | O(log n) |
| dados em ordem | árvore balanceada | O(log n) |
| caminhos e ligações | grafo com BFS ou DFS | O(V + A) |
# *
# Caso resolvido: achar repetidos
**O problema.** Uma lista tem 1 milhão de números. Há algum repetido?

**1. Primeira ideia.** Comparar todos com todos: n²/2, cerca de 5 · 10¹¹ comparações. Inviável.

**2. Segunda ideia.** Ordenar e olhar vizinhos: O(n log n), cerca de 20 milhões de passos.

**3. Terceira ideia.** Guardar os vistos num conjunto: O(n), usando mais memória.

```python
def tem_repetido(xs):
    vistos = set()
    for x in xs:
        if x in vistos:
            return True
        vistos.add(x)
    return False
```

**4. Escolha.** Com memória sobrando, a terceira. Com memória curta, a segunda. Essa troca entre tempo e memória é o que se espera ouvir numa entrevista.

**5. Teste.** Lista vazia, um elemento, repetido no começo e repetido no fim.
# Teste-se
**1.** A busca binária funciona em lista desordenada? *Resposta:* não. Ela descarta metade confiando na ordem.

**2.** Dois laços, um depois do outro, dão O(n²)? *Resposta:* não. Dão O(n). Só o aninhado multiplica.

**3.** Qual percurso acha o menor caminho sem pesos? *Resposta:* BFS, em largura.

**4.** Quando a tabela hash fica lenta? *Resposta:* quando muitas chaves caem na mesma posição.
# Folha para consultar
- O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ).
- Com n = 10⁵: O(n²) já passa do tempo; O(n log n) passa folgado.
- Recursão precisa de caso base e de um passo que chega nele.
- Programação dinâmica: subproblemas que se repetem, guardados numa tabela.
