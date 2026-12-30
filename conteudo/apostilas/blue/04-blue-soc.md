# SOC na prática com Wazuh
resumo: Coletar, criar regras, reduzir ruído e caçar o que nenhuma regra pegou.
modulo: S4
# O que você vai saber fazer
Tratar um alerta do começo ao fim, escrever uma regra que não dispara à toa e registrar a decisão.
# *
# Caso resolvido: triagem de um alerta
**O alerta.** `powershell.exe` com um comando codificado em Base64, às 14h12, na máquina de uma pessoa do financeiro.

**1. O que é normal aqui?** Algum programa da empresa faz isso? Procure o mesmo comando nas outras máquinas nos últimos 30 dias.

**2. Quem chamou.** O processo pai foi o Word. Um editor de texto abrindo o PowerShell é forte sinal de documento malicioso.

**3. Decodifique sem executar.** O texto baixa um arquivo de um endereço desconhecido.

**4. Alcance.** Outras máquinas falaram com esse endereço? Quem mais recebeu o e-mail?

**5. Decida.** Verdadeiro positivo, gravidade alta. Isole a máquina e passe para a resposta a incidentes, com o que você já sabe.

**6. Devolva para a regra.** "Processo do Office abrindo interpretador de comandos" vira uma detecção melhor que "PowerShell com Base64", que também pega ferramentas legítimas.
# Teste-se
**1.** Uma regra gera 500 alertas falsos por dia. Desligo? *Resposta:* ajuste primeiro: exceção estreita, com motivo e prazo.

**2.** Detectar por hash ou por comportamento? *Resposta:* o hash muda com um byte. O comportamento é mais caro de trocar.

**3.** Hora errada nas máquinas atrapalha? *Resposta:* muito. Sem NTP, a linha do tempo não fecha.

**4.** O que é uma hipótese de caça? *Resposta:* uma frase testável, como "alguém usa tarefa agendada para voltar depois de reiniciar".
# Folha para consultar
- Alerta: quem, o quê, quando, onde, é normal, até onde foi.
- Sigma descreve a regra uma vez e converte para cada ferramenta.
- Meça: tempo para detectar, tempo para responder, parcela de falsos.
- Teste a regra: provoque o evento no laboratório e veja se ela dispara.
