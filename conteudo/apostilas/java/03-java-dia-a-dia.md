# Java do dia a dia
resumo: Exceções, coleções, streams, threads e o que a JVM faz por baixo.
modulo: J3
# O que você vai saber fazer
Escolher a coleção certa, escrever um stream legível, dividir trabalho em threads e investigar lentidão com medida.

| Preciso de… | Uso |
| --- | --- |
| lista com acesso pela posição | ArrayList |
| achar pela chave | HashMap |
| chave em ordem | TreeMap |
| sem repetidos | HashSet |
| fila ou pilha | ArrayDeque |
| mapa usado por várias threads | ConcurrentHashMap |
# *
# Caso resolvido: o contador que perde números
**A situação.** Mil tarefas somam 1 cada uma num contador. O total às vezes dá 987.

**1. Por quê.** `total++` são três passos: ler, somar e gravar. Duas threads leem o mesmo valor e uma apaga a soma da outra.

**2. `volatile` resolve?** Não. Ele faz as threads verem o valor novo, mas não junta os três passos.

**3. Conserto.**

```java
var total = new AtomicInteger();
try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
    for (int i = 0; i < 1000; i++) {
        executor.submit(total::incrementAndGet);
    }
}
System.out.println(total.get());
```


**4. Por que o try importa.** Ao sair dele, o executor espera todas as tarefas. Sem isso, a impressão poderia vir antes do fim.

**5. Melhor ainda.** Não dividir estado: cada tarefa devolve o seu resultado e alguém soma no final.
# Teste-se
**1.** `catch (Exception e) {}` vazio: qual o problema? *Resposta:* esconde o erro. Trate, registre ou deixe subir.

**2.** Stream pode ser usado duas vezes? *Resposta:* não. Crie outro.

**3.** `LocalDateTime` serve para um horário entre países? *Resposta:* não, falta o fuso. Use `Instant` ou `ZonedDateTime`.

**4.** O programa ficou lento. Primeiro passo? *Resposta:* medir, com o Java Flight Recorder. Palpite costuma errar o lugar.
# Folha para consultar
- `try-with-resources` fecha sozinho.
- `Optional` é para retorno, não para campo nem parâmetro.
- Threads virtuais ajudam quando há espera, não quando há conta.
- Impasse: pegue as travas sempre na mesma ordem.
