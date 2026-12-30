# Hardware e arquitetura
resumo: Do gabinete ao transistor: escolher, montar, diagnosticar e entender o que a CPU faz.
modulo: B1
# O que você vai saber fazer
Ao terminar, você escolhe peças que combinam, monta um computador, acha a causa de um PC que não liga e explica por que um programa espera pela memória.

| Sintoma | Primeira suspeita |
| --- | --- |
| Nem liga | fonte, cabo, botão do painel |
| Liga e desliga | aquecimento, cooler, curto |
| Liga sem imagem | memória mal encaixada, monitor na placa errada |
| Lento com disco em 100% | pouca RAM ou HD antigo |
| Desliga só em jogo | fonte fraca ou temperatura |
# *
# Caso resolvido: o PC que não dá imagem
**A situação.** Depois de uma limpeza, o PC liga, os coolers giram e a tela fica preta.

**1. Olhe o que mudou.** A limpeza mexeu em peças. A memória e os cabos são os suspeitos, não o Windows.

**2. Do mais barato ao mais caro.** Confira o cabo de vídeo e em qual saída ele está: se há placa de vídeo, use a dela.

**3. Uma variável por vez.** Desligue da tomada, tire as memórias e recoloque só um pente, até ouvir o clique. Se der imagem, teste os outros um a um.

**4. Reduza ao mínimo.** Placa-mãe, processador, um pente e fonte. Se ligar assim, a culpada é uma das peças que ficou de fora.

**5. Registre.** Anote o que testou e o resultado. É o mesmo método que você vai usar em rede, em código e em forense.
# Teste-se
**1.** Um programa de 12 GB roda num PC com 8 GB de RAM. O que acontece? *Resposta:* o sistema usa o disco como extensão da memória. Funciona, mas muito mais lento.

**2.** Por que 1 TB aparece como 931 GB? *Resposta:* o fabricante conta 10¹² bytes e o sistema divide por 2³⁰.

**3.** Quanto é 10110 em binário? *Resposta:* 16 + 4 + 2 = 22.

**4.** Dobrar o número de núcleos dobra a velocidade? *Resposta:* só da parte que pode ser dividida. O pedaço em sequência limita o ganho.
# Folha para consultar
- Ordem de velocidade: registrador, cache, RAM, SSD, HD, rede.
- Hexadecimal: cada dígito são 4 bits. FF = 255.
- Compatibilidade: soquete, tipo de memória, potência da fonte, tamanho do gabinete.
- Antes de tocar em peças: desligue da tomada e descarregue a eletricidade do corpo no metal do gabinete.
