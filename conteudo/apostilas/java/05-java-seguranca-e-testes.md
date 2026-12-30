# Segurança e testes
resumo: Login que não vaza, permissão por pessoa e testes que pegam defeito de verdade.
modulo: J5
# O que você vai saber fazer
Proteger uma API com token, testar as recusas além dos acertos e escolher o tipo de teste pelo risco.
# *
# Caso resolvido: o token que não expira
**A situação.** Um JWT com validade de um ano foi roubado de um celular.

**1. O problema.** O servidor não guarda o token, então não tem como cancelá-lo: ele vale até vencer.

**2. Encurte.** Token de acesso com 15 minutos.

**3. Renove com controle.** Um token de renovação guardado no servidor, trocado a cada uso. Se um já usado aparecer de novo, cancele a família inteira: alguém copiou.

**4. Confira sempre.** Assinatura, algoritmo esperado, emissor, destino e validade.

**5. Não ponha segredo dentro.** O conteúdo do JWT é só codificado, não cifrado. Qualquer pessoa lê.

**6. Testes de recusa.** Sem token: 401. Vencido: 401. De outra pessoa: 403 ou 404. Com assinatura trocada: 401.
# Teste-se
**1.** 90% de cobertura garante qualidade? *Resposta:* não. O teste pode passar pela linha sem conferir nada.

**2.** Teste com banco em memória ou com Testcontainers? *Resposta:* Testcontainers usa o banco de verdade e pega diferenças de SQL.

**3.** Para que serve o PKCE? *Resposta:* impede que um código de autorização interceptado seja trocado por token.

**4.** Um teste falha às vezes. O que fazer? *Resposta:* achar a causa: hora, ordem, rede ou estado dividido. Repetir até passar esconde o defeito.
# Folha para consultar
- Senha: `BCryptPasswordEncoder` ou Argon2, nunca texto puro.
- OAuth autoriza; OpenID Connect identifica.
- Muitos testes pequenos, alguns de integração, poucos de ponta a ponta.
- Teste: prepare, faça, confira. Um motivo para falhar.
