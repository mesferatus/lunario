# Orientação a objetos
resumo: Classes que protegem o próprio estado e trocam de comportamento sem uma fila de if.
modulo: J2
# O que você vai saber fazer
Modelar uma conta, um pagamento ou um pedido em classes que não deixam o objeto ficar inválido.
# *
# Caso resolvido: tirar o if do pagamento
**A situação.** O método `pagar` tem um if para cada forma: Pix, cartão, boleto. Cada novidade mexe nele.

**1. O que muda.** A forma de cobrar. O que não muda: pedir uma cobrança de certo valor.

**2. Dê nome ao que não muda.**

```java
interface FormaDePagamento {
    Recibo cobrar(BigDecimal valor);
}

final class Pix implements FormaDePagamento {
    public Recibo cobrar(BigDecimal valor) {
        return new Recibo("PIX", valor);
    }
}

record Recibo(String forma, BigDecimal valor) {}
```


**3. Quem usa não sabe qual é.** `forma.cobrar(total)` serve para todas.

**4. Novidade.** Uma classe nova, sem tocar nas que já funcionam.

**5. Quando não fazer.** Com duas formas que nunca mudam, o if é mais claro. Interface tem custo de leitura.
# Teste-se
**1.** Herança ou composição para "carro tem motor"? *Resposta:* composição. Herança é para "é um".

**2.** Sobrescrevi `equals`. Falta o quê? *Resposta:* `hashCode`. Sem ele, HashMap e HashSet não acham o objeto.

**3.** Um getter que devolve a lista interna quebra o encapsulamento? *Resposta:* sim. Devolva `List.copyOf(itens)`.

**4.** Interface ou classe abstrata? *Resposta:* interface para o contrato; abstrata quando há estado ou código comum.
# Folha para consultar
- Campo privado, validação no construtor.
- `record` para dados que não mudam.
- `sealed` quando você conhece todos os casos.
- Troque herança funda por peças pequenas.
