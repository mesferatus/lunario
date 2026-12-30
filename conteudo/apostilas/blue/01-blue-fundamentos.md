# Fundamentos de segurança
resumo: Risco, identidade e criptografia: o vocabulário e as escolhas que vêm antes das ferramentas.
modulo: S1
# O que você vai saber fazer
Avaliar um risco com motivo, escolher o controle certo e dizer qual ferramenta de criptografia resolve cada problema.

| Quero… | Uso |
| --- | --- |
| esconder um arquivo grande | AES em modo GCM |
| combinar uma chave pela rede | troca de chaves, como X25519 |
| provar quem escreveu | assinatura digital |
| saber se mudou | hash, ou HMAC se houver chave |
| guardar senha | Argon2id ou bcrypt, com sal |
# *
# Caso resolvido: o notebook perdido
**A situação.** Uma pessoa da equipe perdeu o notebook com planilhas de clientes.

**1. Ativo e impacto.** Dados pessoais. Pode haver obrigação de avisar a autoridade e as pessoas (LGPD).

**2. Pergunta decisiva.** O disco estava cifrado? Se sim e a máquina estava desligada, o risco cai muito.

**3. Conter.** Bloqueie a conta, encerre as sessões abertas, revogue certificados e apague à distância, se houver gestão.

**4. Avaliar.** Que dados havia, de quantas pessoas, e houve acesso depois da perda? Procure nos registros.

**5. Tratar.** Evitar, reduzir, transferir ou aceitar. Aqui: cifrar todos os discos e guardar os arquivos na nuvem com controle de acesso.

**6. Registrar.** Linha do tempo, decisões e quem decidiu. Mesmo quando nada de grave aconteceu.
# Teste-se
**1.** Hash é criptografia? *Resposta:* não. Criptografia volta com a chave; hash não volta.

**2.** Senha mais pergunta secreta é dois fatores? *Resposta:* não. As duas são algo que você sabe.

**3.** Por que senha não se guarda com SHA-256 puro? *Resposta:* é rápido demais, e quem ataca testa bilhões por segundo.

**4.** Vulnerabilidade, ameaça e risco são sinônimos? *Resposta:* não. Fraqueza, quem pode explorar, e a chance vezes o estrago.
# Folha para consultar
- Confidencialidade, integridade e disponibilidade.
- Menor privilégio e defesa em camadas.
- Autenticar é provar quem é. Autorizar é dizer o que pode.
- Nunca reutilize o nonce com a mesma chave no GCM.
