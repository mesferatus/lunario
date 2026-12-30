# API com Spring Boot
resumo: Do primeiro endpoint ao banco, com cache e cuidado quando o vizinho cai.
modulo: J4
# O que você vai saber fazer
Criar uma API com camadas, validação e banco, e reconhecer a consulta que se multiplica.
# *
# Caso resolvido: a lista que faz 101 consultas
**A situação.** `GET /pedidos` traz 100 pedidos com o nome do cliente e demora 2 s.

**1. Ligue o registro de SQL.** Uma consulta busca os pedidos e mais 100 buscam um cliente cada. É o problema N + 1.

**2. Por quê.** O cliente é carregado só quando alguém pede, e a conversão para JSON pede em cada pedido.

**3. Traga junto.**

```java
@Query("select p from Pedido p join fetch p.cliente")
List<Pedido> listarComCliente();
```


**4. Melhor para listas.** Um DTO só com os campos da tela, e páginas de 20.

**5. Teste que protege.** Conte as consultas no teste e exija uma.

**6. O que não fazer.** Trocar tudo para carregar sempre. O problema muda de lugar.
# Teste-se
**1.** Onde fica a regra de negócio? *Resposta:* no serviço. O controlador só recebe e responde.

**2.** Por que não devolver a entidade direto? *Resposta:* expõe campos internos e amarra a API à tabela.

**3.** `@Transactional` funciona num método chamado de dentro da mesma classe? *Resposta:* não. A chamada não passa pelo proxy do Spring.

**4.** O serviço de frete caiu. O que evita cair junto? *Resposta:* tempo limite, poucas tentativas com espera e disjuntor.
# Folha para consultar
- 201 ao criar, 204 ao apagar, 404 quando não existe, 409 em conflito, 422 ou 400 para dado inválido.
- `@Valid` no corpo e erros num lugar só, com `@RestControllerAdvice`.
- Mudança de tabela com Flyway ou Liquibase, nunca à mão.
- Cache precisa de prazo e de alguém que o limpe.
