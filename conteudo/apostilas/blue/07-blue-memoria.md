# Forense de memória
resumo: O que só existe na RAM: processos escondidos, conexões, senhas e código injetado.
modulo: S7
# O que você vai saber fazer
Capturar a memória com o menor estrago e seguir um roteiro no Volatility 3 até o processo suspeito.
# *
# Caso resolvido: o svchost errado
**1. Lista e árvore.** `windows.pslist` e `windows.pstree`. Um `svchost.exe` tem como pai o `explorer.exe`. O normal é `services.exe`.

**2. Caminho.** `windows.cmdline` mostra que ele roda de uma pasta temporária, e não de System32. Também falta o `-k` que o verdadeiro usa.

**3. Escondidos.** `windows.psscan` acha processos que a lista normal não mostra. Compare os dois.

**4. Rede.** `windows.netscan` liga o número do processo a um endereço de fora na porta 443.

**5. Injeção.** `windows.malfind` mostra uma região com permissão de escrever e executar que começa com `MZ`: um executável dentro da memória de outro.

**6. Tire e confira.** Extraia, calcule o hash, procure por ele e passe uma regra YARA.

**7. Conclusão com medida.** Quatro sinais independentes apontam para o mesmo processo. Um só, como o `malfind`, não bastaria: programas legítimos também geram código na memória.
# Teste-se
**1.** Por que capturar a memória antes de desligar? *Resposta:* ela some sem energia.

**2.** Capturar altera a memória? *Resposta:* sim, um pouco. Registre a ferramenta e o horário.

**3.** Um processo em psscan e fora do pslist está sempre escondido? *Resposta:* não. Pode ter terminado.

**4.** Por que a chave do disco cifrado interessa? *Resposta:* ela fica na RAM enquanto o disco está aberto.
# Folha para consultar
- Pais normais: `wininit` abre `services`, que abre `svchost`.
- Nomes parecidos: `scvhost`, `lsasss`. Leia letra por letra.
- Ordem: processos, linha de comando, rede, bibliotecas, injeção, extração.
- Guarde a saída de cada comando no caso.
