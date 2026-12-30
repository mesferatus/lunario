# Redes
resumo: O caminho de um pacote, endereços, sub-redes e como diagnosticar uma conexão.
modulo: B6
# O que você vai saber fazer
Explicar o que acontece entre digitar um endereço e a página abrir, dividir uma rede e achar em que camada está o defeito.

| Teste | O que prova |
| --- | --- |
| `ping` no próprio roteador | cabo ou Wi-Fi e endereço local |
| `ping 1.1.1.1` | saída para a internet |
| `nslookup site` | DNS |
| `curl -v https://site` | porta, TLS e resposta |
# *
# Caso resolvido: dividir uma rede
**O pedido.** A rede 192.168.10.0/24 precisa virar quatro: administração, equipe, visitas e câmeras.

**1. Quantos bits.** Quatro partes pedem 2 bits: /24 vira /26.

**2. Tamanho.** Sobram 6 bits: 64 endereços por parte, 62 para aparelhos.

**3. Faixas.**

| Rede | Aparelhos | Broadcast |
| --- | --- | --- |
| .0/26 | .1 a .62 | .63 |
| .64/26 | .65 a .126 | .127 |
| .128/26 | .129 a .190 | .191 |
| .192/26 | .193 a .254 | .255 |

**4. Confira um endereço.** 192.168.10.100 fica entre .64 e .127: segunda rede.

**5. Por que separar.** Visita não deve enxergar câmera. A divisão só protege quando há regra no firewall entre as partes.
# Teste-se
**1.** O site abre pelo IP e não pelo nome. Onde está o defeito? *Resposta:* no DNS.

**2.** TCP ou UDP para chamada de vídeo? *Resposta:* UDP. Um pedaço atrasado não serve mais, então não vale reenviar.

**3.** Quantos aparelhos cabem num /28? *Resposta:* 16 − 2 = 14.

**4.** O que é um endereço 169.254.x.x? *Resposta:* o aparelho não recebeu endereço do DHCP.
# Folha para consultar
- Portas: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS, 3389 RDP, 445 SMB.
- Privados: 10/8, 172.16/12 e 192.168/16.
- TCP abre em três passos: SYN, SYN-ACK, ACK.
- Diagnóstico de baixo para cima: cabo, endereço, rota, DNS, aplicação.
