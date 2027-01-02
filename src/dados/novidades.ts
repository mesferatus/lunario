/** O que mudou em cada versão, da mais nova à mais antiga. Só o que a pessoa vê e usa, com o lugar para experimentar. */
export interface Novidade { nome: string; texto: string; ir?: string; botao?: string }
export const NOVIDADES: { v: string; itens: Novidade[] }[] = [
  { v: '0.16.0', itens: [
    { nome: 'Escrever falando', texto: 'O microfone agora ouve dentro do app e mostra o texto enquanto você fala. Se algo impedir, ele diz o que é e como resolver.', ir: 'diario', botao: 'Experimentar no diário' },
    { nome: 'Telas mais limpas', texto: 'Links, fontes e explicações foram para seções que abrem com um toque. Nada saiu do app.', ir: 'estudos', botao: 'Ver os estudos' },
    { nome: 'Início em partes', texto: 'Tarefas, Como estou e Também hoje ficam em abas, logo abaixo do dia.', ir: 'hoje', botao: 'Ver o Início' },
    { nome: 'Abas que cabem', texto: 'No celular, as abas que não cabem na largura ficam no botão Mais.', ir: 'ita', botao: 'Ver no ITA' },
  ] },
  { v: '0.15.0', itens: [
    { nome: 'App mais leve', texto: 'As próximas atualizações baixam bem menos, e o app abre primeiro o Início e traz o resto em seguida.' },
    { nome: 'O que mudou', texto: 'Depois de cada atualização, este guia aparece uma vez. Para rever, vá em Ajustes, Versão e atalhos.', ir: 'ajustes/versao', botao: 'Ver onde fica' },
  ] },
  { v: '0.14.0', itens: [
    { nome: 'Água com um toque', texto: 'O copo enche conforme você bebe. A meta, o tamanho do copo e o lembrete leve são seus.', ir: 'cuidados/bem', botao: 'Ver a água' },
    { nome: 'Remédios e refeições', texto: 'Remédios e vitaminas com horário e aviso discreto, e refeições em uma linha, com proteína se você quiser.', ir: 'cuidados/bem', botao: 'Abrir' },
    { nome: 'Seus dias em gráfico', texto: 'Sono, humor, treino e ciclo lado a lado. Com uns dias anotados, aparecem comparações.', ir: 'cuidados/graficos', botao: 'Ver os gráficos' },
    { nome: 'Diário', texto: 'Uma página por dia, com foto, ditado e busca por palavra ou data.', ir: 'diario', botao: 'Escrever hoje' },
    { nome: 'Relatório do mês', texto: 'O mês em uma folha, para guardar em PDF. A parte de saúde só entra se você ligar.', ir: 'relatorio', botao: 'Ver o mês' },
  ] },
  { v: '0.13.0', itens: [
    { nome: 'Temas com alma', texto: 'Cada tema ganhou símbolo, roda mágica e um truque da Luma. O ícone do app acompanha.', ir: 'ajustes/tema', botao: 'Escolher um tema' },
    { nome: 'Luma de época', texto: 'Ela troca de roupa nas estações e nas datas, e aparece para torcer no treino e no foco.', ir: 'ajustes/luma', botao: 'Ver a Luma' },
  ] },
  { v: '0.12.0', itens: [
    { nome: 'Dia e tarefas', texto: 'Pendências por voz, listas prontas, tempo livre do dia e foco sem distração.', ir: 'listas', botao: 'Ver as listas' },
  ] },
  { v: '0.11.0', itens: [
    { nome: 'Treino do seu jeito', texto: 'Monte o seu plano, siga alongamentos guiados e use um plano de cardio por semanas.', ir: 'treino', botao: 'Abrir o treino' },
  ] },
  { v: '0.10.0', itens: [
    { nome: 'Meu caderno', texto: 'Grifos, dúvidas para o professor e cartões seus, tirados das aulas e apostilas.', ir: 'caderno', botao: 'Abrir o caderno' },
  ] },
]
