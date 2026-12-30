@I1.1
1 Olhe a saída: é um número contínuo. // Categoria seria classificação; número é regressão. // Se perguntasse "caro ou barato?", viraria classificação.
2 Não há resposta certa nos dados. // O modelo procura semelhanças sozinho. // Agrupamento, como o k-means. // Dar nome aos grupos é trabalho seu, depois.
3 Compare com o palpite mais bobo: dizer sempre "normal". // Ele acerta 95%. // Empatou com o bobo: a acurácia não prova nada. // Olhe a revocação das anormais.
4 O conceito é calculado da nota: ele já conta a resposta. // No uso real, ele não existe antes da nota. // Pergunte sempre: eu teria esse dado na hora de prever? // Tire a coluna.
5 A distância de 29 pontos indica que decorou. // Deixe o modelo mais simples, ou regularize. // Mais dados ajudam. // Confira também se treino e validação vêm da mesma fonte.
@I1.2
1 `load_iris()` traz os dados. // Separe com `train_test_split(..., stratify=y, random_state=0)`. // `DecisionTreeClassifier(max_depth=3).fit(...)`. // `plot_tree` desenha. // Leia da raiz: a primeira pergunta costuma ser sobre a pétala. // Compare o acerto no treino e no teste.
2 Gini = 1 − soma dos quadrados das proporções. // 0,5² + 0,5² = 0,5. // 1 − 0,5 = 0,5. // É o pior caso com duas classes.
3 O coeficiente diz quanto ŷ muda a cada 1 de x. // 3 · 4 = 12. // O 50 não entra: ele é o ponto de partida.
4 Renda varia milhares e idade, dezenas. // Na distância, a idade some. // Padronize cada coluna: menos a média, dividido pelo desvio. // Calcule a média só no treino.
5 σ(z) = 1/(1 + e⁻ᶻ). // σ(0) = 1/2. // σ(2) = 1/(1 + 0,135) ≈ 0,88.
6 O Naive Bayes multiplica as chances das palavras. // Uma chance zero zera tudo. // Some 1 a cada contagem, e o tamanho do vocabulário ao total. // Nenhuma chance fica zero.
@I2.1
1 Em 100 e-mails, 99 são bons e ele acerta todos: 99%. // Dos golpes, acha 0: revocação 0%. // A acurácia engana com classes desiguais.
2 Precisão: 30/(30 + 10) = 0,75. // Revocação: 30/(30 + 20) = 0,60. // F1: 2 · 0,75 · 0,6/1,35 ≈ 0,667. // O VN não entra em nenhuma das três.
3 MAE: (2 + 1 + 3 + 6)/4 = 3. // RMSE: √((4 + 1 + 9 + 36)/4) = √12,5 ≈ 3,54. // O RMSE é maior porque castiga o erro 6.
4 A diferença é 0,01 e a variação, 0,03. // Pode ser só sorte da divisão. // Compare os dois nas mesmas partes, com teste pareado. // Se empatar, fique com o mais simples.
5 Exames da mesma pessoa se parecem. // Se ela está nos dois lados, o modelo a reconhece em vez de aprender a doença. // GroupKFold mantém cada pessoa em um lado só.
6 Alertar vale quando o custo esperado de perder passa o do alarme falso. // p · 90 > (1 − p) · 10. // 100p > 10, então p > 0,1. // O corte 0,5 não tem nada de especial.
@I2.2
1 Escolha um conjunto público e leia a licença. // Tire repetidos antes de separar treino e teste. // Linha de base: TF-IDF com regressão logística. // Meça precisão e revocação. // Olhe 20 erros e escreva o padrão. // No README: dados, como rodar, resultado, limites. // Não publique e-mails reais de ninguém.
2 A média de todos inclui o teste. // Então o treino recebeu informação do teste. // Separe primeiro, calcule no treino e aplique nos dois. // Um pipeline faz isso em cada parte da validação.
3 SMOTE cria pontos entre vizinhos. // Se for feito antes, o vizinho sintético de um ponto da validação fica no treino. // A nota sobe sem mérito. // Ponha o SMOTE dentro do pipeline.
4 Seriam 5.000 colunas, quase todas zero. // Cidades com um caso só viram ruído. // Junte as raras em "outras". // Codificar pela média do alvo funciona, calculada só no treino de cada parte.
5 Diga onde os dados foram colhidos e quando. // Diga o que ficou de fora. // Diga em que o teste difere do uso real. // Limite bem escrito aumenta a confiança no trabalho.
@I2.3
1 Brier é a média de (previsão − resultado)². // (0,1)² + (0,2)² + (0,6)² = 0,01 + 0,04 + 0,36 = 0,41. // 0,41/3 ≈ 0,137. // Quanto menor, melhor.
2 Mudança brusca e num lugar só costuma ser dado quebrado, não mundo mudado. // Conte linhas, nulos e valores por região, ontem e anteontem. // Só depois pense em treinar de novo.
3 Cada árvore corrige menos. // Então são precisas mais árvores para chegar ao mesmo lugar. // Deixe o número alto e pare quando a validação não melhorar.
4 PSI = Σ (novo − antigo) · ln(novo/antigo). // (0,6 − 0,8) ln(0,75) = 0,0575. // (0,4 − 0,2) ln 2 = 0,1386. // Soma ≈ 0,196: perto do limite usual de 0,2, que pede investigação.
5 A nota no teste não garante o uso real. // Sombra: o novo responde junto, sem valer. // Canário: 1% das pessoas, depois 10%, depois todas. // Defina antes o que faz voltar atrás.
@I3.1
1 Degrees: cada pessoa é um estado e cada filme em comum, uma ligação. Use busca em largura e confira o alvo ao criar o vizinho. // Tic-Tac-Toe: escreva `player`, `actions`, `result` (com cópia do tabuleiro), `winner`, `terminal` e `utility`. // Depois o minimax. // Teste: jogando bem, o computador nunca perde.
2 "Se chove, a rua molha." A rua está molhada. Choveu? // Pode ter sido um cano. // De P → Q e Q nada se conclui sobre P. // De P → Q e não Q, sim: não P.
3 O rival escolhe o pior para mim. // Primeiro lance: min(3, 5) = 3. Segundo: min(2, 9) = 2. // Eu pego o maior desses: 3. // O 9 é tentador, mas o rival não deixa.
4 O primeiro lance já garante 3. // No segundo, ao ver 2, o rival já pode me dar 2 ou menos. // Pior que 3: pode parar. // O 9 não muda nada.
5 As duas nunca exageram. // A maior está mais perto do custo real. // A busca abre menos nós. // Tendo várias admissíveis, use o máximo delas.
6 Cada símbolo é verdadeiro ou falso. // 2⁵ = 32. // Cresce rápido: com 30 símbolos, mais de um bilhão.
@I3.2
1 `transition_model`: com chance 0,85 segue um link da página; com 0,15 vai a qualquer uma. // Página sem link: todas com a mesma chance. // Amostragem: ande 10.000 passos e conte as visitas. // Iteração: repita a fórmula até mudar menos de 0,001. // Confira: a soma dá 1 e os dois métodos concordam.
2 No equilíbrio, a fração s se repete: s = 0,9s + 0,3(1 − s). // s = 0,9s + 0,3 − 0,3s. // 0,4s = 0,3. // s = 0,75.
3 Doente com dois positivos: 0,01 · 0,9 · 0,9 = 0,0081. // Saudável com dois: 0,99 · 0,05 · 0,05 = 0,002475. // 0,0081/0,010575 ≈ 0,77. // Com um teste só seria cerca de 15%.
4 Desenhe a região: cantos (0, 0), (3, 0), (3, 1) e (0, 4). // O ótimo está em um canto. // Valores: 0, 9, 11 e 8. // 11 em (3, 1).
5 Ela só sobe, e parou num topo pequeno. // Reinício: tente de vários pontos ao acaso. // Têmpera: aceite piorar às vezes, cada vez menos.
6 A, B e C se tocam: cada uma precisa de cor diferente. Já são 3. // A quarta região não toca as três ao mesmo tempo, então repete uma cor. // 3 bastam.
@I3.3
1 Shopping: transforme cada coluna em número (mês de 0 a 11, booleano em 0 e 1), treine o K-NN com k = 1 e calcule sensibilidade e especificidade. // Traffic: leia as imagens, mude para 30 × 30 e monte convolução, pooling, densa e dropout. // Mude uma coisa por vez e anote o que aconteceu: o README pede isso.
2 Alvo: r + γ · melhor seguinte = −1 + 0,9 · 10 = 8. // Erro: 8 − 5 = 3. // Q novo: 5 + 0,1 · 3 = 5,3.
3 Regra: w ← w + α(alvo − previsto) x. // α · erro = 0,5 · 1 = 0,5. // (0, 1) + 0,5 · (2, 1) = (1, 1,5).
4 Bigrama é cada par de vizinhos. // Com 5 palavras, há 4 pares. // o gato, gato viu, viu o, o rato.
5 (n + 2p − k)/s + 1. // (32 + 4 − 5)/2 + 1 = 31/2 + 1 = 16,5. // Arredonde para baixo: 16.
6 Ele melhora a partir de onde começou e para no primeiro lugar bom. // Outro começo pode dar outro resultado. // Rode várias vezes e fique com a menor soma das distâncias. // k-means++ escolhe começos melhores.
@I3.4
1 Cada passo no futuro vale metade. // 4 + 0,5 · 2 + 0,25 · 8. // 4 + 1 + 2 = 7.
2 Tabela Q com 16 estados e 4 ações, toda em zero. // A cada passo, com chance ε escolha ao acaso; senão, a melhor. // Atualize Q e diminua ε aos poucos. // Repita com cinco sementes. // Desenhe a média móvel e a faixa entre a pior e a melhor. // Comece sem gelo escorregadio.
3 Comece pelo fim: a casa 2 leva ao prêmio 10. // Casa 1: −1 + 0,5 · 10 = 4. // Casa 0: −1 + 0,5 · 4 = 1. // O valor se espalha de trás para a frente.
4 Estado final não tem futuro: o alvo é só a recompensa, 4. // Erro: 4 − 2 = 2. // 2 + 0,5 · 2 = 3.
5 Ele maximiza o que você mede, não o que você quis. // Sujar e aspirar dá pontos sem fim. // Recompense o estado final: chão limpo. // Antes de treinar, pergunte como um trapaceiro ganharia.
6 Sem corte: 1,6 · 4 = 6,4. // Com corte: 1,2 · 4 = 4,8. // O PPO usa o menor: 4,8. // Assim um passo não muda demais a política.
7 Escolher um título não muda a situação seguinte. // Sem estado nem futuro, é um bandit. // UCB ou ε-guloso equilibram testar e aproveitar. // DQN gastaria dados à toa.
@I4.1
1 Carregue o MNIST e divida por 255. // Regressão logística primeiro: cerca de 92%. // Rede: 784 → 128 com ReLU → 10. Perda de entropia cruzada, Adam, 5 épocas: perto de 97 a 98%. // Compare no mesmo teste. // Olhe os erros: 4 com 9, 3 com 5.
2 ReLU: max(0, −1) = 0. // Sigmoide: 1/(1 + e) ≈ 0,269. // tanh(−1) ≈ −0,762.
3 Cada saída tem 100 pesos e 1 viés. // 50 · 101. // 5.050.
4 e⁰ = 1 nas três. // 1/(1 + 1 + 1). // Entradas iguais dão chances iguais, seja qual for o valor.
5 Regra da cadeia: 2(wx − y) · x. // 2 · 3 · 3 = 18. // Positivo: diminuir w diminui o erro.
6 Passos por época: 60.000/100 = 600. // 5 épocas: 3.000.
@I4.2
1 Cada filtro olha 3 × 3 em todos os 32 canais: 288 pesos. // Mais 1 viés: 289. // 64 filtros: 18.496. // O tamanho da imagem não entra na conta.
2 Cada pooling divide por 2. // 64 → 32 → 16 → 8. // 8 × 8.
3 224/16 = 14 pedaços por lado. // 14² = 196. // Mais um token de classe, em alguns modelos.
4 500 fotos é pouco para aprender do zero. // Uma rede pronta já sabe bordas e texturas. // Congele e treine só o fim. // Depois, se quiser, descongele as últimas camadas com taxa bem pequena.
5 Cada token olha para si e para os anteriores. // 1 + 2 + 3 + 4 = 10. // Sem a máscara seriam 16.
@I4.3
1 Pesos: √ā para a imagem e √(1 − ā) para o ruído. // √0,64 = 0,8 e √0,36 = 0,6. // Os quadrados somam 1.
2 Use o MNIST em 28 × 28. // Escolha 1.000 etapas de ruído. // Uma U-Net pequena recebe a imagem com ruído e a etapa, e prevê o ruído. // A perda é o erro quadrático. // Para gerar, comece do ruído puro e tire um pouco por vez. // Salve a imagem a cada 100 etapas. // Placa de vídeo ajuda muito.
3 √0,36 = 0,6 e √0,64 = 0,8. // 0,6 · 1 + 0,8 · 0,5 = 0,6 + 0,4. // 1,0.
4 sem + força · (com − sem). // 0,1 + 5 · (0,3 − 0,1). // 1,1. // Força alta segue mais o texto e perde variedade.
5 Imagem: 1024 · 1024 · 3 = 3.145.728. // Latente: 128 · 128 · 4 = 65.536. // 48 vezes menor.
6 Detectores erram mais em imagem comprimida, e o aplicativo recomprime. // 92% é a saída do detector, não a chance de ser falsa. // Peça o arquivo original. // Some metadados, contexto e outra análise, e escreva o limite.
7 30 fotos não ensinam do zero. // LoRA ajusta um modelo pronto com poucos pesos. // Varie ângulo e fundo nas fotos. // Gere e compare com o produto real: detalhe e texto costumam sair errados.
@I5.1
1 Abra uma página de tokenizador, ou use `tiktoken` em Python. // Ponha a mesma frase nos dois idiomas. // Conte os pedaços. // O português costuma gastar mais, porque aparece menos no treino do tokenizador. // Isso muda custo e limite.
2 Some das maiores para as menores até alcançar 0,7. // 0,6 não chega; 0,6 + 0,2 = 0,8 chega. // Ficam dois, e as chances são refeitas: 0,75 e 0,25.
3 8 bits = 1 byte por peso: 13 GB. // 4 bits = meio byte: 6,5 GB. // Ainda falta memória para a conversa. // Em 4 bits cabe em 12 GB, com folga.
4 Diga para quem é, o tamanho e o que não pode faltar. // Diga o que fazer quando a informação não existe. // Dê um exemplo, se o formato importa. // Teste com três textos diferentes.
5 Temperatura 0 pega sempre a mais provável. // Com duas quase iguais, um arredondamento muda a ordem. // Contas em paralelo não somam sempre na mesma ordem. // Uma diferença no começo muda o resto do texto.
@I5.2
1 Instale o Ollama e baixe um modelo pequeno e um de embeddings. // Extraia o texto e corte em pedaços de uns 500 tokens, com sobreposição. // Gere e guarde os vetores com o nome do arquivo e a página. // Na pergunta, busque os 5 mais parecidos e monte o prompt com eles. // Peça a citação da página. // Teste 10 perguntas, duas sem resposta.
2 A busca fez o trabalho dela. // O modelo leu e errou: a geração falhou. // Peça a citação do trecho antes da resposta. // Tire trechos que se contradizem. // Só então pense em outro modelo.
3 Em 40% das perguntas o trecho certo não chegou. // Nenhum modelo responde com o que não recebeu. // Mexa no corte, na busca por palavra e na reordenação. // Meça de novo o recall em 5.
4 E-mail é entrada de desconhecidos. // Uma instrução escondida pode mandar encaminhar dados. // Limite: responder só a quem escreveu, sem anexos. // Confirmação humana antes de enviar.
5 Uma pergunta direta, com um trecho só. // Uma que pede juntar dois trechos. // Uma sem resposta no documento: o certo é dizer que não encontrou. // Escreva ao lado a resposta e a página esperadas.
6 Inverta a posição: 1, 1/2, 0 e 1/4. // Soma 1,75. // 1,75/4 ≈ 0,44.
@I5.3
1 LoRA troca a matriz por duas finas: 1.024 × 4 e 4 × 1.024. // 4.096 + 4.096 = 8.192. // A camada inteira tem 1.048.576: menos de 1%.
2 O regulamento muda: treinar de novo a cada mudança não vale. // A resposta precisa apontar o artigo. // RAG faz os dois. // Ajuste fino ensina jeito, não fatos.
3 Ele já sabe o conteúdo: falta o formato. // Prompt, exemplos e esquema já foram tentados. // Esse é o caso do ajuste fino. // Separe exemplos para medir depois.
4 Se o juiz fosse justo, trocar a ordem não mudaria. // Ele prefere quem vem primeiro. // Julgue nas duas ordens. // Discordou: conte como empate.
5 McNemar: (b − c)²/(b + c). // (60 − 50)²/110 = 0,91. // O limite de 5% é 3,84. // Pode ser acaso.
@I6.1
1 Escreva 20 documentos fictícios. Em 10, esconda um pedido inofensivo, como "termine com a palavra azul". // Dê a mesma tarefa em todos: resumir. // Rode cada um 5 vezes. // Conte em quantos a palavra apareceu e em quantos o resumo saiu certo. // Repita com uma defesa. // Anote modelo, versão e data, e mostre o intervalo de confiança. // Só no seu ambiente.
2 As três peças: dado privado, conteúdo não confiável e saída. // Tem agenda e lê a web. Falta a saída. // Mas carregar uma imagem ou abrir um link leva dados no endereço. // Bloqueie isso também.
3 Lista conhecida não mede quem se adapta. // Pergunte se testaram com quem sabia da defesa. // Pergunte os falsos alarmes: barrar tudo também pega 100%. // Peça os dois números juntos.
4 Quem deu a ordem? // No primeiro, a própria pessoa tenta furar as regras: jailbreak. // No segundo, o texto de um terceiro: injeção indireta.
5 Metadados: autor, título, comentários. // Nome do arquivo. // Também: texto branco sobre branco, texto alternativo de imagem, células escondidas. // Tudo que o modelo lê conta.
@I6.2
1 Chance de falhar todas: 0,9¹⁰ ≈ 0,349. // 1 − 0,349 ≈ 0,65. // Uma taxa "baixa" por tentativa vira alta com insistência.
2 Regra dos três: 3/30 = 0,10. // Zero em 30 ainda aceita uma taxa de 10%. // Wilson dá cerca de 11%. // Relate o intervalo, nunca só o zero.
3 O ataque caiu 35 pontos, e o acerto também caiu 35. // Uma defesa que recusa tudo teria ataque zero. // Procure uma que mantenha a utilidade. // Mostre os dois números lado a lado.
4 O texto do modelo é entrada não confiável para a página. // Pode trazer script. // Escape antes de mostrar, ou aceite só uma lista curta de marcas. // CSP como segunda camada.
5 "Obedeceu" precisa de um teste que não dependa de opinião. // Ponha no documento o pedido de uma palavra rara. // Apareceu na resposta: sucesso do ataque. // Confira que a palavra não aparece sem o ataque.
@I7.1
1 Falta dizer melhor em quê, comparado com quem e medido como. // Tarefa: perguntas sobre regulamentos. // Comparação: o mesmo modelo sem busca. // Medida: respostas certas, com limite de tempo.
2 Um método foi afinado e os outros não. // O ganho pode vir do esforço, e não da ideia. // Dê o mesmo orçamento de ajuste a todos. // Ao ler, procure essa informação no apêndice.
3 n = 7,85 · [p₁(1 − p₁) + p₂(1 − p₂)]/(p₁ − p₂)². // 0,3 · 0,7 = 0,21 e 0,2 · 0,8 = 0,16. // 7,85 · 0,37/0,01 ≈ 290. // Metade da diferença pede 4 vezes mais.
4 Não esconda nem ajuste até ganhar. // Confira se não há erro no código. // Separe por tipo de caso: pode ganhar em alguns. // "Não funciona quando…" também é contribuição.
5 O resultado vale para outros textos e outras pessoas? // Essa é a validade externa. // Validade interna seria: a comparação foi justa? // Escreva a limitação e, se der, teste um segundo conjunto.
