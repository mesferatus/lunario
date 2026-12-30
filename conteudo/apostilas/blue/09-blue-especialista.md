# Nuvem, Linux e celulares
resumo: O método é o mesmo, mas a prova mora em outro lugar.
modulo: S9
# O que você vai saber fazer
Investigar uma chave de nuvem vazada, um servidor Linux invadido e saber o limite do que se obtém de um celular.
# *
# Caso resolvido: chave de nuvem no repositório
**A situação.** Uma chave de acesso foi publicada num repositório. Vinte minutos depois, a conta gasta demais.

**1. Desative a chave, não apague.** Desativada, ela continua aparecendo nos registros para a investigação.

**2. O que ela fez.** No CloudTrail, filtre pela chave: `CreateUser`, `CreateAccessKey`, `RunInstances`, `GetObject`.

**3. Procure a volta.** Quem entra cria outra porta: usuários, chaves, funções e regras novas. Remova todas.

**4. Sessões temporárias.** Desativar a chave não derruba as sessões já abertas com ela. Revogue também.

**5. Preserve.** Cópia dos discos das máquinas criadas, antes de desligá-las.

**6. Corrija a causa.** Função com credencial temporária no lugar de chave fixa, varredura de segredos no repositório e alerta de gasto.
# Teste-se
**1.** Apagar o commit resolve? *Resposta:* não. Robôs leem em segundos. Troque a chave.

**2.** Contêiner reiniciado: onde está a prova? *Resposta:* quase sempre fora dele: registros do cluster, da imagem e da rede.

**3.** Onde ver persistência em Linux? *Resposta:* cron, unidades do systemd, `authorized_keys`, arquivos de perfil do shell.

**4.** Posso extrair o celular de alguém da equipe? *Resposta:* só com base legal e autorização por escrito. Dado pessoal não vira da empresa por estar num aparelho.
# Folha para consultar
- Nuvem: identidade é o novo perímetro. Comece por quem fez o quê.
- Linux: `last`, `journalctl`, `/var/log/auth.log`, `ss -tulpn`, `/proc`.
- Ligue os registros **antes** do incidente e guarde em outra conta.
- Celular: aparelho em modo avião, carregado, e registro do estado da tela.
