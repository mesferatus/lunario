# Segurança de aplicações
resumo: As falhas que mais aparecem, como corrigir e como pensar nelas antes do código.
modulo: S3
# O que você vai saber fazer
Achar uma falha num trecho de código, escrever a correção e desenhar ameaças para uma função nova.
# *
# Caso resolvido: o pedido do vizinho
**A situação.** `GET /api/pedidos/1041` mostra o meu pedido. Troco para 1042 e vejo o de outra pessoa.

**1. Nome.** Quebra de controle de acesso, do tipo IDOR. A API confere **se** entrei, mas não **de quem** é o pedido.

**2. O código.**

```python
# errado: qualquer pessoa logada lê qualquer pedido
pedido = Pedido.query.get(id)

# certo: a busca já filtra pela dona
pedido = Pedido.query.filter_by(id=id, cliente_id=atual.id).first_or_404()
```


**3. O que não resolve.** Trocar o número por um código comprido só dificulta o palpite. O controle continua faltando.

**4. Teste que impede a volta.** Crie duas contas, peça com uma o pedido da outra e exija 404.

**5. Procure as irmãs.** Alterar, apagar, baixar a nota: a mesma falha costuma estar em todas as rotas.
# Teste-se
**1.** O que corrige a injeção de SQL? *Resposta:* consulta com parâmetros.

**2.** O que é SSRF? *Resposta:* fazer o servidor buscar um endereço escolhido por quem ataca, inclusive de dentro da rede.

**3.** STRIDE, letra E? *Resposta:* elevação de privilégio.

**4.** Achei uma falha num site que uso. O que faço? *Resposta:* paro, não baixo dados e aviso pelo canal de segurança. Testar sem autorização é crime.
# Folha para consultar
- Negue por padrão e confira a permissão no servidor, em toda rota.
- Escape na saída, valide na entrada, parâmetros no banco.
- Segredos fora do código, dependências em dia.
- Quatro perguntas: o que fazemos, o que pode dar errado, o que faremos, ficou bom?
