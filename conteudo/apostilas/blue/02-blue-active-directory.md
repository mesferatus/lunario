# Windows e Active Directory
resumo: Montar um domínio em laboratório e fechar as portas que quem ataca procura primeiro.
modulo: S2
# O que você vai saber fazer
Subir um domínio de teste, aplicar uma política, ler os eventos de logon e priorizar as defesas.

| Evento | O que conta |
| --- | --- |
| 4624 / 4625 | logon certo / errado |
| 4672 | logon com privilégios altos |
| 4720 / 4728 | conta criada / entrou em grupo global |
| 4768 / 4769 | pedidos de tíquete Kerberos |
| 4740 | conta bloqueada |
# *
# Caso resolvido: muitos 4625 de madrugada
**A situação.** Às 3h, 400 falhas de logon em 10 minutos.

**1. Muitas contas ou uma só?** Uma conta com muitas senhas: força bruta. Muitas contas com poucas senhas cada: password spraying.

**2. De onde.** O endereço de origem é de dentro? Pode ser um serviço com a senha velha. Veja o tipo de logon: 3 é rede, 5 é serviço, 10 é área de trabalho remota.

**3. A pergunta que importa.** Houve um 4624 da mesma origem depois das falhas? Se houve, trate como conta comprometida.

**4. Conter.** Troque a senha, encerre as sessões, isole a origem.

**5. Corrigir a causa.** Segundo fator, bloqueio por tentativas e nenhuma área de trabalho remota aberta para a internet.
# Teste-se
**1.** O que é Kerberoasting? *Resposta:* pedir tíquetes de contas de serviço e tentar quebrar a senha delas fora da rede.

**2.** A defesa mais eficaz contra isso? *Resposta:* contas de serviço gerenciadas, com senha longa e trocada sozinha.

**3.** Por que quem administra precisa de duas contas? *Resposta:* a do dia a dia abre e-mail; se for tomada, não leva o domínio junto.

**4.** Para que serve o LAPS? *Resposta:* dá uma senha diferente ao administrador local de cada máquina.
# Folha para consultar
- Faça os testes só no seu laboratório.
- Camadas: controladores de domínio, servidores e estações não dividem contas de administração.
- Desligue o que é velho: SMBv1, NTLM onde der, LLMNR.
- Teste a volta do backup do domínio, não só a cópia.
