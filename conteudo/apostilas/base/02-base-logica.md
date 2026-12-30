# Lógica e algoritmos
resumo: Transformar um problema em passos que o computador consegue seguir.
modulo: B2
# O que você vai saber fazer
Ler um enunciado, separar entrada, processo e saída, e escrever um algoritmo que funciona também nos casos estranhos.

**Roteiro para qualquer exercício**
- Diga com suas palavras o que entra e o que sai.
- Resolva um exemplo na mão.
- Escreva os passos que você seguiu.
- Teste com o menor caso, o maior e um inválido.
# *
# Caso resolvido: média sem quebrar
**O problema.** Ler notas até a pessoa digitar −1 e mostrar a média.

**1. Entrada e saída.** Entram números; sai um número com a média.

**2. Exemplo na mão.** 7, 8, −1: a média é 7,5. O −1 não conta.

**3. O caso estranho.** E se a primeira entrada já for −1? A divisão por zero quebra. Esse teste vem antes do código.

**4. O código.**

```python
soma = 0
quantas = 0
while True:
    nota = float(input('Nota (-1 encerra): '))
    if nota == -1:
        break
    soma += nota
    quantas += 1

if quantas == 0:
    print('Nenhuma nota.')
else:
    print(f'Média: {soma / quantas:.1f}')
```

**5. Confira com a tabela de rastreio.** Escreva o valor de cada variável a cada volta: (7, 1), (15, 2). A média é 15/2 = 7,5.
# Teste-se
**1.** Quantas vezes roda um laço de i = 0 até i < 5? *Resposta:* 5: 0, 1, 2, 3 e 4.

**2.** Como trocar os valores de a e b? *Resposta:* com uma terceira variável, ou `a, b = b, a` em Python.

**3.** Qual o erro de "se idade > 18" para maiores de idade? *Resposta:* deixa de fora quem tem exatamente 18. Use >=.

**4.** Uma função que imprime é igual a uma que devolve? *Resposta:* não. Só a que devolve pode ser usada em outra conta.
# Folha para consultar
- E: as duas precisam ser verdade. OU: basta uma.
- Negação de "a E b" é "não a OU não b".
- Laço com contador: sei quantas vezes. Laço com condição: não sei.
- Erro de um a mais ou a menos: teste a primeira e a última volta.
