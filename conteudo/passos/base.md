@B1.1
1 No Windows, abra o Gerenciador de Tarefas e vá em Desempenho. // CPU mostra o modelo, os núcleos e os processadores lógicos. // Memória mostra o total e quantos encaixes estão em uso. // Disco diz se é SSD ou HD. // No Linux: `lscpu`, `free -h` e `lsblk -d -o NAME,ROTA` (0 é SSD).
2 Cada aba ocupa memória. // Quando a RAM acaba, o sistema guarda páginas no disco, que é muito mais lento. // Por isso o disco vai a 100% sem você copiar nada. // Confira a memória antes de culpar o disco.
3 Olhe qual recurso está no limite: a CPU está folgada. // A RAM em 98% obriga o uso do disco como apoio. // O disco em 100% é consequência, não causa. // Resolva a causa: mais RAM.
4 Lei de Amdahl: ganho = 1/(parte serial + parte paralela/n). // Parte serial 0,2 e paralela 0,8: 1/(0,2 + 0,2) = 2,5. // Com infinitos núcleos, a parte paralela some: 1/0,2 = 5.
5 RAID 5 gasta o equivalente a um disco com paridade: (4 − 1) · 2 = 6 TB. // RAID 10 espelha tudo: metade, 4 TB. // Nenhum dos dois substitui backup.
6 No HD, apagar só tira o nome da lista; os dados ficam. // No SSD, o sistema avisa quais blocos sobraram (TRIM). // O disco limpa esses blocos sozinho, mesmo sem ninguém mexer. // Por isso a coleta precisa ser rápida e o fato vai para o relatório.
@B1.2
1 Fonte liga e a placa-mãe recebe energia. // O firmware (UEFI) testa memória, vídeo e discos. // Ele procura o carregador de inicialização no disco. // O carregador põe o núcleo do sistema na memória. // O núcleo inicia os drivers e serviços. // Vem a tela de entrada e, depois, a área de trabalho.
2 A incremental guarda só o que mudou desde a última cópia. // Então a cadeia inteira é necessária: domingo, segunda, terça e quarta. // Falta uma? Só se recupera até a anterior. // A diferencial pediria só duas: domingo e quarta.
3 Sincronizar é espelhar: o erro também é espelhado. // Um ransomware cifra e a nuvem recebe os cifrados. // Perder a conta é perder tudo. // Regra 3-2-1: três cópias, dois tipos de mídia, uma fora de casa.
4 O TPM guarda medidas do estado da inicialização. // A BIOS nova muda essas medidas, e ele não entrega a chave sozinho. // Isso é a proteção funcionando. // Confirme que foi você quem atualizou e suspenda o BitLocker antes da próxima vez.
@B1.3
1 13 = 8 + 4 + 1: 1101. // 255 = 15 · 16 + 15. // 15 em hexadecimal é F: FF.
2 Cada bit tem 2 opções. // 2⁸ = 256. // Vão de 0 a 255.
3 200 = 128 + 64 + 8: 1100 1000. // Agrupe de 4 em 4: 1100 é C e 1000 é 8. // C8.
4 O primeiro bit é 1: o número é negativo. // Sem sinal: 246. // Subtraia 256: −10. // Outro jeito: inverta os bits (0000 1001 = 9) e some 1: 10, com menos.
5 Little-endian põe o byte menos importante primeiro. // Leia ao contrário: 00 00 27 10. // 0x2710 = 2 · 4096 + 7 · 256 + 16 = 10.000.
6 Os primeiros bytes dizem o tipo real; a extensão é só o nome. // JPEG começa com FF D8 FF. // 4D 5A são as letras MZ, de executável do Windows. // Trate como suspeito.
7 Escreva só o último número em binário: 70 = 0100 0110 e 192 = 1100 0000. // O E só dá 1 onde os dois têm 1. // 0100 0000 = 64. // A rede é 192.168.1.64.
@B2.1
1 A cada 4 anos há um bissexto. // Os séculos saem da regra: 1900 não foi. // Mas os múltiplos de 400 voltam: 2000 foi. // Código: `ano % 4 == 0 and ano % 100 != 0 or ano % 400 == 0`.
2 A saída 450 mostra que 500 teve 10% de desconto, e não o desconto maior. // A condição do desconto maior usa "maior que 500", e 500 > 500 é falso. // Então cai no caso seguinte. // Sempre teste o valor exato da fronteira.
3 Lei de De Morgan: negar um E vira OU, negando cada parte. // NÃO (idade >= 18) é idade < 18. // NÃO tem_ingresso fica como está. // idade < 18 OU não tem ingresso.
4 Se você fizer a = b primeiro, o valor de a se perde. // Guarde antes: t = a. // Depois a = b e b = t. // Em Python, a troca em uma linha monta o par antes de atribuir.
5 Cada lado precisa ser menor que a soma dos outros dois. // São três comparações com E. // Teste 1, 2 e 3: 1 + 2 = 3 não é maior, então não forma. // Se ordenar, basta testar o maior.
6 1 h tem 3600 s: 7384/3600 dá 2 inteiros. // Sobram 7384 − 7200 = 184 s. // 184/60 dá 3 min e sobram 4 s. // Confere: 7200 + 180 + 4 = 7384.
@B2.2
1 Comece com o primeiro item como maior, não com zero. // Percorra o resto comparando. // Se achar um maior, troque. // Teste com todos negativos: começar em zero erraria.
2 Percorra do último ao primeiro, juntando letra a letra. // Ou troque a primeira com a última e ande para o meio. // Em Python, `texto[::-1]`. // Teste com texto vazio e com uma letra.
3 Passe tudo para minúsculas. // Para cada letra, veja se está em "aeiouáéíóúâêôãõà". // Some 1 a cada acerto. // Decida antes se o acento conta.
4 Comece com um dicionário vazio. // Para cada letra: `cont[l] = cont.get(l, 0) + 1`. // Uma passada só: O(n). // Pronto na biblioteca: `collections.Counter`.
5 Principal: linha igual a coluna. // Secundária: linha + coluna = 2. // O centro (1, 1) está nas duas. // Some tudo e tire o centro uma vez.
6 Um ponteiro começa na posição 0 e o outro na n − 1: distância n − 1. // Cada volta aproxima 1. // Quando se encontram, acabou: no máximo n − 1 voltas. // Por isso é O(n), e não O(n²).
7 Tire espaços e passe para minúsculas. // Compare a primeira letra com a última, a segunda com a penúltima. // Se alguma diferir, não é. // Pode parar no meio.
8 O MDC de a e b é o mesmo de b e do resto de a por b. // O resto diminui sempre, até 0. // Caso base: b = 0, resposta a. // Exemplo: mdc(84, 60), (60, 24), (24, 12), (12, 0): 12.
@B3.1
1 Cada comparação descarta metade: 1000, 500, 250… // Quantas vezes dá para dividir até sobrar 1? // 2⁹ = 512 e 2¹⁰ = 1024. // 10 comparações.
2 O laço de fora roda n vezes. // O de dentro dobra j: 1, 2, 4… até n são log₂ n passos. // Aninhados multiplicam. // O(n log n).
3 n ficou 3 vezes maior. // O tempo cresce com o quadrado: 3² = 9. // 9 · 2 = 18 s.
4 Cada passo reduz o problema à metade e faz um trabalho fixo. // São log₂ n passos. // Total: O(log n).
5 São 2ⁿ subconjuntos. // 2²⁰ = 1.048.576. // Um computador faz isso em menos de um segundo, com pouco trabalho em cada. // Com n = 40 já seria cerca de um trilhão.
6 Na lista ordenada, o primeiro item é o menor. // A divisão deixa 0 de um lado e n − 1 do outro. // Soma n + (n − 1) + … = O(n²). // Correção: pivô ao acaso ou mediana de três.
@B3.2
1 Ao ver um que abre, empilhe. // Ao ver um que fecha, desempilhe e confira se combina. // Pilha vazia na hora de fechar: errado. // No fim, a pilha precisa estar vazia. Teste "(]" e "((".
2 Os dois começam no início. // O lento anda 1 e o rápido 2. // Quando o rápido chega ao fim, o lento andou metade. // Decida qual meio devolver se a quantidade for par.
3 Fila circular: a próxima posição é (fim + 1) mod tamanho. // (4 + 1) mod 5 = 0. // Antes de inserir, confira se não está cheia.
4 Leia da esquerda para a direita, empilhando números. // Ao ver /, tire 2 e 8: 8/2 = 4. Empilhe 4. // Empilhe 3. Ao ver −, 4 − 3 = 1. // O segundo que sai é o da esquerda da conta.
5 Ao abrir uma página nova, a atual vai para a pilha "voltar". // Ao voltar, a atual vai para "avançar". // Ao abrir outra depois de voltar, "avançar" é esvaziada. // Teste no seu navegador.
6 Trocar as setas custa pouco, com o nó na mão. // Mas não há acesso pela posição: é preciso andar nó por nó. // No pior caso, n passos. // Quem já guarda o nó insere em O(1).
@B3.3
1 Estações são vértices e trilhos são arestas de mesmo custo. // A busca em largura visita por camadas: distância 1, 2, 3… // A primeira vez que chega ao destino é o menor caminho. // Com tempos diferentes entre estações, use Dijkstra.
2 5 vira a raiz. // 3 é menor: esquerda. 8 é maior: direita. // 1: menor que 5, menor que 3. 4: menor que 5, maior que 3. // O caminho mais longo tem 2 arestas.
3 Pré-ordem: raiz, esquerda, direita. // 5, depois a subárvore do 3: 3, 1, 4. // Depois o 8. // Em ordem daria 1, 3, 4, 5, 8.
4 Cada pré-requisito é uma seta. // Comece pelas tarefas sem seta de entrada e vá retirando. // Se todas saírem, essa é uma ordem possível. // Se sobrar alguma, há um ciclo e não dá.
5 Uma árvore é conectada e sem ciclo. // Cada vértice novo traz exatamente uma aresta. // n − 1 = 5.
6 Cada casa livre é um vértice ligado às vizinhas. // Todos os passos custam 1. // Busca em largura, com um mapa de visitados. // Com um alvo conhecido, A* com distância em quadras visita menos casas.
@B3.4
1 O guloso pega sempre a maior: 5, e faltam 3, que são três moedas de 1. // Total 4 moedas. // Testando sem o 5: 4 + 4, duas moedas. // O guloso só garante o ótimo em alguns conjuntos de moedas.
2 Para chegar ao degrau n, o último passo veio de n − 1 ou de n − 2. // f(n) = f(n − 1) + f(n − 2), com f(1) = 1 e f(2) = 2. // 1, 2, 3, 5, 8, 13.
3 Distância de edição conta trocas, inserções e remoções. // casa → caso: troca a por o. 1. // gato → rata: g por r e o por a. 2.
4 Capacidade 6. Combinações que cabem: 1 + 5 (pesos) vale 1 + 7 = 8. // 1 + 4 pesa 5 e vale 6. 1 + 3 pesa 4 e vale 5. // 3 + 4 pesa 7: não cabe. // Máximo 8.
5 Ordene pelo horário em que termina. // Pegue 9h–11h. A seguinte que começa depois de 11h: 11h–13h. // Depois 13h–15h. // São 3. Escolher quem acaba antes deixa mais espaço para as outras.
6 2²⁰ ≈ 10⁶: menos de um segundo. // 2⁶⁰ ≈ 1,15 · 10¹⁸. // A um bilhão por segundo, são cerca de 36 anos. // Para n grande, procure programação dinâmica ou uma aproximação.
@B4.1
1 Use `csv.DictReader` num `with open(...)`. // Comece a soma em 0. // Para cada linha, some `float(linha['valor'])`. // Trate vírgula decimal e linha vazia. // Teste com um arquivo de três linhas cuja soma você sabe.
2 Leia linha a linha. // O IP costuma ser o primeiro pedaço: `linha.split()[0]`. // Conte com `Counter`. // Mostre os maiores com `most_common(10)`.
3 Abra em modo binário, "rb". // Leia em pedaços e vá alimentando o `hashlib.sha256()`. // Compare os dois `hexdigest()`. // Iguais: mesmo conteúdo. Um byte diferente muda tudo.
4 range(5) dá 0, 1, 2, 3 e 4. // `if x % 2` fica com os ímpares: 1 e 3. // Elevados ao quadrado: [1, 9].
5 A chave de ordenação pode ser uma tupla. // Python compara o primeiro item e só olha o segundo no empate. // (tamanho, palavra) faz exatamente isso.
6 Percorra os pares com `items()`. // Monte outro dicionário com valor e chave trocados. // Se dois nomes têm o mesmo id, o último apaga o anterior. // Nesse caso, guarde listas.
7 Tupla é imutável. // Atribuir a uma posição levanta TypeError. // Para mudar, crie outra: `a = (9,) + a[1:]`. // Uma lista aceitaria.
8 `f.read()` puxaria os 20 GB para a memória. // Percorrer o arquivo com for traz uma linha por vez. // `sum(1 for _ in f)` conta sem guardar. // Em linhas gigantes, leia em blocos de bytes e conte os `\n`.
@B4.2
1 `git init`, crie o README e faça um commit. // Crie um ramo e mude a linha 1. Volte ao principal e mude a mesma linha de outro jeito. // `git merge ramo` avisa o conflito. // Abra o arquivo, escolha o texto e tire as marcas <<<<, ==== e >>>>. // `git add` e `git commit`.
2 Bisect é busca binária na história. // 500 pede 9 divisões, porque 2⁹ = 512. // Marque `good` e `bad` a cada teste. // Com um teste automático, `git bisect run` faz sozinho.
3 O commit não foi apagado: só ficou sem nome. // `git reflog` lista por onde o HEAD passou. // Ache o hash e crie um ramo nele. // Faça logo: um dia o Git limpa o que está solto.
4 Rebase cria commits novos com hashes novos. // O colega continua com os antigos, e as histórias divergem. // Em ramo compartilhado, use merge. // Rebase só no que é seu e ainda não foi enviado.
5 .gitignore só vale para o que ainda não é acompanhado. // `git rm --cached .env` tira do controle, e o arquivo fica no disco. // O histórico ainda guarda. // Troque as senhas: considere que foram lidas.
@B4.3
1 Um gerador produz cada valor uma vez. // sum() consumiu todos. // Depois disso ele está vazio: []. // Precisa de novo? Crie outro, ou guarde em lista.
2 Quase todo o tempo é espera de rede, sem conta. // asyncio atende muitas esperas numa thread só. // 200 s em sequência viram perto de 1 s, com limite de conexões. // Processos servem para conta pesada.
3 O decorador recebe a função e devolve outra. // Dentro, um laço de 3 tentativas com try. // Deu certo: return. Errou na última: raise. // Use `functools.wraps`. // Capture só os erros que faz sentido repetir.
4 Teste a fronteira: 11, 12 e 13. // Vazio e só espaços. // Acento e emoji, porque o tamanho em letras e em bytes é diferente. // E uma muito longa, para ver se há limite máximo.
5 Com shell=True, o texto inteiro vai para o interpretador de comandos. // host = "x; rm -rf ~" executa os dois. // Correto: `subprocess.run(["ping", "-c", "1", host])`. // E valide com `ipaddress` ou uma lista permitida.
@B5.1
1 Programa é o arquivo parado no disco. // Processo é ele rodando, com memória própria. // Thread é uma linha de execução dentro do processo. // Threads dividem a memória; processos, não. // Exemplo: um navegador tem vários processos, cada um com várias threads.
2 FCFS é a ordem de chegada: esperas 0, 4 e 4 + 3 = 7. Média 11/3. // SJF põe os curtos antes: 3, 4 e 5, com esperas 0, 3 e 7. // Média 10/3. // SJF dá a menor espera média, mas pode deixar os longos esperando.
3 A roda 2 (falta 1). B roda 2 (faltam 2). // A roda 1 e termina no tempo 5. // B roda 2 e termina no 7.
4 4 KiB = 0x1000: os três últimos dígitos hexadecimais são o deslocamento. // 0x51C4 separa em 5 e 1C4. // Página 5, deslocamento 0x1C4.
5 A thread 1 segura A e espera B. A 2 segura B e espera A. // Ninguém anda: deadlock. // Com a mesma ordem para todas, o círculo não se forma. // Outra saída: tentar a trava com tempo limite.
6 1, 2 e 3 faltam: 3 faltas. // 1 está lá. // 4 falta e expulsa o mais antigo, o 1: 4 faltas. // 1 falta de novo: 5. // LRU teria expulsado o 2.
@B5.2
1 Cada dígito soma r = 4, w = 2 e x = 1. // 6 = 4 + 2: dono lê e escreve. // 4: grupo lê. // 0: os outros, nada.
2 `-r` entra nas subpastas. // `--include` filtra os nomes. // O ponto é a pasta atual. // Junte `-n` para ver a linha e `-i` para ignorar maiúsculas.
3 Um sistema de arquivos tem limite de espaço e de inodes. // Cada arquivo gasta um inode. // Milhões de arquivos pequenos acabam com eles. // `df -i` mostra. Procure pastas de cache ou sessão.
4 rwx = 7. // r-x = 5. // --x = 1. // 751.
5 Cada linha de /etc/passwd termina com o shell. // O $ prende a busca no fim da linha. // -c conta as linhas em vez de mostrar.
6 `du -ah` mede cada item. // `2>/dev/null` esconde erros de permissão. // `sort -rh` ordena entendendo K, M e G. // `head -5` fica com cinco.
7 Bia não é a dona, então o primeiro dígito não vale para ela. // É do grupo ti: vale o 4, só leitura. // Não altera. // Mas, se ela puder escrever na pasta, pode apagar ou trocar o arquivo.
@B5.3
1 Campos: minuto, hora, dia, mês, dia da semana. // Minuto 0. // Hora */6: 0, 6, 12 e 18. // Todos os dias.
2 Com a variável vazia, sobra `/*`. // `set -u` para o script se a variável não existir. // `"${DIR:?}"/*` para se estiver vazia. // Teste antes com echo no lugar de rm.
3 O cron roda com PATH curto e em outra pasta. // Use o caminho completo dos comandos e arquivos. // Mande a saída para um log: `>> /var/log/x.log 2>&1`. // Leia o erro lá.
4 `[[ -d "$1" ]]` testa se é pasta. // `||` roda o bloco se falhar. // `>&2` manda para a saída de erro. // `exit 1` avisa quem chamou que deu errado.
5 `sshd -t` confere a sintaxe. // Recarregue o serviço, sem fechar a sessão atual. // Abra outra janela e entre de novo. // Só feche a primeira quando a segunda funcionar.
@B6.1
1 32 − 26 = 6 bits para aparelhos. // 2⁶ = 64. // Tire o endereço da rede e o de broadcast: 62.
2 HTTP 80 e HTTPS 443. // SSH 22. // DNS 53, em UDP e também em TCP.
3 /20 deixa 4 bits do terceiro número na rede: blocos de 16. // 45 fica entre 32 e 47. // Rede 172.16.32.0/20, com broadcast 172.16.47.255.
4 500 + 2 = 502 endereços. // 2⁸ = 256 é pouco; 2⁹ = 512 dá. // 9 bits para aparelhos: /23.
5 De /24 para /27 são 3 bits a mais. // 2³ = 8 sub-redes. // Cada uma com 32 endereços.
6 Cada resposta de DNS tem prazo de validade, o TTL. // Quem consultou antes usa a cópia guardada até vencer. // Antes de uma mudança, baixe o TTL com antecedência. // Mantenha o antigo no ar por um tempo.
7 São 4 redes seguidas: 2 bits. // 4 é múltiplo de 4, então o bloco começa certo. // /24 − 2 = /22: 192.168.4.0/22. // Se começasse em .5, não daria para juntar assim.
@B6.2
1 Ponha dois switches, dois PCs em cada e um roteador no meio. // Rede A: 192.168.1.0/24. Rede B: 192.168.2.0/24. // Dê ao roteador um IP em cada rede e ligue as interfaces. // Em cada PC, ponha IP, máscara e o roteador como gateway. // Pingue. Se falhar, confira o gateway.
2 Comece a captura e filtre por `dns`. // No terminal, `nslookup exemplo.com`. // Ache o par pergunta e resposta, com o mesmo Transaction ID. // Veja o tipo (A ou AAAA), o endereço e o TTL.
3 O SYN-ACK mede ida e volta na rede: 10 ms. // Os 3 s vêm depois, até o primeiro byte da resposta. // Esse tempo é do servidor pensando. // Procure lá: consulta lenta, fila, serviço externo.
4 Uma VLAN atravessa switches só por porta tronco. // Confira se as duas pontas são tronco e se a VLAN 10 está permitida. // Confira também se ela existe nos dois. // Depois veja as portas dos PCs.
5 `ip.addr` pega origem ou destino. // `&&` pede as duas condições. // `tcp.port` também vale para os dois lados. // Só de saída: `ip.src` e `tcp.dstport`.
6 Os canais têm 20 MHz de largura, e os números andam de 5 em 5 MHz. // 1, 6 e 11 não se sobrepõem. // Um em cada ponto. // Em lugar cheio, prefira 5 GHz.
@B6.3
1 Tire os zeros à esquerda: 2001:db8:0:42:0:0:0:ab. // Troque a maior sequência de zeros por ::. // 2001:db8:0:42::ab. // O :: só pode aparecer uma vez.
2 Ida e volta são rotas separadas. // O roteador do outro lado precisa saber o caminho para a rede do PC 1. // Sem isso, a resposta é descartada. // Confira a tabela de rotas dos dois.
3 O firewall lê de cima para baixo e para na primeira que serve. // 10.0.0.7 é da rede interna: a primeira já libera. // Ponha a regra específica antes da geral.
4 Se o salto 5 não encaminhasse, o 6 e o 7 não responderiam. // Muitos roteadores ignoram ou limitam respostas ao teste. // Só há defeito se tudo a partir dali falhar.
5 O serviço pode ouvir também em IPv6. // Descubra o endereço e tente de fora: `curl -6` ou `nc -6`. // Se abrir, a regra de IPv4 não protege nada. // Crie a regra equivalente.
@B7.1
1 Aluno e curso são coisas: uma tabela para cada. // Um aluno faz vários cursos, e um curso tem vários alunos: muitos para muitos. // Crie matricula(aluno_id, curso_id, data). // A chave é o par, que impede a matrícula repetida.
2 Muitos para muitos pede uma tabela no meio. // livro_autor(livro_id, autor_id), com chave nas duas colunas. // Se a ordem dos autores importa, ela mora aqui.
3 A chave é o par (aluno_id, curso_id). // nome_curso depende só de parte dela. // Isso quebra a 2ª forma normal. // Mova o nome para curso.
4 A chave é id. cep depende de id, e cidade depende de cep. // É uma dependência por tabela de terceiros: quebra a 3ª forma. // Separe cep(cep, cidade), se valer a pena na prática.
5 CHECK recusa a gravação na hora. // BETWEEN inclui as pontas 0 e 10. // Se a nota é obrigatória, some NOT NULL: nulo passa pelo CHECK.
6 O chefe é outra linha da mesma tabela. // chefe_id REFERENCES funcionario(id). // Aceita nulo, por causa de quem não tem chefe. // Para listar com o nome do chefe, junte a tabela com ela mesma.
@B7.2
1 LEFT JOIN mantém todos os alunos. // Quem não tem matrícula vem com as colunas dela nulas. // Filtre `WHERE m.aluno_id IS NULL`. // INNER JOIN esconderia justamente quem você quer.
2 Agrupe as matrículas por curso. // Conte em cada grupo. // Filtro sobre a conta vai no HAVING, não no WHERE.
3 Agrupe por e-mail. // Fique com os grupos de mais de um. // Para pegar também maiúsculas diferentes, agrupe por LOWER(email).
4 NOT EXISTS pergunta, para cada cliente, se há alguma venda dele. // Para na primeira que achar. // Não sofre com nulos, como o NOT IN.
5 COUNT(*) conta linhas: 10. // COUNT(coluna) pula os nulos: 7. // A diferença mostra quantos faltam preencher.
6 A consulta de dentro acha o maior. // A de fora pega o maior entre os menores que ele. // Empates no topo não atrapalham. // Outro jeito: DENSE_RANK e filtrar 2.
7 Janela é a conta que não junta as linhas. // Ordene por dia. // 6 anteriores mais a atual são 7. // Se faltar dia na tabela, a janela pega 7 linhas, e não 7 dias.
@B7.3
1 O índice guarda o e-mail como foi escrito. // LOWER(email) é outro valor, e o banco lê tudo. // `CREATE INDEX ON cliente (LOWER(email))`. // Confirme com EXPLAIN.
2 Os dois leram 100 antes de alguém gravar. // O último apaga o saque do outro. // Faça a conta dentro do UPDATE: o banco trava a linha. // A condição saldo >= 30 evita ficar negativo.
3 O plano se baseia em estatísticas. // Se estão velhas, ele escolhe mal. // `ANALYZE tabela` atualiza. // Rode EXPLAIN ANALYZE de novo e compare a estimativa.
4 Cada um lê "há dois" e grava só a própria saída. // Não mexem na mesma linha, então a trava comum não vê. // Serializable detecta e desfaz uma delas. // O código precisa tentar de novo.
5 O B-tree teria centenas de milhões de entradas. // BRIN guarda só o menor e o maior valor de cada faixa do disco. // Funciona porque a data segue a ordem de gravação. // Fica minúsculo.
@B8.1
1 401: faltou se identificar, ou o token não vale. A saída é entrar de novo. // 403: o servidor sabe quem é, e a resposta é não. // Entrar de novo não muda o 403.
2 Escolha uma API sem chave. // Faça `fetch(url)` e confira `r.ok`. // Transforme em JSON e crie um item para cada resultado com `textContent`. // Mostre "carregando", "nada encontrado" e o erro. // Teste sem internet.
3 Criou: 201, com o endereço do novo. // Já existe: 409, conflito com o estado atual. // Falta campo: 400, dizendo qual.
4 O endereço é a coisa, no plural; o verbo HTTP é a ação. // Lista e um: GET. // Criar: POST. Parte: PATCH. Apagar: DELETE. // Nada de /apagarLivro.
5 O navegador compara a especificidade: id, depois classe, depois elemento. // #menu a tem 1 id. // .link tem 1 classe. // O id ganha, mesmo que venha antes no arquivo.
6 Na tela: desligue o botão ao clicar. Ajuda, mas não garante. // No servidor: cada tentativa leva uma chave única. // Chave repetida devolve o mesmo resultado, sem cobrar. // Índice único na chave protege de dois ao mesmo tempo.
@B8.2
1 O código direto roda primeiro: A e D. // Promessas são microtarefas: rodam logo que ele acaba: C. // setTimeout espera a próxima volta: B. // A, D, C, B.
2 Troque o 88 por 89 e veja a nota de outra pessoa. // O login foi conferido; a posse, não. // Filtre por dono na consulta e devolva 404. // Escreva o teste com duas contas.
3 O comentário foi guardado e roda para todo mundo que abre: XSS armazenado. // Mostre como texto, com escape. // CSP limita o estrago se algo passar. // Cookie HttpOnly protege a sessão.
4 O JWT vale por si, sem consulta ao servidor. // Bloquear a pessoa no banco não muda o token já emitido. // Vida de minutos e renovação guardada no servidor. // Para casos graves, lista de bloqueio.
5 A imagem chega depois e empurra o texto. // A métrica é CLS, o deslocamento do conteúdo. // Com width e height, o navegador reserva o espaço. // Vale também para anúncios e fontes.
@B9.1
1 Funcional diz o que o app faz: marcar uma aula como concluída; registrar um treino; avisar a revisão do dia. // Não funcional diz como: abrir em menos de 2 s; funcionar sem internet. // Para cada um, escreva como você testaria.
2 "Fácil" não tem medida. // Escolha quem, qual tarefa, em quanto tempo e com que taxa. // 9 em 10 pessoas novas, criar a primeira tarefa, 1 minuto, sem ajuda. // Agora dá para testar com 10 pessoas.
3 Use dado, quando, então. // Dado: tenho conta. Quando: peço. Então: recebo um link. // Escreva os limites: 30 minutos, uma vez. // Não esqueça o caso triste: e-mail sem conta recebe a mesma mensagem na tela.
4 Fórmula PERT: (otimista + 4 · provável + pessimista)/6. // (1 + 4 · 3 + 11)/6 = 24/6. // 4 dias. // O pessimista puxa a média para cima, como na vida.
5 O mesmo if em cinco lugares: uma forma nova mexe nos cinco. // Strategy dá uma classe para cada forma, com o mesmo método. // Quem usa chama sem saber qual é. // Sobra um if só, na criação.
6 Cobertura mede linhas executadas. // Um teste sem conferência cobre e não prova nada. // Veja se o teste falha quando você estraga o código de propósito. // É a ideia do teste de mutação.
@B9.2
1 Em série, todos precisam estar no ar: multiplique. // 0,999⁴ ≈ 0,9960. // São cerca de 2,9 h fora do ar por mês.
2 Um dia tem 86.400 s. // 5.000.000/86.400 ≈ 58. // Pico: 58 · 5 ≈ 290.
3 Filas entregam "pelo menos uma vez": repetir é normal. // Guarde o id de cada mensagem tratada. // Se já existe, ignore. // Grave o id na mesma transação do efeito, quando der.
4 Sem ligação entre regiões, ou recusa ou aceita sem combinar. // Recusar um carrinho perde venda; juntar dois depois é simples. // Cobrar duas vezes é grave. // A escolha é por operação, não para o sistema todo.
5 Raft precisa da maioria para gravar. // 3 nós: maioria 2, aguenta 1 queda. // 4 nós: maioria 3, aguenta 1 queda. // O quarto só custa. 5 aguentam 2.
@B9.3
1 200.000 · 20 = 4.000.000 por dia. // Divida por 86.400. // Cerca de 46 por segundo. // Projete para o pico, de 3 a 5 vezes isso.
2 Em sequência, multiplique. // 0,99³ = 0,9703. // Cerca de 97%: quase 22 h fora por mês.
3 Rotas: POST /links e GET /{codigo}. // Tabela: codigo (chave), url, criado_em, dono. // Cache: codigo → url, com prazo. // O primeiro ponto que quebra é a leitura no banco, se o cache cair. // Escreva também o que faz quando dois códigos coincidem.
4 Lei de Little: em andamento = chegada · tempo. // 800 · 0,25 = 200. // Esse é o número mínimo de threads ou conexões, sem folga.
5 Cada letra tem 62 opções. // 62⁶ = 56.800.235.584. // Cerca de 56,8 bilhões. // Com 7 letras, 62 vezes mais.
6 Um mês: 30 milhões · 2 MB = 60 TB. // Um ano: 720 TB. // Com 3 cópias: 2.160 TB.
7 O balde ganha 2 por segundo: 2 · 1,5 = 3. // Não passa do limite de 5. // 3 pedidos passam. // Depois de 2,5 s parado, estaria cheio, com 5.
8 A chave da divisão decide onde cada escrita cai. // Por data, tudo de hoje vai para o mesmo lugar. // As outras máquinas ficam paradas. // Por conversa, a carga se espalha e cada conversa fica inteira.
@B10.1
1 Soma: 100. Média: 100/5 = 20. // Em ordem, o do meio é o terceiro: 3. // O 90 puxou a média. A mediana não se mexe.
2 Média: 30/5 = 6. // Quadrados das distâncias: 16, 4, 0, 4, 16. Soma 40. // Variância populacional: 40/5 = 8. // Desvio: √8 ≈ 2,83. // A amostral dividiria por 4: 10.
3 z = (nota − média)/desvio. // Primeira: (7 − 5)/1 = 2. // Segunda: (8 − 7)/2 = 0,5. // Na primeira você ficou bem mais acima da turma.
4 Somar desloca tudo: a média vai junto, e as distâncias não mudam. // Multiplicar por 3 estica: média e desvio triplicam. // A variância fica 9 vezes maior.
5 Benford: P(d) = log₁₀(1 + 1/d). // d = 2: log₁₀(1,5) ≈ 0,176. // Para d = 1 daria 30,1%.
6 Soma antiga: 9 · 20 = 180. // Nova soma: 220, com 10 números. // 22.
@B10.2
1 Suponha 10.000 pessoas: 100 doentes e 9.900 saudáveis. // Positivos verdadeiros: 99. Falsos: 5% de 9.900 = 495. // 99/594 ≈ 0,167. // A doença é rara, então os falsos dominam.
2 Erro padrão: 16/√64 = 2. // 95%: 1,96 · 2 = 3,92. // 50 ± 3,92.
3 Suponha 10.000 conexões: 200 ataques e 9.800 normais. // Alarmes certos: 190. Falsos: 294. // 190/484 ≈ 0,39. // Seis em cada dez alarmes são falsos.
4 Contagem em um intervalo: Poisson com média 2. // P(0) = e⁻². // 0,135.
5 O erro cai com a raiz de n. // Para dividir por 3, multiplique n por 3² = 9.
6 Zero em n não quer dizer taxa zero. // Regra dos três: limite de 95% ≈ 3/n. // 3/100 = 3%.
@B10.3
1 n = z² · p(1 − p)/margem². // Pior caso: p = 0,5, então p(1 − p) = 0,25. // 3,8416 · 0,25/0,0009 ≈ 1.067,1. // Arredonde para cima: 1.068.
2 Kappa = (observado − acaso)/(1 − acaso). // (0,9 − 0,7)/(1 − 0,7) = 0,2/0,3. // 0,67. // 90% parecia mais do que é.
3 Ordene os p e compare o menor com α/4 = 0,0125: 0,010 passa. // O segundo com α/3 ≈ 0,0167: 0,020 não passa. // Holm para no primeiro que falha. // Só um resultado vale.
4 Beta(1 + 8, 1 + 2) = Beta(9, 3). // Média: 9/(9 + 3) = 0,75. // Fica entre 0,8 dos dados e 0,5 da priori.
5 Repetir a mesma pergunta mede a variação do modelo, não a variedade de perguntas. // Tratar como 100 deixa o intervalo estreito demais. // Tire a média por pergunta e analise as 20. // Ou use um modelo com efeito por pergunta.
6 Regra rápida: n por grupo ≈ 16/d². // 0,25² = 0,0625. // 16/0,0625 = 256. // Vale para 80% de poder e α de 5%.
