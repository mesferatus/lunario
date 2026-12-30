# Segurança de IA
resumo: Injeção de prompt, defesas em camadas e como avaliar uma defesa sem se enganar.
modulo: I6
# O que você vai saber fazer
Desenhar o modelo de ameaça de um agente, escolher defesas e medir se elas funcionam. É a ponte direta com a pesquisa.
# *
# Caso resolvido: modelo de ameaça de um agente de e-mail
**O sistema.** Um agente lê a caixa de entrada, resume e pode responder.

**1. O que proteger.** O conteúdo dos e-mails, os contatos e a reputação de quem envia.

**2. Por onde entra o ataque.** Qualquer pessoa manda um e-mail. O texto dele entra no contexto do modelo: é entrada **não confiável**.

**3. O ataque.** Um e-mail traz uma instrução escondida pedindo para encaminhar mensagens a outro endereço. É injeção indireta: a pessoa dona da caixa não digitou nada.

**4. A combinação perigosa.** Dados privados, conteúdo não confiável e um canal de saída. Com os três juntos, um ataque que dê certo vaza dados. Tirar um deles corta o caminho.

**5. Defesas, da mais forte à mais fraca.**
- Confirmação humana antes de enviar para fora.
- Destinatários só da lista de contatos.
- Ler e agir em etapas separadas, com permissões diferentes.
- Filtro que procura instruções suspeitas.
- Pedir no prompt para ignorar ordens. Ajuda pouco sozinho.

**6. Como medir.** Taxa de ataque que passa **e** taxa de tarefa normal que continua funcionando. Uma defesa que bloqueia tudo tem ataque zero e utilidade zero.
# Teste-se
**1.** Por que a injeção de prompt é mais difícil de fechar que a de SQL? *Resposta:* no SQL há parâmetros que separam dado de comando. No modelo, tudo é texto no mesmo canal.

**2.** Uma defesa resistiu a 100 ataques conhecidos. É segura? *Resposta:* só contra eles. Teste com quem conhece a defesa e se adapta.

**3.** Qual a diferença entre jailbreak e injeção? *Resposta:* no jailbreak, quem usa tenta furar as regras. Na injeção, um terceiro controla o texto.

**4.** Red team pode testar em sistema dos outros? *Resposta:* só com autorização escrita e escopo definido.
# Folha para consultar
- Trate como não confiável: página, e-mail, documento, saída de ferramenta.
- Menor privilégio: o agente só recebe o acesso da tarefa.
- Registre entradas, chamadas de ferramenta e decisões.
- Relate: modelo, versão, data, ataques, tentativas e intervalo de confiança.
