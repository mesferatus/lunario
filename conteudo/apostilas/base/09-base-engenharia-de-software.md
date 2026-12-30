# Engenharia de software
resumo: Do pedido vago ao sistema que aguenta crescer.
modulo: B9
# O que você vai saber fazer
Transformar uma conversa em requisitos, escolher uma arquitetura com motivo e conduzir uma entrevista de desenho de sistema.
# *
# Caso resolvido: encurtador de links
**1. Pergunte antes.** Quantos links por dia? Quantas aberturas para cada um? O link expira? Suponha 1 milhão de links novos por dia e 100 aberturas para cada um.

**2. Contas.** 1 milhão/86.400 s ≈ 12 escritas por segundo. Leituras: cerca de 1.200 por segundo. É um sistema de **leitura**.

**3. Tamanho.** 500 bytes por link: 0,5 GB por dia, cerca de 180 GB por ano. Cabe num banco comum.

**4. Código curto.** Com 62 caracteres e 7 posições: 62⁷ ≈ 3,5 trilhões. Sobra.

**5. Desenho.** Pedido, serviço, cache com os links mais abertos, banco. O redirecionamento lê o cache primeiro.

**6. Escolhas.** 301 fica guardado no navegador e alivia o servidor; 302 deixa contar cada abertura. Diga a troca, não só a escolha.

**7. O que quebra.** Cache cai: o banco aguenta 1.200 leituras por segundo? Dois pedidos com o mesmo código: índice único e nova tentativa.
# Teste-se
**1.** "O sistema deve ser rápido" é um bom requisito? *Resposta:* não dá para testar. "95% das respostas em até 300 ms" dá.

**2.** Microsserviços desde o começo? *Resposta:* quase nunca. Comece com um monólito bem dividido.

**3.** O que é uma operação idempotente? *Resposta:* repetir dá o mesmo resultado. É o que permite tentar de novo sem medo.

**4.** Teste de unidade substitui o de integração? *Resposta:* não. Um prova a peça, o outro o encaixe.
# Folha para consultar
- Um dia tem 86.400 s. Para conta rápida, use 10⁵.
- História: "como… quero… para…", com critério de aceite.
- Escalar leitura: cache e réplicas. Escalar escrita: filas e partição.
- Toda decisão tem um preço: escreva o motivo num registro curto.
