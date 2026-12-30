# Forense de Windows
resumo: Preservar a prova e responder o que foi aberto, quando e por qual conta.
modulo: S6
# O que você vai saber fazer
Adquirir uma imagem, conferir a integridade e cruzar vestígios até sustentar uma frase no relatório.

| Pergunta | Onde olhar |
| --- | --- |
| Que programa rodou? | Prefetch, Amcache, evento 4688 |
| Que arquivo foi aberto? | LNK, Jump Lists, RecentDocs |
| Que pendrive entrou? | USBSTOR, setupapi.dev.log |
| O que foi apagado? | Lixeira, $MFT, $UsnJrnl |
| O que inicia sozinho? | chaves Run, serviços, tarefas |
# *
# Caso resolvido: cópia para pendrive
**A pergunta.** Alguém levou `clientes.xlsx` num pendrive?

**1. Pendrive.** Em USBSTOR há um aparelho com número de série, e a primeira conexão foi em 12/03 às 17h41.

**2. Letra.** As chaves de montagem mostram que ele foi a unidade E:.

**3. Arquivo.** Um atalho LNK aponta para `E:\clientes.xlsx`, criado às 17h48, com o número de série do volume.

**4. Conta.** O atalho está no perfil de uma conta, e há logon dela às 13h02 sem saída até 18h.

**5. O que dá para afirmar.** "Com a conta X, um arquivo de nome clientes.xlsx foi aberto a partir do pendrive Y às 17h48."

**6. O que não dá.** Que foi a pessoa dona da conta, nem que o conteúdo é o mesmo do servidor. Para isso é preciso outro indício, como o hash do arquivo no pendrive.
# Teste-se
**1.** Por que usar bloqueador de escrita? *Resposta:* só de ligar o disco, o sistema muda datas e arquivos.

**2.** Amcache prova que o programa rodou? *Resposta:* sozinho, não. Prova que ele esteve no sistema.

**3.** Criação mais nova que modificação: adulterado? *Resposta:* não necessariamente. É o normal de um arquivo copiado.

**4.** Os horários do $MFT estão em qual fuso? *Resposta:* UTC. Converta e escreva o fuso no relatório.
# Folha para consultar
- Hash antes e depois. Trabalhe sempre na cópia.
- Cadeia de custódia: quem, quando, onde, por quê.
- Dois vestígios independentes valem mais que um forte.
- Separe fato, interpretação e hipótese.
