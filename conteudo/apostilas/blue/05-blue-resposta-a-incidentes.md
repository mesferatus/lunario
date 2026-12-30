# Ameaças e resposta a incidentes
resumo: ATT&CK, contenção, análise segura de arquivo suspeito e tráfego de rede.
modulo: S5
# O que você vai saber fazer
Conduzir um incidente sem apagar provas, ligar o que viu a uma técnica do ATT&CK e tirar indicadores de um arquivo ou de uma captura.
# *
# Caso resolvido: ransomware numa estação
**A situação.** Arquivos com extensão trocada e um aviso de resgate na tela.

**1. Isole da rede, não desligue.** Tire o cabo ou use o isolamento da ferramenta. A memória pode ter a chave e os processos.

**2. Alcance.** Pastas compartilhadas mudando? Outras máquinas com o mesmo processo? Contas usadas hoje?

**3. Proteja a volta.** Desconecte os backups antes que sejam alcançados.

**4. Preserve.** Memória, depois disco, com hash e registro de quem mexeu.

**5. Entrada.** Volte no tempo: e-mail, acesso remoto ou falha sem correção? Sem fechar a entrada, a restauração é atacada de novo.

**6. Recupere.** Reinstale limpo, restaure um backup testado, troque as senhas e vigie.

**7. Aprenda.** Reunião em até duas semanas, sem procurar culpados: o que funcionou, o que faltou, quem faz o quê até quando.
# Teste-se
**1.** Posso abrir o arquivo suspeito no meu computador? *Resposta:* não. Só em máquina virtual isolada, com uma cópia limpa para voltar.

**2.** Enviar o arquivo a um site público de análise tem risco? *Resposta:* sim. Ele pode conter dados da empresa e avisar quem ataca. Procure primeiro pelo hash.

**3.** Conexões de 60 em 60 segundos ao mesmo endereço sugerem o quê? *Resposta:* beaconing, contato com o controle.

**4.** YARA e Sigma fazem a mesma coisa? *Resposta:* não. YARA procura padrões em arquivos e memória; Sigma, em registros.
# Folha para consultar
- Preparar, detectar e analisar, conter, erradicar e recuperar, aprender.
- Volatilidade: memória, rede, processos, disco, backup.
- Tática é o porquê; técnica é o como.
- Escreva endereços perigosos sem link: `hxxp://exemplo[.]com`.
