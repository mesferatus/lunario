# IA clássica
resumo: Busca, lógica, incerteza, otimização e reforço: o que veio antes das redes e ainda vale.
modulo: I3
# O que você vai saber fazer
Reconhecer quando um problema é de busca, de restrição ou de probabilidade, e escolher o algoritmo pela garantia que ele dá.

| Problema | Método |
| --- | --- |
| menor número de passos | busca em largura |
| menor custo, com uma boa estimativa | A* |
| jogo de dois | minimax com poda alfa-beta |
| horário, sudoku | satisfação de restrições |
| diagnóstico com incerteza | rede bayesiana |
| agir e aprender com prêmio | aprendizado por reforço |
# *
# Caso resolvido: A* no papel
**O problema.** De S a G. Custos: S–A 1, S–B 4, A–B 2, A–G 7, B–G 3. Estimativas até G: S 6, A 5, B 3, G 0.

**1. Regra.** Abra sempre o nó com menor f = g + h: gasto até aqui mais estimativa.

**2. Abra S.** A: 1 + 5 = 6. B: 4 + 3 = 7.

**3. Abra A.** B por A: 3 + 3 = 6, melhor que 7. G por A: 8 + 0 = 8.

**4. Abra B.** G por B: 6 + 0 = 6, melhor que 8.

**5. Abra G.** Caminho S, A, B, G com custo 6.

**6. Por que confiar.** As estimativas nunca passam do custo real: de A o real é 5, de B é 3 e de S é 6. Com isso, A* garante o melhor caminho.
# Teste-se
**1.** O que acontece com A* se h = 0 sempre? *Resposta:* vira a busca de custo uniforme: certa, e mais lenta.

**2.** A poda alfa-beta muda a jogada escolhida? *Resposta:* não. Só evita olhar o que não pode mudar a decisão.

**3.** Por que a subida de encosta falha? *Resposta:* para num topo pequeno e não enxerga o maior.

**4.** Explorar ou aproveitar: qual o risco de só aproveitar? *Resposta:* ficar preso à primeira opção razoável.
# Folha para consultar
- Largura: ótima com custos iguais, gasta memória. Profundidade: leve, sem garantia.
- Heurística admissível: nunca exagera o custo.
- Cadeia de Markov: o próximo passo só depende do atual.
- Q-learning: Q ← Q + α(r + γ · maior Q seguinte − Q).
