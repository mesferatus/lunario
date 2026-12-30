# Web
resumo: Do clique à resposta da API, com sessão, segurança e desempenho.
modulo: B8
# O que você vai saber fazer
Montar uma página que conversa com uma API, ler um erro de rede no navegador e evitar as falhas mais comuns.
# *
# Caso resolvido: o botão que não salva
**A situação.** A pessoa clica em Salvar e nada acontece.

**1. Aba Rede do navegador.** O pedido saiu? Se não saiu, o defeito está no código da página: veja o Console.

**2. Saiu com 400.** Os dados estão errados. Compare o corpo enviado com o que a API espera.

**3. Saiu com 401 ou 403.** 401: não sei quem você é. 403: sei, e você não pode.

**4. Saiu com 500.** O erro é no servidor. Leia o log de lá.

**5. Erro de CORS.** O navegador bloqueou porque a API não autorizou essa origem. Resolve-se no servidor, liberando a origem exata, e não com asterisco.

**6. Deu certo e a tela não mudou.** A resposta voltou, mas o estado da página não foi atualizado.

**A lição.** Cada código aponta para um lugar. Não mude código antes de saber de que lado está o problema.
# Teste-se
**1.** PUT duas vezes seguidas dá diferença? *Resposta:* não deveria: ele é idempotente. POST pode criar dois.

**2.** Por que marcar o cookie como HttpOnly? *Resposta:* para o JavaScript da página não conseguir ler a sessão.

**3.** Validar no navegador basta? *Resposta:* não. Quem ataca fala direto com a API.

**4.** O que evita XSS? *Resposta:* escapar o que vem de fora na hora de mostrar, e nunca montar HTML com texto da pessoa.
# Folha para consultar
- 200 ok, 201 criado, 204 sem corpo, 301 mudou, 304 use a cópia, 404 não existe, 409 conflito, 429 pedidos demais.
- Cookie de sessão: Secure, HttpOnly e SameSite.
- Desempenho: imagem no tamanho certo, menos JavaScript, cache.
- Acessibilidade: rótulo em cada campo, contraste e uso só com teclado.
