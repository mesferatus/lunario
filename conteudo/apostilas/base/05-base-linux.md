# Sistemas operacionais e Linux
resumo: O que o sistema faz por baixo e como mandar nele pelo terminal.
modulo: B5
# O que você vai saber fazer
Andar pelo terminal sem medo, achar o processo que trava a máquina, automatizar uma tarefa e deixar um servidor menos exposto.
# *
# Caso resolvido: o disco encheu
**A situação.** Um servidor avisa "No space left on device".

**1. Confirme.** `df -h` mostra qual partição encheu. `df -i` mostra se acabaram os inodes, isto é, arquivos pequenos demais em quantidade.

**2. Ache o culpado.** `du -xh --max-depth=1 / | sort -h | tail` e vá descendo na pasta maior.

**3. Pense antes de apagar.** Log grande de um serviço que roda? Apagar não libera espaço enquanto o processo segura o arquivo. Veja com `lsof +L1`.

**4. Resolva com segurança.** Esvazie com `truncate -s 0 arquivo.log`, ou reinicie o serviço.

**5. Evite a volta.** Configure a rotação de logs e um alerta em 80%. Consertar sem prevenir é marcar a próxima queda.
# Teste-se
**1.** O que significa 640 numa permissão? *Resposta:* dono lê e escreve, grupo lê, os outros nada.

**2.** Processo e thread são a mesma coisa? *Resposta:* não. Threads do mesmo processo dividem a memória.

**3.** Por que não usar `kill -9` de cara? *Resposta:* o programa não tem chance de salvar nem de fechar arquivos.

**4.** O que faz `comando > saida.txt 2>&1`? *Resposta:* manda a saída normal e a de erro para o mesmo arquivo.
# Folha para consultar
- r = 4, w = 2, x = 1. Pasta precisa de x para entrar.
- `ps aux`, `top`, `free -h`, `ss -tulpn`, `journalctl -u serviço`.
- Script: comece com `set -euo pipefail` e ponha aspas nas variáveis.
- SSH: chave no lugar de senha, sem login direto como root, atualizações em dia.
