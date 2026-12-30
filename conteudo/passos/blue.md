@S1.1
1 Criptografia tem volta: quem acha a chave lê todas as senhas. // Hash não tem volta: o sistema refaz a conta e compara. // SHA-256 puro é rápido demais, e o atacante testa bilhões. // Use Argon2 ou bcrypt, lentos de propósito e com sal.
2 SLE é a perda em um evento: 80.000 · 0,25 = 20.000. // ALE é a perda por ano: 20.000 · 2 = 40.000. // Uma proteção que custa mais que a redução da ALE não se paga.
3 Os tipos são: algo que sei, algo que tenho e algo que sou. // Senha e PIN são os dois "sei". // Um golpe de phishing pega os dois de uma vez. // Some um celular, uma chave física ou a digital.
4 Só a Bia pode ler: cifre com a pública dela. // Só a Ana pode ter assinado: assine com a privada dela. // Bia abre com a privada dela e confere com a pública da Ana.
5 Pergunte duas coisas: o que faz e de que tipo é. // Câmera gravando: descobre depois, e é física. // Treinamento: evita antes, e é regra de gente. // Firewall: evita antes, e é tecnologia.
6 O sal serve para senhas iguais darem hashes diferentes. // Com um só, as contas de mesma senha ficam visíveis. // E uma tabela calculada uma vez ataca todas. // Sal aleatório por usuário, guardado ao lado do hash.
@S1.2
1 CVSS mede a gravidade da falha, não o risco para você. // A lista KEV diz que já há ataque real. // Exposta à internet: qualquer um alcança. // Isolada espera a vez, sem ser esquecida.
2 Os três provam que o e-mail saiu mesmo daquele domínio. // Não provam que o domínio é o certo. // Leia o domínio letra a letra. // Pedido urgente de dinheiro ou senha: confirme por outro canal.
3 Diminua a exposição: tire da internet ou limite quem acessa. // Desligue só a função com falha, se der. // Crie uma detecção para a tentativa. // Anote a data para rever quando sair a correção.
4 Evento: um login. // Alerta: 50 logins errados, que uma regra apontou. // Incidente: alguém entrou mesmo, ou há ameaça real. // Um é parte do outro, do maior número para o menor.
@S1.3
1 Ana envia 5⁴ mod 23: 625 = 27 · 23 + 4, então 4. // Bia envia 5³ mod 23: 125 = 5 · 23 + 10, então 10. // Ana calcula 10⁴ mod 23 e Bia calcula 4³ mod 23: 64 = 2 · 23 + 18. // As duas chegam a 18, que nunca viajou.
2 Cifrar: 2³ = 8, menor que 55. // Decifrar: 8²⁷ mod 55. // 8² = 64 → 9. 8⁴ → 81 → 26. 8⁸ → 676 → 16. 8¹⁶ → 256 → 36. // 27 = 16 + 8 + 2 + 1: 36 · 16 = 576 → 26. 26 · 9 = 234 → 14. 14 · 8 = 112 → 2.
3 Cifrar esconde, mas não impede mexer. // Em CBC, trocar um bit de um bloco troca o mesmo bit do texto do bloco seguinte. // Quem recebe não percebe. // Use um modo que faz os dois, como AES-GCM.
4 Contra quem você quer proteger? // Quem copia o servidor leva o cofre e a chave juntos. // A chave precisa morar em outro lugar, com registro de uso: KMS ou HSM. // O cifrado local ainda ajuda se só o disco for levado.
5 Toda autoridade pública registra os certificados em listas abertas. // Procure por nomes parecidos com o seu, com zero no lugar do o. // Configure um aviso automático. // Achou: peça a derrubada e bloqueie na empresa.
@S2.1
1 Em Usuários e Computadores do AD, crie os dois usuários. // Crie um grupo de segurança e ponha os dois. // No editor de políticas, crie uma GPO e ligue à unidade deles. // Escolha algo visível, como o papel de parede. // No PC, `gpupdate /force` e entre com um deles. // `gpresult /r` mostra se a política chegou.
2 Confirme que a auditoria de logon registra falhas. // Saia e erre a senha três vezes. // No Visualizador de Eventos, abra Segurança e filtre por 4625. // Leia a conta, o tipo de logon e o IP. // Compare com o 4624 do login certo.
3 Força bruta: muitas senhas em uma conta. // Aqui é o contrário: uma tentativa em cada uma de 200 contas. // Assim nenhuma bloqueia. // Procure um 4624 do mesmo IP: alguma pode ter dado certo.
4 Pela rede, as duas permissões são conferidas. // A mais fraca manda. // NTFS só deixa ler: não grava. // O costume é liberar no compartilhamento e controlar no NTFS.
5 O Kerberos põe a hora nos pedidos, para um pedido antigo não ser reusado. // Passou de 5 minutos, ele recusa. // Confira o relógio e a fonte de hora. // No domínio, todos seguem o controlador.
6 Dar permissão a pessoas vira bagunça. // Crie um grupo para a pasta, com a permissão. // Ponha nele os grupos dos setores. // Quem entrar ou sair do setor ganha ou perde sozinho.
@S2.2
1 4662 mostra acesso a um objeto do AD. // O direito de replicação deixa pedir os hashes de todos. // Só controladores de domínio costumam usar. // Veja o IP de origem e se é ferramenta conhecida. // Se não for: isole, troque a conta e trate o domínio como comprometido.
2 A credencial fica na memória da máquina onde se entra. // O PC do estagiário é o mais exposto. // Quem tomar o PC toma o domínio. // Use uma conta de suporte só para estações.
3 Tomou um, tem o hash do administrador local. // O hash vale nos outros nove, sem quebrar a senha. // LAPS dá uma senha diferente e trocada a cada máquina. // Bloqueie também o logon de rede das contas locais.
4 Comece pelo caminho mais curto até o topo. // Quem é administrador do domínio e precisa mesmo ser? // Contas de serviço com SPN e senha antiga caem em Kerberoasting. // Modelos de certificado que qualquer um pede com nome livre. // Anote e corrija nessa ordem.
@S3.1
1 Crie a conta gratuita na Web Security Academy. // Um assunto por vez, na ordem da lista. // Leia a explicação, tente 20 minutos e só então veja a solução. // Refaça no dia seguinte sem olhar. // Escreva uma linha sobre como corrigir no código. // Só nos laboratórios, nunca em site de verdade.
2 O valor não pode entrar no texto da consulta. // Deixe `LIKE ?`. // Os sinais de % vão no valor: "%" + q + "%". // Teste com `' OR '1'='1`: deve procurar esse texto e não achar.
3 Parâmetro serve só para valores. // Tenha uma lista: nome, data, preço. // O que veio não está nela: use o padrão. // Ponha na consulta o texto da sua lista, nunca o recebido.
4 O link começa no site verdadeiro e termina no falso. // A vítima confia no começo. // Aceite só caminhos que começam com uma barra, e não com duas. // Ou use um código que aponta para uma lista sua.
5 Quem senta no computador aberto troca o e-mail. // Depois pede "esqueci a senha" e fica com a conta. // Peça a senha ou o segundo fator na hora. // Avise o e-mail antigo, com um jeito de desfazer.
6 O programa copiou para o usuário todos os campos do pedido. // "papel" não estava na tela, mas foi aceito. // Crie um objeto só com nome e e-mail. // Teste enviando "papel" e confira que nada muda.
@S3.2
1 STRIDE: fingir, alterar, negar, vazar, derrubar, ganhar poder. // Vazar: a tela diz se o e-mail existe. Resposta: a mesma mensagem sempre. // Fingir: alguém usa o link roubado. Resposta: uso único e 30 minutos. // Para cada ameaça, escreva também um teste.
2 A falha importa se alguém a alcança. // Biblioteca só de teste não vai para o servidor. // Confirme no pacote final, não no palpite. // Lembre que o pipeline também é alvo: não deixe para sempre.
3 O log é uma linha por evento. // Uma quebra de linha cria outra, com o texto que o atacante quiser. // Ele pode fingir um login certo de outra pessoa. // Em JSON, a quebra vira \n dentro do campo.
4 Pense em quem não deveria conseguir. // Ninguém logado: 401. // Logado, mas o pedido é de outro: 404 ou 403. // Logado sem o papel: 403. // Em todos, confira no banco que o pedido continua lá.
5 "v3" é uma etiqueta, e o dono pode movê-la. // Se a conta dele for tomada, o código novo roda com os seus segredos. // O hash do commit não muda. // Uma ferramenta de atualização propõe a troca, e você revê.
@S4.1
1 Instale o servidor do Wazuh em uma máquina virtual. // No painel, escolha adicionar agente e copie o comando para cada sistema. // Rode com permissão de administrador. // Os dois precisam aparecer como ativos. // Erre uma senha em cada um e ache o evento. // Não aparece? Confira o firewall e as portas 1514 e 1515.
2 Eventos por dia: 100 · 30 · 1.440 = 4.320.000. // Vezes 500 bytes: 2.160.000.000. // Cerca de 2,2 GB. // Em 90 dias, uns 194 GB, sem compressão.
3 Passe os olhos nos cinco antes de abrir um. // Ainda está acontecendo? Vai primeiro. // Depois: ativo valioso, exposto, gravidade alta. // Anote por que escolheu essa ordem. // Não terminou: passe adiante com a nota.
4 O que se viu: arquivo, máquina, hora com fuso. // Evidência: hash e número do evento. // Análise: o que confere e o que foi descartado. // Conclusão, com o grau de certeza. // Ação feita e o que falta.
5 Fechar rápido não é resolver. // Sorteie 20 casos fechados e releia. // Veja quantos foram reabertos. // Veja se algum incidente passou por um alerta fechado. // Só então diga se melhorou.
@S4.2
1 No Wazuh, use `frequency="5"` e `timeframe="120"`. // Aponte para a regra de falha com `if_matched_sid`. // Agrupe por usuário ou IP de origem. // Teste com `wazuh-logtest`. // Erre a senha 5 vezes e veja o alerta. // Erre 4: não pode disparar.
2 Para cada um: o que disparou, em que máquina, com que conta. // Isso é normal para essa pessoa nessa hora? // Olhe 10 minutos antes e depois. // Escreva verdadeiro ou falso e a evidência que decidiu. // Se for falso, sugira o ajuste da regra.
3 Precisão: 5/50 = 10%. // Tempo total: 50 · 6 = 300 minutos. // Por achado: 300/5 = 60. // Dobrar a precisão corta esse tempo pela metade.
4 O nome é o que o atacante muda mais fácil. // O que ele não evita: ler a memória do lsass. // Procure o acesso a esse processo, com exceção para o antivírus. // Isso pega também ferramentas desconhecidas.
5 Agrupe 4625 por conta, em janela de 2 minutos. // Guarde as contas com 5 ou mais. // Procure 4624 da mesma conta nos minutos seguintes. // Gravidade alta: a tentativa pode ter dado certo. // Exclua contas de serviço conhecidas, com motivo anotado.
6 Silêncio pode ser paz ou defeito. // Faça a ação no laboratório e veja se dispara. // Não disparou: o log está ligado, chega e o campo tem esse nome? // Agende o teste para repetir.
@S4.3
1 Média: (30 + 30 + 30 + 90)/4 = 45. // Quadrados das distâncias: 225, 225, 225, 2.025. Soma 2.700. // Variância: 2.700/4 = 675. Desvio ≈ 26. // 26/45 ≈ 0,58. // Perto de zero seria batida de máquina.
2 Uma boa hipótese diz quem faria, o quê e onde deixaria rastro. // Se alguém instalou acesso remoto, há processo ou DNS dessa ferramenta. // Compare com a lista de máquinas autorizadas. // Se nada aparecer, você também aprendeu algo: anote.
3 Suba a escada degrau por degrau. // O log chega: sim. A regra existe: sim. // Alguém viu disparar? Não. // Fica no 2 até o teste no laboratório.
4 Some cada par. // 40 + 30 = 70: passa. // 40 + 20 = 60: igual, não passa. // 20 + 30 = 50: não passa. // Repare na diferença entre "mais de" e "a partir de".
5 Toda regra tem dois erros possíveis: não ver e acusar à toa. // O evento ruim prova que ela vê. // O bom prova que ela cala. // Quem mexer nela depois roda os dois.
@S5.1
1 Siga as fases: preparar, detectar, conter, limpar, voltar, aprender. // Escreva quem faz e em quanto tempo. // Quantos receberam, abriram e digitaram a senha? // Apague a mensagem das caixas e bloqueie o domínio. // Troque senhas e derrube sessões de quem digitou. // Feche com os contatos e os critérios para chamar a gestão. // Teste com um caso inventado.
2 Serviço novo roda de novo após reiniciar: persistência. // Também é o jeito de executar em outra máquina. // Veja se houve login de rede logo antes. // Veja o caminho do programa e a assinatura. // Pergunte ao dono da conta por outro canal.
3 Diga que a pressa é justa e mostre o custo. // Formatar apaga a prova e a porta de entrada. // Sem ela, eles voltam. // Proposta: isolar tudo agora, coletar os críticos em poucas horas, e então refazer.
4 Tempo é tudo: 10 minutos dão para entrar. // Trocar a senha e derrubar todas as sessões. // Rever segundo fator e regras de encaminhamento. // Procurar logins de lugar novo desde a hora do golpe. // Achar quem mais recebeu.
5 Uma ação precisa de: o quê, quem, até quando e como conferir. // "Melhorar o monitoramento" não tem nenhum. // "Ligar a linha de comando nos servidores, Bia, até 30/06, conferir no SIEM" tem os quatro.
@S5.2
1 Um programa normal importa dezenas de funções. // Só essas duas servem para buscar as outras depois. // Entropia perto de 8 indica dado cifrado ou comprimido. // Juntas: empacotado. // Isso não prova malware; veja o que ele faz em ambiente isolado.
2 H = −Σ p · log₂ p. // Duas letras com p = 0,5: 0,5 · 1 + 0,5 · 1. // 1 bit por byte. // O máximo seria 8, com os 256 valores iguais.
3 "any of them" dispara com um texto só. // "Microsoft" está em quase todo programa. // Peça vários textos raros juntos, mais o tamanho. // Teste em uma pasta limpa antes de usar.
4 Chave Run: volta quando a pessoa entra, persistência. // Consulta de minuto em minuto: comando e controle. // Apagar cópias de sombra: impede recuperar, impacto. // Se viu o terceiro, a cifragem pode estar perto: isole já.
5 O envio deixa o arquivo ao alcance de assinantes. // O contrato tem dados da empresa e de pessoas. // Pesquise só o hash. // Sem resultado, use um ambiente isolado próprio.
@S5.3
1 Calcule os intervalos: 301 s, 298 s e 301 s. // Média de 300 s, com variação minúscula. // Gente não é tão pontual. // Ache o processo na máquina e quem é o destino. // Pode ser atualização legítima: confira antes de acusar.
2 Baixe um exercício e abra em máquina isolada. // Estatísticas > Conversas mostra quem mais falou. // Ache a vítima: IP, nome e MAC, por DHCP ou NetBIOS. // Filtre `http.request` e `tls.handshake.type == 1`. // Monte a linha do tempo. // Compare com a resposta do site só no fim.
3 Variação dividida pela média: 0,01 contra 1,0. // Quase zero é relógio de programa. // 1,0 é comportamento espalhado, como o de gente. // Comece pela regular, sem descartar a outra: há malware que varia de propósito.
4 orig é quem começou a conversa: a sua máquina. // 900 MB saíram e 2 MB entraram: envio, não download. // Madrugada e destino novo aumentam a suspeita. // Veja se há cópia de segurança agendada. // Não sendo, isole e guarde os registros.
5 Nome longo e aleatório leva dados dentro da pergunta. // 4.000 por hora no mesmo domínio reforçam. // TXT e NULL trazem mais bytes na volta. // Ache a máquina e o processo. // Bloqueie o domínio depois de guardar a prova.
6 Só a origem: `ip.src`, e não `ip.addr`. // RDP usa a porta 3389 no destino. // Junte com `&&`. // RDP também pode usar UDP: some `udp.dstport` com `||` e parênteses.
7 O NAT troca o IP de dentro pelo do firewall. // O registro dele guarda a troca, com porta e hora. // Procure a mesma porta de origem naquele segundo. // Relógios desalinhados dão a máquina errada: confira o horário.
@S5.4
1 5A = 0101 1010 e 13 = 0001 0011. // XOR dá 1 onde são diferentes. // 0100 1001. // 49 em hexadecimal.
2 Compile sem otimização: `gcc -O0 -o senha senha.c`. // No Ghidra, importe e deixe analisar. // Busque o texto "senha" em Search > For Strings. // Siga a referência até a função. // Ache a chamada a `strcmp` e o salto logo depois. // Renomeie as variáveis até o código fazer sentido. // Só em programa seu.
3 Escolha dois textos raros do seu programa e uma sequência de bytes. // Exija os textos e um limite de tamanho. // Rode no programa: precisa achar. // Rode em C:\Windows\System32 com -r e conte os achados. // O certo é zero. Achou algum: torne a regra mais estreita.
4 xor eax, eax zera eax. // Soma o inteiro em [rcx], o primeiro argumento no Windows. // Soma o seguinte, 4 bytes à frente. // eax é o valor devolvido. // Em C: `return p[0] + p[1];`.
5 Desfazer o XOR é repetir com a mesma chave. // 2B xor 4A = 61, letra a. // 2C xor 4A = 66, letra f. // 29 xor 4A = 63, letra c. // afc.
6 Zero xor chave = a própria chave. // O padrão se repete de 2 em 2. // Chave 13 37. // Aplique no resto do arquivo e procure texto que faça sentido.
7 kernel32.dll está em quase todo programa do Windows. // A regra acusaria todos. // Escolha o que só essa família tem: um texto com erro, um caminho, um trecho de código. // Some o tamanho e meça em pasta limpa.
8 Go junta tudo dentro do executável: 8 MB é normal. // Também chama o sistema de um jeito próprio, com poucas importações. // Meça a entropia por seção: perto de 8 é empacotado; perto de 6, código comum. // O Ghidra pode recuperar os nomes das funções.
@S6.1
1 Use um pendrive vazio, com dois arquivos de teste. // Bloqueie a escrita, por aparelho ou por ajuste do sistema. // Calcule o SHA-256 do original antes. // Copie com FTK Imager ou `dc3dd`. // Calcule o hash da cópia: precisa ser igual. // Preencha: data com fuso, item, número de série, quem, por quê e os hashes. // Trabalhe sempre na cópia.
2 10.000/4.096 = 2,44: são 3 blocos. // 3 · 4.096 = 12.288. // 12.288 − 10.000 = 2.288. // Ali pode sobrar pedaço de arquivo antigo.
3 Desligou: a chave sai da memória e o disco fica fechado. // Copie a memória primeiro. // Exporte a chave de recuperação, se tiver autorização. // Anote cada passo: mexer em máquina ligada deixa rastro.
4 Arrastar cria arquivos novos no destino. // A data de criação muda, e a de acesso do original pode mudar. // Os apagados e o espaço livre não vêm. // Sem hash, não dá para provar que é igual.
5 A linha responde: o quê, de quem, para quem, quando e por quê. // Ponha número de série e lacre. // Ponha o hash da imagem. // Os dois assinam. // Buraco de horário na custódia é o que a outra parte procura.
@S6.2
1 Abra um arquivo de teste e anote a hora. // Olhe a pasta Recent: há um LNK dele? Leia com LECmd. // Olhe a Jump List do programa, com JLECmd. // Se for documento do Office, veja a lista de recentes no registro. // Compare as horas com a sua anotação. // Dois artefatos independentes valem mais que um.
2 Parece impossível: modificado antes de existir. // Ao copiar, o Windows dá nova data de criação e mantém a de modificação. // Então ele chegou ali em 10/03. // O conteúdo é de 02/03 ou antes.
3 O Prefetch guarda o total e até 8 horários. // Foram 5 execuções. // Espere até 5 horários. // Com 20 execuções, só as 8 últimas.
4 O Unix conta segundos desde 01/01/1970, 00:00 UTC. // Um dia tem 86.400 s. // Exatamente um dia depois. // Em Brasília, ainda seria 01/01 às 21:00.
5 O Shimcache prova que o Windows viu o arquivo. // Não prova que rodou. // Escreva o que a fonte garante e o limite dela. // Procure Prefetch ou evento 4688 para falar em execução.
6 ShellBags guardam pastas abertas no Explorer, mesmo as que sumiram. // LNK guarda o caminho e o volume do arquivo aberto. // USBSTOR completa com o modelo e o número de série.
@S6.3
1 Baixe o Autoruns, da Sysinternals. // Marque a opção de verificar assinaturas e esconder as da Microsoft. // Para cada item: que programa é, quem assina, onde mora. // Pesquise o hash do que não conhecer. // Anote em uma tabela: essa é a sua linha de base. // Não apague nada: desmarcar já testa.
2 Tipo 3 é login pela rede. // 7045 é serviço novo. // Nome aleatório é marca de ferramenta que cria e apaga. // Alguém executou de outra máquina. // Veja o IP do 4624 e investigue lá também.
3 svch0st tem um zero no lugar do o. // O verdadeiro mora em System32. // O verdadeiro é assinado pela Microsoft. // Um sinal sozinho engana; três juntos são fortes.
4 O Security é grande e gira rápido. // Outros logs do Windows duram mais: PowerShell, RDP, Tarefas. // O SIEM pode ter cópia. // Cópias de sombra podem guardar o arquivo antigo. // A máquina de onde vieram tem o outro lado da história.
5 No PowerShell, o texto codificado está em UTF-16: cada letra tem um zero depois. // Decodifique SQBFAFgA: 49 00 45 00 58 00. // I, E, X. // IEX executa o texto que recebe. // Decodifique o resto e leia, sem rodar.
@S7.1
1 Pegue um dump de treino público e trabalhe em ambiente isolado. // `windows.pslist` e `windows.pstree`: veja quem é pai de quem. // `windows.cmdline`: argumentos estranhos. // `windows.netscan`: quem falava com fora. // `windows.malfind`: código onde não devia. // Escreva: o processo, os três sinais e o que ainda não sabe.
2 A árvore do Windows é fixa: wininit abre services. // explorer é a área de trabalho da pessoa. // Se ele é o pai, alguém abriu um arquivo com esse nome. // Confira o caminho e a assinatura.
3 O lsass verdadeiro é um só e mora em System32. // Com proteção de credenciais, há também o LsaIso, que tem outro nome. // C:\Users\Public aceita gravação de qualquer um. // Extraia o arquivo e calcule o hash.
4 malfind procura memória que pode ser escrita e executada. // Navegador compila JavaScript na hora e faz isso o tempo todo. // MZ no começo da área é mais grave: um programa inteiro ali. // Junte com pai, conexões e horário.
5 Do IP ao processo: `netscan`. // Do processo à história: `pstree` e `cmdline`. // O que há dentro: `malfind` e `handles`. // Tire o arquivo: `dumpfiles`. // Procure o mesmo arquivo e horário no disco.
@S7.2
1 modules segue a lista oficial; modscan varre a memória inteira. // Só no segundo: saiu da lista. // Pode ter sido descarregado normalmente. // Ou se escondeu. // Caminho estranho e sem assinatura pesam para o segundo caso.
2 O svchost verdadeiro é filho de services.exe e tem -k. // Este tem o caminho certo e o resto errado. // Processo oco: abre o verdadeiro e troca o conteúdo. // Compare a memória com o arquivo do disco.
3 O lsass guarda credenciais de quem tem sessão. // As três podem ter sido lidas. // adm_dom manda no domínio: primeiro. // svc_sql depois, combinando com quem cuida do serviço. // Derrube as sessões também.
4 O antivírus tem as assinaturas na memória, por isso casa. // 14 processos sugere regra ampla. // Exija mais textos ou um trecho de código. // Teste em memória limpa. // Confirme com outro sinal antes de concluir.
@S8.1
1 Escolha um caso público de treino com respostas. // Defina a pergunta em uma linha. // Trabalhe com hash conferido e anote cada comando. // Monte a linha do tempo em UTC. // Relatório: resumo, método, achados com evidência, limites e conclusão. // Compare com a resposta oficial e escreva o que errou. // Confira se não há nomes, IPs ou caminhos do seu PC antes de publicar.
2 "Hacker" é quem? "Invadiu" como? "Tudo" quanto? // Troque por registro, horário e quantidade. // Diga o que não se sabe. // O relatório conta o que a evidência mostra, não o que se imagina.
3 Escolha um fuso só: UTC. // São Paulo está 3 h atrás: some 3 h. // Escreva no método a conversão feita. // Confira se algum relógio estava errado e anote a diferença.
4 Escreva as duas a sério, não uma de enfeite. // Rotina: haveria tarefa agendada e histórico semanal. // Ocultação: seria a primeira vez, perto de outro evento. // A tarefa agendada só combina com a primeira. // Procure justamente o que derruba a sua favorita.
5 Pense como quem quer derrubar a prova. // Quem coletou, e tinha preparo? // O hash da cópia é o do original? // Houve hora sem registro de quem guardava? // Se responde às três com papel, está pronto.
@S9.1
1 StopLogging desliga a trilha: quase nunca é sem querer. // Religue já. // Quem fez, com que chave e de que IP? // Desative a credencial. // Leia o que ela fez antes, e use outras fontes para o buraco depois.
2 A chave era a porta de entrada, não a única. // Tokens temporários já emitidos valem até vencer. // Ele pode ter criado usuário, chave ou papel novo. // Revogue as sessões e reveja tudo que foi criado desde a entrada.
3 O pod guarda tudo no que é descartável. // A imagem mostra se veio de fábrica. // Logs centralizados e o audit log mostram quem criou e o que rodou. // O nó e o fluxo de rede contam o resto. // Da próxima vez, isole com uma regra de rede antes de apagar.
4 Asterisco nos dois: pode tudo em tudo. // O pipeline roda código de muita gente e de terceiros. // Veja no registro o que ele usa de verdade. // Libere só isso, naqueles recursos. // Troque chave fixa por identidade temporária.
5 Máquina grande e muitas: poder de conta. // Região sem uso: longe dos olhos. // Combina com mineração. // Desligue guardando uma cópia do disco. // Ache a credencial usada, revogue e bloqueie as regiões sem uso.
@S9.2
1 O arquivo foi apagado do disco, mas o processo ainda o segura. // O Linux mostra por /proc/PID/exe. // Copie para outro lugar e calcule o hash. // Copie também cmdline, environ e maps. // Encerrar antes perde tudo.
2 Já foi desbloqueado hoje: parte das chaves está na memória. // Reiniciar apaga essas chaves. // Corte o sinal, para não ser apagado a distância. // Mantenha carregando. // Leve logo: alguns modelos reiniciam sozinhos depois de um tempo.
3 O iPhone conta desde 01/01/2001. // A diferença até 1970 é 978.307.200 s. // 700.000.000 + 978.307.200 = 1.678.307.200. // Março de 2023.
4 Vazio em quem usa todo dia é estranho. // Não conclua que foi apagado: há configurações que não gravam. // Registre a ausência e o contexto. // Busque sudo, auditd, memória e horários dos arquivos.
5 A antena prova conexão, não endereço. // O alcance é aproximado, e o aparelho nem sempre usa a mais perto. // Diga a área e o horário. // Diga também que aparelho não é pessoa.
