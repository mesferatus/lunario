# Colocar no ar
resumo: Imagem pequena, entrega automática, sinais para enxergar e Kubernetes sem susto.
modulo: J6
# O que você vai saber fazer
Empacotar a aplicação, publicar a cada mudança aprovada e achar a causa de uma lentidão pelos sinais.
# *
# Caso resolvido: o contêiner que reinicia sem parar
**A situação.** No Kubernetes, o pod fica em `CrashLoopBackOff`.

**1. O que ele disse antes de morrer.** `kubectl logs pod --previous`.

**2. O que o cluster viu.** `kubectl describe pod`. Aparece `OOMKilled`: passou do limite de memória.

**3. Por quê.** O limite é 512 MB. A JVM usa memória além do heap: metaespaço, threads e buffers.

**4. Ajuste com medida.** Limite de 768 MB e `-XX:MaxRAMPercentage=70`. Deixe folga para o que não é heap.

**5. E se fosse a sonda?** Uma `livenessProbe` curta demais mata a aplicação que ainda está subindo. Use `startupProbe`.

**6. Confirme.** Olhe o gráfico de memória por um dia. Se sobe sem parar, é vazamento, e mais memória só adia.
# Teste-se
**1.** Por que construir a imagem em duas etapas? *Resposta:* a final leva só o que roda, sem compilador nem código.

**2.** Diferença entre liveness e readiness? *Resposta:* a primeira reinicia; a segunda só para de mandar pedidos.

**3.** Média de 200 ms está boa? *Resposta:* veja o percentil 99. A média esconde quem espera 5 s.

**4.** Onde guardar a senha do banco? *Resposta:* num cofre de segredos, nunca na imagem nem no repositório.
# Folha para consultar
- Registro diz o que houve, métrica diz quanto, rastro diz onde.
- Imagem: usuário sem privilégio e versão fixa.
- Volta rápida vale mais que publicação perfeita.
- Alerta no que a pessoa sente: erros e demora.
