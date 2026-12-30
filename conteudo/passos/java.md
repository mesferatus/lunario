@J1.1
1 Os dois são inteiros, então a divisão é inteira. // 3,5 perde a parte decimal: 3. // Para ter 3.5, um deles precisa ser double: `7 / 2.0`.
2 Crie um `Scanner(System.in)`. // Leia o primeiro número, a operação e o segundo. // Use um `switch` nas quatro operações. // Trate divisão por zero e operação desconhecida. // Repita até a pessoa digitar "sair". // Teste 7 / 2 e veja se quer double.
3 A conta anda da esquerda para a direita. // 5 + 3 = 8, ainda número. // 8 + "a" vira texto: "8a". // Daí em diante só junta: "8a5", "8a53".
4 A divisão inteira corta em direção ao zero: −7/3 = −2. // Resto: −7 − (−2 · 3) = −1. // Para um resto sempre positivo, `Math.floorMod(-7, 3)` dá 2.
5 'A' tem o código 65. // O (int) vale só para 'A': 65 + 1 = 66. // Na segunda, a soma acontece dentro e o resultado vira letra: B.
6 Menor que 2 não é primo. // Se n tem divisor, um deles é no máximo a raiz de n. // Por isso basta ir até d · d ≤ n. // Achou resto 0: pare, não é primo. // Teste 1, 2, 9 e 97.
7 x++ usa 5 e depois x vira 6. // ++x primeiro vira 7 e usa 7. // 5 + 7 = 12. // Em código de verdade, separe em linhas.
@J1.2
1 Array vazio não tem média: trate antes. // `soma` começa em 0 e `maior`, no primeiro item. // Um laço só faz os dois. // Divida por double: `(double) soma / v.length`. // Teste com todos negativos.
2 Comece com a = 0 e b = 1. // A cada volta: próximo = a + b, a = b, b = próximo. // Imprima os 10 primeiros: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34. // Tente com recursão e veja como fica lento perto de 45. // Com int, estoura depois do 46: use long.
3 i = 0 e j = v.length − 1. // Enquanto i < j: guarde v[i], ponha v[j] em v[i] e o guardado em v[j]. // i++ e j--. // Com tamanho ímpar, o do meio fica no lugar.
4 Chame de C(n) o total: C(0) = C(1) = 1. // C(n) = 1 + C(n − 1) + C(n − 2). // C(2) = 3, C(3) = 5, C(4) = 9.
5 Três posições: 0, 1 e 2. // v[3] não existe. // Compila, mas quebra ao rodar. // No laço, use `i < v.length`, nunca `<=`.
6 Caso base: um dígito só devolve ele mesmo. // n % 10 é o último dígito e n / 10 tira esse dígito. // 472: 2 + soma(47) = 2 + 7 + 4 = 13. // Negativo: use o valor absoluto.
7 == pergunta se é o mesmo array na memória: não é. // `Arrays.equals` compara item por item: são iguais. // Array dentro de array pede `Arrays.deepEquals`.
@J2.1
1 Atributo `private BigDecimal saldo`. // Sem `setSaldo`: só `depositar` e `sacar`. // Os dois recusam valor zero ou negativo. // `sacar` lança exceção se o valor passar do saldo. // Teste: sacar tudo funciona, um centavo a mais não, e o saldo fica igual depois do erro.
2 static pertence à classe, não ao objeto. // Todas as contas enxergam o mesmo. // Uma cópia. // Sem static seriam 5.
3 Java passa uma cópia da referência. // p passa a apontar para outro objeto, só dentro do método. // O de fora continua com o antigo. // Se fosse `p.x = 9`, aí mudaria: é o mesmo objeto.
4 Os dois "nome" são o parâmetro: ele recebe a si mesmo. // O atributo continua nulo. // `this.nome` é o do objeto. // A maioria dos editores avisa.
5 Record já dá campos fixos e equals. // O construtor compacto confere antes de guardar. // `if (valor.signum() < 0) throw new IllegalArgumentException(...)`. // Nulo também: `Objects.requireNonNull`. // Agora não existe Dinheiro inválido no programa.
6 Classe que faz tudo muda por muitos motivos. // Agrupe os atributos que são usados juntos. // Cada grupo vira uma classe com os métodos dele. // Faça aos poucos, com os testes passando.
@J2.2
1 `interface Forma { double area(); }`. // `record Circulo(double raio)` e `record Retangulo(double base, double altura)` a implementam. // Ponha as duas em uma `List<Forma>` e some as áreas. // Quem soma não sabe a forma. // Crie um triângulo sem mexer na soma: esse é o ganho.
2 A variável é Animal, mas o objeto é Gato. // O método é escolhido pelo objeto, ao rodar. // Sai o som do Gato. // Já um atributo seria o do tipo da variável.
3 A regra do Java: classe ganha de interface. // O método pronto da interface é só um plano reserva. // Duas interfaces com o mesmo método obrigam você a escolher.
4 O HashSet usa o hashCode para escolher a gaveta. // Hashes diferentes: gavetas diferentes. // O equals nem é chamado. // Regra: iguais por equals precisam do mesmo hashCode. Record faz isso sozinho.
5 Herdar traz todos os métodos públicos. // Alguém chama `remove(0)` e tira do fundo. // Guarde uma lista privada e mostre só push, pop e peek. // No dia a dia, `ArrayDeque` já resolve.
6 T precisa saber se comparar: `Comparable`. // `super` aceita quem compara pela classe-mãe. // A lista é só lida: `extends`. // Regra: quem fornece usa extends, quem recebe usa super.
@J3.1
1 `class SaldoInsuficienteException extends RuntimeException`. // Guarde o saldo e o valor pedido como atributos. // Mensagem clara, sem dado sensível. // Lance em `sacar`. // Teste com `assertThrows` e confira que o saldo não mudou.
2 O try prepara o 1 e o finally roda antes de sair. // O return do finally toma o lugar. // Pior: ele também engole exceções. // finally só para fechar e limpar.
3 equals compara o valor e o número de casas: 1 e 2 casas, falso. // compareTo compara só o valor: 0. // Para dinheiro, use compareTo.
4 100/3 = 33,333… // Arredonde para baixo: 33,33 · 3 = 99,99. // Sobra 1 centavo. // Dê à primeira: 33,34. // Confira: a soma tem que dar 100,00.
5 A causa verdadeira é o último "Caused by". // Desça até ele. // Ignore org.springframework e java.base. // A primeira linha do seu pacote é onde olhar.
6 A exceção some, e ninguém sabe o que houve. // Quem recebeu null quebra em outro lugar. // Capture só o que sabe resolver. // Se não sabe, deixe subir ou embrulhe guardando a causa.
@J3.2
1 `filter(p -> p.idade() > 18)`. // `map(Pessoa::nome)`. // `sorted()`. // `toList()`. // A ordem importa: filtrar antes dá menos trabalho. // Acento no nome: use um `Collator` em português. // "Maiores de 18" costuma incluir quem tem 18: troque por >= se for o caso.
2 flatMap abre cada lista dentro do mesmo fluxo. // mapToInt evita embrulhar cada número. // sum fecha a conta. // [[1, 2], [3]] dá 6.
3 A primeira parte de groupingBy é a chave: a turma. // A segunda diz o que fazer com cada grupo: a média. // Saem pares turma → média. // Em ordem: passe `TreeMap::new` no meio.
4 filter só combina o que fazer. // Nada roda até uma etapa final, como toList ou count. // Sem ela, não imprime. // Efeito dentro de filter é má ideia de qualquer jeito.
5 Set não aceita repetidos. // HashSet perde a ordem; LinkedHashSet guarda a de entrada. // Volte para lista. // Ou `distinct()`, que usa equals.
6 Não dá para guardar tudo. // Fila com a menor nota na frente, de tamanho 10. // Chegou uma maior que a da frente: tire a da frente e ponha a nova. // Memória fixa, e cada nota custa log 10.
@J3.3
1 Duas threads somam 1 cem mil vezes no mesmo int. // Espere as duas com join e imprima. // Dá menos de 200.000: ler, somar e gravar são três passos. // Ponha `synchronized` no método: sempre 200.000. // Troque por `AtomicInteger` e compare.
2 Threads ≈ núcleos · (1 + espera/conta). // 30/10 = 3. // 4 · 4 = 16. // É ponto de partida: meça. // Com threads virtuais, a conta muda para tarefas de espera.
3 O Spring cria um service só para todos. // Dois pedidos ao mesmo tempo escrevem no mesmo campo. // Um vê o dado do outro: falha grave de sigilo. // Passe o usuário como parâmetro.
4 Ler, somar e gravar separados perdem contagem. // merge faz os três de uma vez, com trava na chave. // Só vale com ConcurrentHashMap. // Com HashMap, o mapa pode até se corromper.
5 Cada uma segura o que a outra quer. // Ordem única: sempre A antes de B. // Ou tryLock com prazo: não conseguiu, solta tudo e tenta de novo. // Melhor ainda: travar menos.
6 Cada núcleo pode guardar sua cópia, e o JIT pode tirar a leitura do laço. // volatile obriga a ler a mudança. // Melhor: `CountDownLatch`, que espera sem gastar CPU.
@J3.4
1 -Xmx limita só o heap. // Threads, classes e buffers ficam fora dele. // Heap cheio mais o resto passa de 1 GB, e o sistema mata. // `-XX:MaxRAMPercentage=75` deixa folga.
2 CPU parada: ninguém está calculando. // Todos esperam. // Tire três `jstack` com 5 s de intervalo. // Veja em que linha as threads se repetem: banco, rede ou trava. // Confira a fila do grupo de conexões.
3 static nunca é solto pela coleta. // Cada chave nova fica para sempre. // Sintoma: memória em escada, coletas longas e o erro no fim. // Caffeine com tamanho máximo e validade.
4 Uma conexão faz 1/0,05 = 20 por segundo. // 10 conexões: 200. // Acima disso, forma fila. // Encurtar o uso de cada conexão rende mais que aumentar o grupo.
5 O JIT viu que ninguém usa o resultado e apagou a conta. // Também há aquecimento: as primeiras voltas são lentas. // JMH cuida dos dois. // Devolva o valor do método de teste.
@J4.1
1 Crie o projeto no start.spring.io com Web e Validation. // `TarefaController` com `@RequestMapping("/tarefas")`. // POST devolve 201 e o endereço; GET, 200; PUT ou PATCH, 200; DELETE, 204. // Regras no service; dados numa lista por enquanto. // Id inexistente: 404. // Teste cada rota com curl e depois com `MockMvc`.
2 O erro é de quem pediu: 400. // Diga o campo e o motivo, sem detalhes internos. // `@NotBlank` no DTO e `@Valid` no controller. // Um `@RestControllerAdvice` dá o mesmo formato a todos os erros.
3 No controller, outra entrada (fila, tarefa agendada) escaparia da regra. // Na entidade, ela vale sempre. // `tarefa.renomear()` confere e lança exceção. // O controller só traduz em 409.
4 200 quer dizer deu certo: o cliente segue em frente. // Já existe é conflito: 409. // Corpo no padrão ProblemDetail, com título e detalhe. // Crie um teste que confere o código.
5 A tarefa mora dentro do projeto: /projetos/7/tarefas. // Filtro e página vão depois da interrogação. // No Spring, a primeira página é 0: a segunda é page=1. // Limite o tamanho máximo da página.
6 E-mail: `@Email` aceita vazio, por isso o `@NotBlank` junto. // Senha: `@Size` com mínimo e máximo. // Idade: `@Min(18)`. // Sem `@Valid` no controller, nada disso roda.
@J4.2
1 Suba o PostgreSQL com Docker. // Ponha url, usuário e senha em variáveis de ambiente. // `@Entity` Projeto e Tarefa, com `@ManyToOne(fetch = LAZY)` na Tarefa. // Tabelas criadas por Flyway, em `V1__criar.sql`. // `ddl-auto: validate`. // Liste as tarefas com o projeto e conte as consultas no log.
2 1 consulta traz os 50 pedidos. // Cada um busca o cliente: 50. // Cada um busca os itens: 50. // 101. // `join fetch` ou `@EntityGraph` baixam para uma ou duas.
3 O Spring põe um representante em volta do objeto. // A chamada de dentro usa `this` e não passa por ele. // O segundo roda na transação do primeiro. // Mova para outra classe.
4 @Version guarda um número que sobe a cada gravação. // O segundo tenta gravar com o número velho. // Nenhuma linha muda, e vem a exceção. // Devolva 409 e peça para recarregar.
5 O Spring lê o nome do método. // findBy + DonoId + And + FeitaFalse + OrderBy + CriadaEm + Desc. // Passou de três condições: escreva com `@Query`. // Devolva uma `Page` se a lista cresce.
6 O e-mail não volta atrás; o banco volta. // Envie só depois do commit: `@TransactionalEventListener(phase = AFTER_COMMIT)`. // Se cair entre os dois, o e-mail se perde. // Para não perder: outbox.
@J4.3
1 Cada partição tem um leitor só dentro do grupo. // 4 partições, 4 trabalhando. // 2 esperam, prontos para substituir. // Para usar os 6, aumente as partições antes.
2 A chave do cache vem dos parâmetros. // Sem parâmetro, a chave é a mesma para todos. // O primeiro grava, os outros leem as notas dele. // Passe o id do usuário como parâmetro. // Teste com duas contas.
3 Cada camada repete tudo que está abaixo. // Multiplique: 2 · 3 · 4 = 24. // Quando o serviço está mal, isso o derruba de vez. // Repita em uma camada só, com espera crescente.
4 O cron do Spring tem 6 campos: segundo, minuto, hora, dia, mês, semana. // 0 segundo, 30 minutos, 7 horas. // Qualquer dia e mês, de segunda a sexta. // Defina o fuso com `zone`.
5 Aberto: parou de tentar, para dar descanso. // A chamada recebe a resposta reserva na hora. // Passado o tempo, deixa algumas testarem. // Deram certo: fecha. Falharam: abre de novo.
@J5.1
1 Crie duas pessoas, Ana e Bia, e uma tarefa da Ana. // Com `MockMvc`, peça a tarefa como Bia. // Espere 404. // Peça como Ana: 200. // Repita para editar e apagar, conferindo que a tarefa segue igual. // Tire o filtro por dono do código: o teste precisa falhar.
2 O token vale por si até vencer. // Bloquear no banco não o alcança. // Até 15 minutos. // Negue a renovação já. // Caso grave: lista de tokens bloqueados, consultada a cada pedido.
3 Quem não existe responde na hora; quem existe passa pelo hash lento. // O tempo entrega quais e-mails têm conta. // Faça o hash de uma senha falsa também quando não existe. // Mesma mensagem nos dois casos e limite de tentativas.
4 verify prova que chamou, não que funcionou. // O método poderia devolver lixo. // Confira o que voltou, ou o estado depois. // verify serve para efeitos, como "enviou o e-mail".
5 Um teste por tipo de quem pede. // Sem token: 401. // Outro dono: 404, e a tarefa continua no banco. // Dono: 204, e ela sumiu. // Papel sem permissão: 403.
6 Teste as fronteiras e um passo para cada lado. // −0,1 recusa, 0 aceita, 10 aceita, 10,1 recusa. // 7,55 tem duas casas: recusa. // Vazio e texto também.
@J5.2
1 A assinatura confere e o emissor é o certo. // Mas aud diz para quem ele foi feito: a loja. // Aceitar deixaria a loja falar com a API de notas em nome da pessoa. // 401. Configure a validação de audiência: ela não vem ligada sozinha.
2 Uma propriedade vale para qualquer entrada. // Ida e volta: decodificar(codificar(t)) = t. // O jqwik gera centenas de textos, com vazio, acento e emoji. // Quando falha, ele mostra o menor caso.
3 À noite aqui já é amanhã em UTC. // O código mistura `LocalDate.now()` com data em UTC. // Receba um `Clock` e fixe no teste. // Escreva um caso às 23:30.
4 O repositório é quase só a consulta. // O mock troca justamente a parte que pode errar. // Testcontainers sobe um PostgreSQL de verdade. // 2 testes que conferem o resultado valem mais que os 6.
5 A pessoa recebe página com 5 ou nenhuma. // O total mostra que existem outras. // O banco trabalhou por 15 que ninguém viu. // Ponha o dono na consulta. // Assim a paginação e a contagem saem certas.
@J6.1
1 Comece pelas regras: ABERTO → EM ANÁLISE → CONTIDO → ENCERRADO. // Entidade com os métodos que mudam o estado e recusam o salto errado. // API com validação e ProblemDetail. // PostgreSQL com Flyway. // Login com papéis ANALISTA e LÍDER. // Auditoria: quem, quando e o que mudou. // Testes de regra, de acesso e de integração. // Dockerfile em duas etapas e CI. // README com desenho, como rodar e decisões. // Uma parte por semana, sempre com o projeto rodando.
2 O Docker refaz da primeira camada mudada em diante. // As dependências vêm antes do src: ficam guardadas. // Copiar src e compilar: refeitos. // Na segunda etapa, copiar o jar e o que vem depois. // Por isso o pom.xml é copiado antes do código.
3 Cada linha vira uma camada, e a antiga continua lá. // `docker history` mostra. // Troque a senha: considere vazada. // Passe por variável na hora de rodar ou por secret de build.
4 ENCERRADO é final para o registro ser confiável. // Opção 1: incidente novo, com ligação ao antigo. // Opção 2: REABERTO, só para o líder, com motivo gravado. // Nunca mude direto no banco. // Teste a passagem permitida e a proibida.
5 Pense no que não pode chegar à produção. // Código que não compila ou teste falhando. // Segredo no código. // Dependência com falha grave. // Imagem com falha crítica, ou estilo fora do padrão. // Proteja o ramo principal para o CI valer.
@J6.2
1 30 dias = 720 h. // Pode falhar 0,5%. // 720 · 0,005 = 3,6 h. // Metade gasta em um dia pede parar mudanças arriscadas.
2 Percentil não se tira média. // Se quase todos os pedidos vão ao primeiro, o geral fica perto de 100. // Precisa juntar as contagens de cada faixa. // No Prometheus: some os histogramas e só depois `histogram_quantile`.
3 12 · 15 = 180. // O banco aceita 100, e parte fica reservada. // Os últimos pods recebem erro de conexão. // Com 6 por pod, são 72. // Ou o PgBouncer divide poucas conexões entre todos. // Conte também a atualização, quando há pods a mais.
4 Liveness diz "estou vivo", e falhar reinicia. // Readiness diz "posso receber", e falhar só tira da fila. // Ligue a readiness ao fim da carga. // startupProbe segura a liveness enquanto parte.
5 CPU alta pode não incomodar ninguém. // Alerte pelo que a pessoa sente: erro ou demora. // Ponha um tempo, para não tocar por um pico. // Junte o link do que fazer. // Se ninguém precisa agir, não é alerta.
@J7.1
1 Pergunte: importa qual, ou só o que ele contém? // Dois endereços iguais são trocáveis. // Objeto de valor, fixo: mudou, cria outro. // Seria entidade para uma empresa que cadastra imóveis.
2 setStatus(2) esconde a regra: aprovar() a mostra. // processar() pode ser qualquer coisa: emitirNota(). // dados não diz de quem: pedidosPendentes. // Use a palavra que quem trabalha na área fala.
3 "Atualizado" obriga cada um a descobrir o que mudou. // A linha inteira faz a sua tabela virar contrato. // Também espalha dado pessoal. // EnderecoAlterado, com o id e o endereço novo.
4 8 serviços são 8 deploys, 8 monitoramentos e rede no meio. // 3 pessoas não dão conta. // Um programa só, com pacotes separados e contrato entre eles. // Teste de arquitetura para ninguém furar. // Separe um só quando houver motivo medido.
5 Não há transação comum entre dois serviços. // Cada passo tem o seu desfazer. // Cobrança falhou: libere a reserva. // Mensagem repetida não pode liberar duas vezes: idempotência. // Reserva com prazo cobre o caso de tudo cair.
6 A porta fala a língua do domínio. // Buscar pode não achar: `Optional`. // Salvar recebe o Incidente do domínio, sem anotações. // O adaptador com JPA mora fora e converte. // Nos testes, um mapa em memória serve de adaptador.
@J7.2
1 1.000/150 ≈ 6,67. // Não existe meia partição: 7. // Deixe folga para o pico: 10 ou 12. // Aumentar depois muda para onde vai cada chave.
2 Suba o Kafka com Testcontainers. // Publique com o id do incidente como chave e um id do evento. // No leitor, grave o id do evento em tabela com chave única, na mesma transação do aviso. // No teste, envie a mesma mensagem duas vezes. // Espere com Awaitility e confira: um aviso só. // Tire a tabela e veja o teste falhar.
3 Sobra: 1.000 − 800 = 200 por segundo. // 120.000/200 = 600 s. // 10 minutos. // Se a chegada subir para 1.000, nunca zera.
4 Sem exceção, o Spring entende que deu certo. // Confirma, e a mensagem se perde. // Deixe a exceção subir. // Configure tentativas com espera e, no fim, a fila de mensagens mortas. // Vigie essa fila.
5 A ordem só existe dentro da partição. // Sem a mesma chave, foram para partições diferentes. // Se o número de partições mudou, a mesma chave mudou de lugar. // Use o id do pedido como chave. // E um número de versão, para descartar o velho.
6 A ordem importa por entrega: o id dela é a chave. // Nome com assunto e versão: entregas.status.v1. // Chave "status" jogaria tudo em uma partição. // Chave vazia perderia a ordem.
7 Ele quer o estado atual, não a história. // O compactado guarda pelo menos a última mensagem de cada chave. // Chave: id do cliente. // Lendo do começo, monta a própria cópia. // Valor nulo quer dizer apagado.
@J7.3
1 Desfaça na ordem inversa, só o que foi feito. // Feito: pedido e estoque. Cobrança não aconteceu. // Devolva o estoque. // Cancele o pedido, com o motivo. // Cada desfazer precisa aguentar ser repetido.
2 Tabela outbox: id, tópico, chave, corpo, criado_em, enviado_em. // Grave o pedido e a linha na mesma transação. // Um `@Scheduled` lê as não enviadas em ordem, com `FOR UPDATE SKIP LOCKED`. // Publica, espera a confirmação e marca. // Derrube entre publicar e marcar, e suba de novo. // Conte: nenhum pedido sem evento. Pode haver repetido, que o leitor ignora.
3 O que dá para desfazer vem primeiro: reservar. // No meio, o que decide: cobrar. // Depois, o que só precisa ser repetido até dar certo: o e-mail. // E-mail antes da cobrança seria promessa sem volta.
4 A marca de enviado estava na transação que caiu. // Ao voltar, a linha parece nova. // Publica de novo: o evento sai duas vezes. // Entrega pelo menos uma vez. // O leitor guarda os ids já tratados.
5 Ignorar o cancelamento deixaria a reserva presa para sempre. // Grave "cancelada" com o id, mesmo sem reserva. // Quando ela chegar, veja a marca e recuse. // Teste as duas ordens.
6 Os dois leram 100 e gravaram 90: devia ser 80. // Deixe a conta com o banco: `saldo = saldo - 10`. // A linha fica travada, e o segundo usa o valor novo. // `WHERE saldo >= 10` evita negativo. // 0 linhas mudadas: recuse.
7 Se mudam sempre juntos, são um assunto só. // A saga traria estados no meio e código para desfazer. // Junte no mesmo serviço e banco. // Uma transação comum resolve. // A melhor saga é a que não foi preciso fazer.
