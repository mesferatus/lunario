# Java essencial
resumo: Tipos, laços, métodos, arrays e recursão até o primeiro programa inteiro.
modulo: J1
# O que você vai saber fazer
Escrever um programa de console com métodos pequenos, ler uma mensagem de erro e entender a recursão pela pilha.
# *
# Caso resolvido: o maior valor de um array
**O problema.** Achar o maior número de um array.

**1. Casos.** Um elemento, todos negativos, vazio.

**2. Erro comum.** Começar com `maior = 0`: com todos negativos, devolve 0, que nem está lá.

**3. O código.**

```java
static int maior(int[] xs) {
    if (xs.length == 0) {
        throw new IllegalArgumentException("array vazio");
    }
    int maior = xs[0];
    for (int x : xs) {
        if (x > maior) {
            maior = x;
        }
    }
    return maior;
}
```


**4. Rastreie.** {−3, −8, −1}: começa em −3, fica em −3, termina em −1.

**5. E o vazio?** Não existe maior de nada. Avisar é melhor que inventar um número.
# Teste-se
**1.** Quanto vale `7 / 2` em Java? *Resposta:* 3. Os dois são inteiros. `7 / 2.0` dá 3,5.

**2.** Por que não usar `==` com String? *Resposta:* compara se é o mesmo objeto. Use `equals`.

**3.** O que falta numa recursão que estoura a pilha? *Resposta:* o caso base, ou um passo que chegue nele.

**4.** `int[] b = a;` copia o array? *Resposta:* não. São dois nomes para o mesmo array. Use `a.clone()`.
# Folha para consultar
- `int` vai até 2.147.483.647 e dá a volta sem avisar.
- Índices de 0 a length − 1.
- Leia o erro de cima para baixo e pare na primeira linha que é sua.
- Dinheiro: `BigDecimal`, criado a partir de texto.
