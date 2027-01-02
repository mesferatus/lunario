<h1 align="center">
  ☾ Lunário ☽
</h1>

<p align="center">
  Almanaque encantado da rotina: dia, semana, estudos e treino guiados pela lua. Abre sem internet e guarda tudo no seu aparelho.
</p>

<p align="center">
  <img src="public/logo.svg" alt="Ícone do Lunário: lua cor de cobre e estrela creme" width="120"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-1f2a44?style=flat-square&logo=react&logoColor=white" alt="React 18"/>
  <img src="https://img.shields.io/badge/TypeScript-5.6-222244?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.6"/>
  <img src="https://img.shields.io/badge/Vite-5-252525?style=flat-square&logo=vite&logoColor=white" alt="Vite 5"/>
  <img src="https://img.shields.io/badge/Android-Capacitor-1f2a44?style=flat-square&logo=capacitor&logoColor=white" alt="Android Capacitor"/>
  <img src="https://img.shields.io/badge/Windows-Electron-252525?style=flat-square&logo=electron&logoColor=white" alt="Windows Electron"/>
</p>

---

## ✦ Sumário

- [Sobre o Projeto](#-sobre-o-projeto)
- [Telas](#-telas)
- [Temas](#-temas)
- [Conteúdo de Estudo](#-conteúdo-de-estudo)
- [Privacidade](#-privacidade)
- [Como Rodar](#-como-rodar)
- [Android e Windows](#-android-e-windows)
- [Atualização](#-atualização)
- [Estrutura](#-estrutura)

---

## ✦ Sobre o Projeto

O Lunário abre no dia de hoje e responde uma pergunta: o que vem agora. A semana se monta sozinha a partir das noites de aula, os estudos já vêm com vídeos, anotações, cartões e exercícios, e o treino segue uma fila que não pune quem falta.

A Luma, uma muda de lua, cresce e troca de fase com o céu de verdade. Não existe nível, ponto nem sequência para perder.

---

## ✦ Telas

| Tela | O que faz |
|---|---|
| Início | A semana no topo, blocos do dia com check em um toque, pendências que se repetem e avisam na hora, modo "dia corrido" e o que ficou para trás |
| Calendário | Mês, semana, lista e ano; a semana se monta pelas noites de aula, com troca de bloco só naquela semana, feriados e, se você ligar, os eventos do Google Agenda |
| ITA | Plano de estudo que se refaz quando sai a data da prova, simulado com relógio e correção, caderno de erros, fórmulas em PDF e leituras da pesquisa |
| Estudos | Trilhas de base, inteligência artificial, segurança e Java; cada aula em abas: vídeos, anotações, cartões, exercícios e minhas notas |
| Treino | Fichas A, B e C com pré-ativação, boneco animado por exercício, cargas, cronômetro, fichas editáveis e medidas |
| Faculdade | Matérias com mais de um dia, provas, entregas, média e quanto falta para passar |
| Cuidados | Tarefas que voltam contando da última vez, com histórico e horário marcado |
| Ciclo | Ciclo menstrual ao lado das fases da lua, com senha opcional e fora da sincronização até você ligar |
| Espiritualidade | Calendário da lua, rituais por fase, tarô com vários tipos de tiragem e diário |
| Metas | Objetivos em passos, com prazo, que podem ir para o dia de hoje |
| Meu céu | Cada módulo concluído acende uma constelação |
| Ajustes | Índice com o estado de cada parte e busca |

O `+` cria de qualquer tela, segurar uma pendência (ou o botão direito) abre as ações dela e, no computador, `Ctrl K` busca, `Ctrl Z` desfaz e `?` mostra todos os atalhos.

Os bonecos do treino são desenhados pelo próprio app em SVG: a pose vem de um esqueleto articulado e os músculos trabalhados ficam em destaque. Cada exercício tem opções para trocar, só no dia ou de vez, em fichas de 3 ou 4 treinos por semana, e a aba Cardio cronometra a sessão e guarda a evolução.

---

## ✦ Temas

São 59 temas prontos em oito pastas: Bosque e ervas, Lua e astros, Bruxaria, Sombrios, Águas, Flores, Fantasias da Luma e Alto contraste. Cada um muda cores, letra, cenário, desenho de fundo, o que flutua no ar e a roupinha da Luma.

- **Quando trocar:** junto com o aparelho, pelo horário, pela fase da lua ou sempre o mesmo.
- **Meu tema:** escolha as cores, a paisagem, o desenho e a roupa. O app ajusta o tom se algo ficar difícil de ler.
- **Guarda-roupa:** 41 roupinhas para a Luma, todas à escolha em Ajustes.
- **Luma na mão:** arraste para onde quiser e ela volta voando como um cometa; toque para conversar, segure para dar carinho, dois toques para dançar. Sozinha, ela faz gestos, segue o dedo com os olhos e cochila. Com menos movimento ligado, fica quietinha.
- **Toques:** deslizar uma pendência para a direita conclui e para a esquerda passa para amanhã. Sons, vibração e movimento podem ser desligados.

---

## ✦ Conteúdo de Estudo

O texto de origem fica em `conteudo/ESTUDOS_Lunario.md`. O comando `npm run conteudo` gera os arquivos que o app lê, e os testes comparam os dois lados para nada se perder.

| Item | Quantidade |
|---|---|
| Tópicos | 139 |
| Vídeos principais | 518 |
| Cartões de revisão | 899 |
| Exercícios | 882 |

A revisão dos cartões volta em 1, 3, 7, 16 e 35 dias. O fluxo `Vídeos e links` confere todo mês o que ainda abre.

---

## ✦ Privacidade

- Sem servidor, sem conta e sem rastreio. Os dados moram no IndexedDB do aparelho.
- O app só usa a internet para vídeos, links, a agenda que você ligar e para avisar de versão nova.
- O microfone só liga quando você toca nele para escrever falando. Quem transcreve é o serviço de voz do próprio aparelho, que pode usar a internet; o app não guarda o som e recebe só o texto.
- Peso, medidas e fotos são digitados no app e nunca passam por este repositório.
- Celular e computador se igualam direto um com o outro, no mesmo Wi‑Fi. A conversa vai cifrada com AES‑GCM e a chave só existe no código que o computador mostra.
- Corpo, ciclo, sono, humor, cardio, água, remédios, refeições e diário só entram na sincronização se você ligar nos dois lados.
- O backup é um arquivo JSON que você exporta e guarda onde quiser. Se você ligar, o app também grava uma cópia por dia em `Documentos/Lunario`.

---

## ✦ Como Rodar

```bash
npm ci
npm run dev        # abre no navegador
npm run check      # lint, testes e build
npx playwright install chromium
npm run e2e        # testes de tela, com acessibilidade
```

---

## ✦ Android e Windows

```bash
npm run android                          # leva o app para a pasta android/
cd android && ./gradlew assembleRelease  # APK sem assinatura

npm run build && cp -r dist pc/app
cd pc && npm ci && npm run dist          # instalador do Windows
```

Os fluxos `App Android` e `App de Windows` fazem isso no GitHub e abrem o app de verdade antes de guardar o arquivo. A chave de assinatura não fica no repositório.

---

## ✦ Atualização

O app procura versão nova sozinho, baixa só os arquivos que mudaram e troca quando você sai da tela. Os dados ficam onde estão. Se a versão nova não abrir, ele volta para a anterior.

Cada pacote é assinado e conferido antes do uso. O pacote fica no ramo `publicado` e é montado assim:

```bash
npm run build
node scripts/pacote.mjs dist <versão> <APK mínimo> <chave.pem> <saída>
```

Só é preciso instalar um APK de novo quando muda a parte nativa do Android, e o app avisa quando isso acontece.

---

## ✦ Estrutura

| Pasta | Conteúdo |
|---|---|
| `src/telas/` | Uma tela por arquivo |
| `src/pecas/` | Peças de interface: Luma, céu, boneco, cartões e gráficos |
| `src/lib/` | Regras: semana, revisão, treino, lua, sincronização, backup e avisos |
| `src/dados/` | Rotina, temas, treinos e conteúdo gerado |
| `src/testes/` e `e2e/` | Testes de regra e de tela |
| `android/` e `pc/` | Partes nativas |
