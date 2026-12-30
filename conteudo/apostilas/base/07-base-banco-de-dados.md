# Banco de dados
resumo: Modelar sem repetir, consultar com segurança e entender por que uma busca fica lenta.
modulo: B7
# O que você vai saber fazer
Desenhar tabelas a partir de uma conversa, escrever consultas com junção e agrupamento e melhorar uma consulta lenta medindo antes e depois.
# *
# Caso resolvido: clientes sem pedido
**O pedido.** "Quero a lista de clientes que nunca compraram."

**1. Tabelas.** `cliente(id, nome)` e `pedido(id, cliente_id, valor)`.

**2. Cuidado com a junção.** O INNER JOIN só traz quem tem pedido, o contrário do que queremos.

**3. Consulta.**

```sql
SELECT c.id, c.nome
FROM cliente c
LEFT JOIN pedido p ON p.cliente_id = c.id
WHERE p.id IS NULL;
```

**4. Por que funciona.** O LEFT JOIN mantém todos os clientes. Quem não tem pedido fica com p.id nulo.

**5. A armadilha.** `NOT IN (SELECT cliente_id FROM pedido)` não devolve nada se houver um cliente_id nulo. `NOT EXISTS` não tem esse problema.

**6. Desempenho.** Um índice em `pedido(cliente_id)` evita ler a tabela inteira para cada cliente. Confirme com `EXPLAIN ANALYZE`.
# Teste-se
**1.** Qual a diferença entre WHERE e HAVING? *Resposta:* WHERE filtra linhas antes de agrupar; HAVING filtra grupos.

**2.** `valor = NULL` encontra os nulos? *Resposta:* não. Use IS NULL.

**3.** Índice em toda coluna deixa tudo rápido? *Resposta:* não. Cada índice atrasa a escrita e ocupa espaço.

**4.** Como evitar injeção de SQL? *Resposta:* parâmetros, nunca juntar texto da pessoa na consulta.
# Folha para consultar
- Ordem lógica: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.
- Muitos para muitos pede uma tabela no meio.
- ACID: tudo ou nada, regras respeitadas, isolamento, e o que foi confirmado fica.
- Antes de DELETE ou UPDATE: rode o mesmo WHERE com SELECT.
