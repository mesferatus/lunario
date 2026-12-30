# Desenho de sistemas em Java
resumo: Domínio no centro, eventos com Kafka e consistência quando há mais de um banco.
modulo: J7
# O que você vai saber fazer
Dividir um sistema por assunto, publicar eventos sem perder nenhum e desfazer uma compra pela metade.
# *
# Caso resolvido: o pedido salvo e o evento perdido
**A situação.** O serviço grava o pedido e depois publica no Kafka. Às vezes o pedido existe e o estoque não sabe.

**1. O buraco.** Entre gravar e publicar, o processo pode cair. São dois sistemas, sem transação em comum.

**2. Inverter resolve?** Não. Publicar primeiro cria evento de um pedido que talvez não seja gravado.

**3. Outbox.** Na **mesma** transação do pedido, grave o evento numa tabela. Outro processo lê a tabela, publica e marca como enviado.

**4. Consequência.** Ele pode cair depois de publicar e antes de marcar: o evento sai duas vezes. É entrega "pelo menos uma vez".

**5. Quem recebe se protege.** Guarde o id do evento já tratado e ignore a repetição.

**6. Ordem.** Use o id do pedido como chave: tudo do mesmo pedido cai na mesma partição, na ordem.

**7. Se o pagamento falhar depois.** Saga: cada passo tem a sua compensação. Reservou estoque, falhou o cartão, devolve o estoque.
# Teste-se
**1.** O que é um contexto delimitado? *Resposta:* a parte do sistema em que cada palavra tem um significado só.

**2.** Mais consumidores que partições ajuda? *Resposta:* não. Os que sobram ficam parados.

**3.** Na arquitetura hexagonal, o domínio conhece o Spring? *Resposta:* não. Ele define as portas, e os adaptadores se encaixam.

**4.** Compensar é o mesmo que voltar no tempo? *Resposta:* não. É uma nova ação que corrige: estornar, e não apagar a cobrança.
# Folha para consultar
- Um agregado, uma transação.
- Evento é fato no passado: `PedidoCriado`.
- Mensagem que sempre falha vai para uma fila separada, com alerta.
- Consistência eventual: mostre "em processamento" na tela em vez de fingir que acabou.
