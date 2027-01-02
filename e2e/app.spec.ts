import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const TERCA = new Date('2027-02-02T18:40:00')
async function abrir(p: Page, rota = 'hoje') {
  await p.clock.setFixedTime(TERCA)
  await p.goto('/'); await p.getByLabel('Como te chamo').fill('Duda'); await p.getByRole('button', { name: 'Começar' }).click(); await p.getByRole('button', { name: 'Pular', exact: true }).click()
  await expect(p.getByRole('heading', { level: 1, name: /Duda/ })).toBeVisible()
  if (rota !== 'hoje') await p.goto(`/#/${rota}`)
}
const recarregar = async (p: Page) => { await p.waitForTimeout(450); await p.reload() }

test('pendência: escrever, marcar com um toque e continuar marcada depois de fechar', async ({ page }) => {
  await abrir(page)
  await page.getByRole('textbox', { name: 'Nova pendência' }).fill('Entregar resumo hoje 20h'); await page.getByRole('button', { name: 'Adicionar' }).click()
  const c = page.getByRole('checkbox', { name: 'Entregar resumo' }); await c.click(); await expect(c).toBeChecked()
  await page.getByRole('checkbox', { name: 'ITA', exact: true }).click()
  await recarregar(page); await expect(c).toBeChecked(); await expect(page.getByRole('checkbox', { name: 'ITA', exact: true })).toBeChecked()
})
test('mudar as noites de aula remonta a semana; mover um bloco vale só nesta semana', async ({ page }) => {
  await abrir(page, 'semana/semana'); await page.getByRole('button', { name: 'Mais opções' }).click(); await page.getByRole('button', { name: 'Noites de aula' }).click()
  await page.getByRole('button', { name: 'seg', exact: true }).click(); await page.getByRole('button', { name: 'qua', exact: true }).click()
  await expect(page.getByText('Noite de aula', { exact: true })).toHaveCount(2)
  await page.getByRole('button', { name: 'sex', exact: true }).click(); await expect(page.getByText(/no máximo 2 noites/)).toBeVisible(); await page.getByRole('button', { name: 'Fechar' }).click(); await expect(page.getByRole('dialog')).toHaveCount(0)
  await page.getByRole('button', { name: 'Trabalhos da faculdade' }).first().click()
  await page.getByLabel('Dia').selectOption('6'); await page.getByLabel('Começa às').fill('18:30'); await page.getByRole('button', { name: 'Mover', exact: true }).click()
  await expect(page.getByText('mudou de lugar')).toHaveCount(1); await page.getByRole('button', { name: 'Próxima semana' }).click(); await expect(page.getByText('mudou de lugar')).toHaveCount(0)
})
test('tópico inteiro: vídeo, anotação, cartões, exercício errado no caderno, minhas anotações e concluir', async ({ page }) => {
  await abrir(page, 'topico/ita-1.1')
  const aba = (nome: string) => page.getByRole('group', { name: 'Partes da aula' }).or(page.getByRole('tablist', { name: 'Partes da aula' })).getByText(nome, { exact: true }).click()
  await page.getByRole('checkbox', { name: /^Já vi:/ }).first().click()
  await page.getByRole('button', { name: 'Ir para anotações' }).click(); await expect(page.getByRole('heading', { name: 'Anotações', exact: true })).toBeVisible()
  await aba('Cartões'); await page.getByRole('button', { name: 'Virar o cartão' }).click(); await page.getByRole('button', { name: 'Não lembrei' }).click()
  await aba('Exercícios'); await page.getByRole('button', { name: 'Ver a resposta' }).first().click(); await page.getByRole('button', { name: 'Errei', exact: true }).first().click()
  await aba('Minhas'); await page.getByRole('textbox', { name: 'Minhas anotações' }).fill('refazer o diagrama'); await page.waitForTimeout(700)
  await page.getByRole('button', { name: /Concluir/ }).click(); await expect(page.getByRole('dialog')).toBeVisible()
  await recarregar(page); await expect(page.getByRole('textbox', { name: 'Minhas anotações' })).toHaveText('refazer o diagrama'); await aba('Vídeos'); await expect(page.getByRole('checkbox', { name: /^Já vi:/ }).first()).toBeChecked()
  await page.goto('/#/ita/erros'); await expect(page.getByText(/volta em 09\/02/)).toBeVisible()
})
test('treino: preparo, bonecos, carga, próximo da fila', async ({ page }) => {
  await abrir(page, 'treino'); await expect(page.getByText('Movimento leve ou descanso')).toBeVisible()
  await page.getByRole('checkbox', { name: 'Comprei top e short' }).click(); await page.getByRole('checkbox', { name: 'Escolhi a academia' }).click()
  await page.getByRole('button', { name: 'Começar', exact: true }).click()
  await expect(page.locator('.exe')).toHaveCount(6); await expect(page.locator('.exe .boneco')).toHaveCount(1)
  await page.getByLabel('Carga da série 1 de Elevação pélvica').fill('20'); await page.getByRole('checkbox', { name: 'Série 1 de Elevação pélvica' }).click(); await expect(page.getByText('de descanso')).toBeVisible()
  await page.getByRole('checkbox', { name: 'Série 2 de Elevação pélvica' }).click(); await page.getByRole('button', { name: 'Próximo exercício' }).click(); await expect(page.getByRole('button', { name: /^Leg press/ })).toHaveAttribute('aria-expanded', 'true'); await expect(page.locator('.exe .boneco')).toHaveCount(1)
  await page.getByRole('button', { name: /^Stiff com halteres/ }).click(); await page.getByRole('button', { name: 'Trocar Stiff com halteres' }).click(); const trocas = page.getByRole('dialog'); await trocas.locator('summary').first().click(); await trocas.getByRole('button', { name: 'Só hoje' }).click(); await expect(page.getByRole('heading', { name: 'Stiff com halteres' })).toHaveCount(0)
  await page.getByRole('button', { name: /^Elevação pélvica/ }).click()
  await recarregar(page); await page.getByRole('button', { name: /^Elevação pélvica/ }).click(); await expect(page.getByLabel('Carga da série 1 de Elevação pélvica')).toHaveValue('20')
  await page.getByRole('button', { name: 'Terminar treino' }).click(); await expect(page.getByText(/O próximo da fila é o B/)).toBeVisible()
})
test('treino 4x: mudar a escala, deixar outra opção na ficha e continuar depois de fechar', async ({ page }) => {
  await abrir(page, 'treino'); await page.getByRole('checkbox', { name: 'Comprei top e short' }).click(); await page.getByRole('checkbox', { name: 'Escolhi a academia' }).click(); await page.getByRole('button', { name: /3 treinos por semana/ }).click(); await page.getByRole('button', { name: 'Usar a de 4 vezes' }).click(); await expect(page.getByRole('button', { name: /4 treinos por semana/ })).toBeVisible()
  const lista = page.locator('.previa', { has: page.getByRole('button', { name: 'Escolher outro', includeHidden: true }) }).first(), antes = (await lista.locator('summary b').first().textContent())!; await lista.locator('summary').first().click(); await lista.getByRole('button', { name: 'Escolher outro' }).first().click()
  const d = page.getByRole('dialog'); await d.getByRole('button', { name: 'Dá em casa' }).click(); const nome = (await d.locator('summary b').first().textContent())!; await d.locator('summary').first().click(); await d.getByRole('button', { name: 'Usar este' }).first().click()
  await expect(lista.locator('summary b').first()).toHaveText(nome); expect(nome).not.toBe(antes)
  await recarregar(page); await expect(page.locator('.previa', { has: page.getByRole('button', { name: 'Escolher outro', includeHidden: true }) }).first().locator('summary b').first()).toHaveText(nome); await expect(page.getByText('Treino 1', { exact: true })).toBeVisible()
})
test('cardio: começar, sair da tela, fechar o app, terminar e corrigir', async ({ page }) => {
  await abrir(page, 'treino/cardio'); await page.getByRole('button', { name: 'Esteira' }).click(); await page.getByRole('button', { name: 'Começar', exact: true }).click(); await expect(page.getByRole('timer')).toHaveText('0:00')
  await page.clock.setFixedTime(new Date(TERCA.getTime() + 600_000)); await page.goto('/#/hoje'); await expect(page.locator('.faixa-tempo')).toContainText('10:00'); await recarregar(page)
  await page.locator('.faixa-abre').click(); await expect(page.getByRole('timer')).toHaveText('10:00'); await page.getByRole('button', { name: 'Terminar' }).click()
  await page.getByLabel('Distância').fill('1'); await page.getByRole('button', { name: 'Moderado' }).click(); await page.getByRole('button', { name: 'Guardar', exact: true }).click()
  await expect(page.getByText('10 de 90 min')).toBeVisible(); const s = page.getByRole('button', { name: /^Esteira, 10 min/ }); await expect(s).toContainText('10:00 por km')
  await s.click(); await page.getByRole('textbox', { name: 'Minutos' }).fill('20'); await page.getByRole('button', { name: 'Guardar', exact: true }).click(); await expect(page.getByText('20 de 90 min')).toBeVisible()
  await page.getByRole('button', { name: /^Esteira, 20 min/ }).click(); await page.getByRole('button', { name: 'Apagar' }).click(); await expect(page.getByText('0 de 90 min')).toBeVisible(); await page.getByRole('button', { name: 'Desfazer' }).click(); await expect(page.getByText('20 de 90 min')).toBeVisible()
})
test('fechar com Esc não perde o que estava sendo digitado', async ({ page }) => {
  await abrir(page, 'treino/cardio'); await page.getByRole('button', { name: 'Medir' }).or(page.getByRole('button', { name: 'Anotar um que já fiz' })).first().click(); await page.getByRole('button', { name: 'Medir o pulso agora' }).click()
  await page.getByLabel('Ano em que nasci').fill('1990'); await page.keyboard.press('Escape'); await expect(page.getByRole('dialog', { name: 'Medir o pulso' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Medir o pulso agora' }).click(); await expect(page.getByLabel('Ano em que nasci')).toHaveValue('1990')
})
test('prova: ler, copiar, responder sem olhar e voltar na revisão', async ({ page }) => {
  await abrir(page, 'ita/provas'); await page.getByRole('button', { name: 'Começar', exact: true }).click(); await expect(page.getByRole('heading', { level: 1 })).toHaveText('2024-2, questão 1')
  await page.getByRole('button', { name: 'Entendi, agora copiar' }).click(); await page.getByRole('button', { name: 'Copiei uma vez' }).click(); await expect(page.getByText('linha escondida')).toHaveCount(1); await recarregar(page)
  await expect(page.getByRole('button', { name: '3. Sem olhar' })).toHaveAttribute('aria-pressed', 'true'); await expect(page.getByText('entrada = 1/12')).toHaveCount(0); await page.getByRole('button', { name: 'B', exact: true }).click(); await page.getByRole('button', { name: 'Conferir' }).click(); await expect(page.getByText('Letra certa')).toBeVisible(); await page.getByRole('button', { name: 'Saiu inteira' }).click()
  await page.getByRole('button', { name: /^Próxima: 2024-2/ }).click(); await expect(page.getByRole('heading', { level: 1 })).toHaveText('2024-2, questão 2')
  await recarregar(page); await page.goto('/#/prova/2024-2'); await expect(page.getByText(/^1 de \d+ respondidas sem olhar/)).toBeVisible()
})
test('prova de simulado: fica fechada, abre com aviso, e o gabarito do app corrige', async ({ page }) => {
  await abrir(page, 'prova/2025-1/1'); await expect(page.getByText('Guardada para o simulado')).toBeVisible(); await expect(page.getByText('Entender')).toHaveCount(0)
  await page.getByRole('button', { name: 'Fazer o simulado' }).click(); await page.getByRole('button', { name: 'Começar agora' }).click(); await page.getByRole('group', { name: 'Questão 1', exact: true }).getByRole('button', { name: 'A' }).click(); await page.getByRole('button', { name: 'Terminar e corrigir' }).click()
  await page.goto('/#/prova/2025-1'); await expect(page.locator('.questao-linha').first()).toBeVisible(); await page.getByRole('button', { name: /Falta corrigir/ }).click(); await page.getByRole('button', { name: 'Preencher com o gabarito do app' }).click(); await page.getByRole('button', { name: 'Guardar a correção' }).click(); await expect(page.getByRole('button', { name: /certas/ })).toBeVisible()
  await page.goto('/#/prova/2026-1'); await page.getByRole('button', { name: 'Abrir mesmo assim' }).click(); await page.getByRole('button', { name: 'Abrir', exact: true }).click(); await expect(page.locator('.questao-linha').first()).toBeVisible()
})
test('apostila: ler o capítulo, exercício com passo a passo, seguir e abrir tudo para o PDF', async ({ page }) => {
  await abrir(page, 'ita/apostilas'); await page.getByRole('button', { name: /^Álgebra/ }).click(); await page.getByRole('button', { name: 'Começar a ler' }).click(); await page.getByRole('button', { name: /^Próximo:/ }).click()
  await expect(page.getByRole('heading', { name: 'Teoria' })).toBeVisible(); await page.getByRole('button', { name: 'Ver a resposta' }).first().click(); await page.getByText('Ver passo a passo').first().click(); await expect(page.locator('.passos li').first()).toBeVisible()
  await recarregar(page); await page.goto('/#/apostila/ita-algebra'); await expect(page.getByRole('button', { name: /^Continuar:/ })).toBeVisible(); await page.getByRole('button', { name: 'Tudo em PDF' }).click(); await expect(page.locator('.capitulo')).toHaveCount(7); await expect(page.getByRole('button', { name: 'Salvar em PDF' })).toBeEnabled()
})
test('backup leva tudo e volta em um aparelho novo', async ({ page, browser }) => {
  await abrir(page, 'topico/B1.1/minhas'); await page.getByRole('textbox', { name: 'Minhas anotações' }).fill('nota do backup'); await page.waitForTimeout(700)
  await page.goto('/#/ajustes/dados'); const d = page.waitForEvent('download'); await page.getByRole('button', { name: 'Exportar' }).click(); const arq = await (await d).path()
  const outro = await (await browser.newContext({ viewport: { width: 393, height: 851 } })).newPage(); await abrir(outro, 'ajustes/dados')
  await outro.locator('input[type=file]').setInputFiles(arq); await expect(outro.getByText('Backup restaurado.')).toBeVisible()
  await outro.goto('/#/topico/B1.1/minhas'); await expect(outro.getByRole('textbox', { name: 'Minhas anotações' })).toHaveText('nota do backup')
})
test('temas: abrir a pasta, escolher, montar o meu e continuar depois de fechar', async ({ page }) => {
  const tema = () => page.evaluate(() => document.documentElement.dataset.tema)
  await abrir(page, 'ajustes/tema'); const pasta = page.locator('.pasta-topo', { hasText: 'Fantasias da Luma' })
  if (await pasta.getAttribute('aria-expanded') === 'false') await pasta.click()
  await page.locator('.tema', { hasText: 'Unicórnio' }).click(); const escolhido = await tema(); expect(escolhido).not.toBe('meu'); await recarregar(page); await expect.poll(tema).toBe(escolhido)
  await page.getByRole('button', { name: 'Montar as cores' }).click(); await page.getByRole('button', { name: 'Me surpreenda' }).click(); await page.getByRole('button', { name: 'Usar este tema' }).click()
  expect(await tema()).toBe('meu'); await recarregar(page); await expect.poll(tema).toBe('meu')
})
test('deslizar a pendência para a direita conclui e para a esquerda deixa para amanhã', async ({ page }) => {
  await abrir(page)
  const deslizar = (nome: string, dx: number) => page.locator('.desliza', { hasText: nome }).evaluate((e, dx) => { const r = e.getBoundingClientRect(), y = r.y + r.height / 2; for (const [t, d] of [['down', 0], ['move', dx / 2], ['move', dx], ['up', dx]] as const) e.dispatchEvent(new PointerEvent(`pointer${t}`, { bubbles: true, pointerType: 'touch', pointerId: 1, clientX: 190 + d, clientY: y })) }, dx)
  await page.evaluate(() => { Element.prototype.setPointerCapture = () => {} })
  for (const t of ['Comprar pão hoje', 'Lavar roupa hoje']) { await page.getByRole('textbox', { name: 'Nova pendência' }).fill(t); await page.getByRole('button', { name: 'Adicionar' }).click() }
  await deslizar('Comprar pão', 120); await expect(page.getByRole('checkbox', { name: 'Comprar pão' })).toBeChecked()
  await deslizar('Lavar roupa', -120); await expect(page.getByText('Ficou para amanhã.')).toBeVisible(); await expect(page.getByRole('checkbox', { name: 'Lavar roupa' })).toHaveCount(0)
  await page.clock.setFixedTime(new Date('2027-02-03T12:00:00')); await recarregar(page); await expect(page.getByRole('checkbox', { name: 'Lavar roupa' })).toBeVisible()
})
test('o + abre o leque, anota e as abas do dia mostram a semana', async ({ page }) => {
  await abrir(page); await page.getByRole('button', { name: 'Criar', exact: true }).click(); await page.getByRole('menuitem', { name: 'Pendência' }).click()
  await page.getByLabel('O que precisa fazer').fill('Regar as plantas'); await page.getByRole('dialog').getByRole('button', { name: 'Criar', exact: true }).click(); await expect(page.getByRole('checkbox', { name: 'Regar as plantas' })).toBeVisible()
  await page.getByRole('button', { name: /quarta/i }).click(); await expect(page.getByRole('heading', { name: /quarta/i })).toBeVisible(); await expect(page.getByRole('checkbox', { name: 'Regar as plantas' })).toHaveCount(0)
})
test('a busca também anota uma pendência', async ({ page }) => {
  await abrir(page); await page.getByRole('button', { name: 'Mais telas' }).click(); await page.getByRole('button', { name: 'Buscar em tudo' }).click()
  await page.getByRole('combobox', { name: 'Buscar em tudo' }).fill('Levar o casaco'); await page.getByRole('option', { name: /Guardar “Levar o casaco”/ }).click()
  await page.goto('/#/hoje'); await expect(page.getByRole('checkbox', { name: 'Levar o casaco' })).toBeVisible()
})
test('a senha tranca o ciclo e o corpo, abre com ela e deixa o resto livre', async ({ page }) => {
  await abrir(page, 'ajustes/senha'); await page.getByRole('button', { name: 'Criar senha' }).click(); const f = page.getByRole('dialog')
  await f.getByLabel('Senha, de 4 a 8 números').fill('4821'); await f.getByLabel('De novo').fill('4821'); await f.locator('button.cheio').click(); await expect(page.getByTestId('codigo')).toBeVisible(); await page.getByRole('button', { name: 'Já guardei' }).click()
  await recarregar(page); for (const t of ['ciclo', 'treino/corpo']) { await page.goto(`/#/${t}`); await expect(page.getByText('Esta parte está trancada')).toBeVisible() }
  await page.getByLabel('Senha', { exact: true }).fill('0000'); await page.getByRole('button', { name: 'Abrir', exact: true }).click(); await expect(page.getByText('Não é essa')).toBeVisible()
  await page.getByLabel('Senha', { exact: true }).fill('4821'); await page.getByRole('button', { name: 'Abrir', exact: true }).click(); await expect(page.getByText('Esta parte está trancada')).toHaveCount(0)
})
test('calendário: escolher o dia, criar nele, editar, cancelar e abrir as ações da pendência', async ({ page }) => {
  await abrir(page, 'semana/mes'); await page.getByRole('button', { name: /^18 de fevereiro/ }).click(); await page.getByRole('button', { name: 'Pendência', exact: true }).click()
  await page.getByLabel('O que precisa fazer').fill('Buscar o livro 9h'); await page.keyboard.press('Enter'); const linha = page.locator('.do-dia').getByRole('button', { name: /^Buscar o livro/ }); await expect(linha).toBeVisible()
  await linha.click(); await page.getByLabel('O que é').fill('Outra coisa'); await page.getByRole('button', { name: 'Cancelar' }).click(); await expect(linha).toBeVisible()
  await linha.click({ button: 'right' }); await page.getByRole('menuitem', { name: 'Adiar 1 semana' }).click(); await expect(linha).toHaveCount(0); await page.getByRole('button', { name: /^25 de fevereiro/ }).click(); await expect(linha).toBeVisible()
  await page.getByRole('button', { name: 'Lista', exact: true }).click(); await expect(page.locator('.lista-dias')).toContainText('Buscar o livro')
})
test('atalhos: desfazer, refazer, trocar de tela e buscar com as setas', async ({ page }) => {
  await abrir(page); await page.keyboard.press('Control+z'); await expect(page.getByText('Nada para desfazer.')).toBeVisible()
  const c = page.getByRole('checkbox', { name: 'ITA', exact: true }); await c.click(); await expect(c).toBeChecked(); await page.keyboard.press('Control+z'); await expect(c).not.toBeChecked(); await page.keyboard.press('Control+y'); await expect(c).toBeChecked()
  await page.keyboard.press('Alt+3'); await expect(page.getByRole('heading', { level: 1 })).toHaveText('Estudos'); await page.keyboard.press('['); await expect(page).toHaveURL(/semana/)
  await page.keyboard.press('Control+k'); await page.keyboard.type('cuidados'); await page.keyboard.press('Enter'); await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cuidados')
  const u = page.getByRole('checkbox', { name: 'Fiz hoje: Unhas' }); await u.click(); await expect(u).toBeChecked(); await u.click(); await expect(u).not.toBeChecked()
})
test('a folha fecha arrastando para baixo e a barra aceita outra tela', async ({ page }) => {
  await abrir(page); await page.getByRole('button', { name: 'Mais telas' }).click(); const f = page.getByRole('dialog'); await expect(f).toBeVisible()
  await f.locator('header').evaluate(e => { e.setPointerCapture = () => {}; for (const [t, y] of [['down', 400], ['move', 480], ['move', 560], ['up', 560]] as const) e.dispatchEvent(new PointerEvent(`pointer${t}`, { bubbles: true, pointerType: 'touch', pointerId: 1, clientX: 190, clientY: y })) }); await expect(f).toHaveCount(0)
  await page.goto('/#/ajustes/tema'); await page.getByRole('heading', { name: 'Barra de baixo' }).click(); await page.getByLabel('4ª tela').selectOption('cuidados'); await page.locator('.menu').getByRole('button', { name: 'Cuidados' }).click(); await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cuidados')
})
test('Luma: arrastar solta ela da casa e ela volta voando; toque conversa, segurar é carinho, dois toques é dança', async ({ page }) => {
  await page.goto('/'); await page.getByLabel('Como te chamo').fill('Duda'); await page.getByRole('button', { name: 'Começar' }).click(); await page.getByRole('button', { name: 'Pular', exact: true }).click()
  const l = page.getByRole('button', { name: 'Falar com a Luma' }), janela = page.getByRole('dialog', { name: 'Luma' }), solta = page.locator('.luma-solta'), b = (await l.boundingBox())!, x = b.x + b.width / 2, y = b.y + b.height / 2
  await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(140, 420, { steps: 5 }); await expect(solta).toHaveCount(1)
  const s = (await solta.boundingBox())!; expect(Math.abs(s.x + s.width / 2 - 140)).toBeLessThan(25); expect(Math.abs(s.y + s.height / 2 - 420)).toBeLessThan(25)
  await page.mouse.up(); await expect(solta).toHaveCount(0); await expect(janela).toHaveCount(0); await expect(l.locator('.luma-corpo')).toHaveCSS('opacity', '1')
  await page.mouse.move(x, y); await page.mouse.down(); await expect(l.locator('.luma-amor')).toHaveCount(1); await page.mouse.up(); await expect(l.locator('.luma-amor')).toHaveCount(0); await expect(janela).toHaveCount(0)
  await l.dblclick(); await expect(l.locator('.luma-festa')).toHaveCount(1); await page.waitForTimeout(400); await expect(janela).toHaveCount(0)
  await l.click(); await expect(janela).toBeVisible(); await janela.getByRole('button', { name: 'Voar', exact: true }).click(); await expect(solta).toHaveCount(1); await expect(solta).toHaveCount(0)
  await page.keyboard.press('Escape'); await expect(janela).toHaveCount(0); await expect(l).toBeFocused(); await page.keyboard.press('Enter'); await expect(janela).toBeVisible()
})
test('Luma no celular: arrastar para baixo não puxa a tela, e ela não some ao abrir a janela', async ({ browser }) => {
  const c = await browser.newContext({ viewport: { width: 393, height: 851 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' }), page = await c.newPage(); await page.goto('/'); await page.getByLabel('Como te chamo').fill('Duda'); await page.getByRole('button', { name: 'Começar' }).click(); await page.getByRole('button', { name: 'Pular', exact: true }).click()
  const b = (await page.getByRole('button', { name: 'Falar com a Luma' }).boundingBox())!, x = b.x + b.width / 2, y = b.y + b.height / 2, dedo = await c.newCDPSession(page), manda = (type: 'touchStart' | 'touchMove' | 'touchEnd', py = 0) => dedo.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: py }] })
  await manda('touchStart', y); for (let i = 1; i < 9; i++) await manda('touchMove', y + i * 45)
  await expect(page.locator('.luma-solta')).toHaveCount(1); await expect(page.locator('.puxar')).toHaveCount(0); await manda('touchEnd'); await expect(page.locator('.luma-solta')).toHaveCount(0); await page.waitForTimeout(900) // o Chromium ignora toques logo depois de um arrasto rápido
  const some = page.evaluate(() => new Promise<number>(ok => { let n = 0; const t0 = performance.now(), f = () => { const vista = [...document.querySelectorAll('.luma-solta, .luma-viva .luma-corpo')].some(l => +getComputedStyle(l).opacity > .5); if (!vista) n++; if (performance.now() - t0 < 1500) requestAnimationFrame(f); else ok(n) }; f() }))
  await page.touchscreen.tap(x, y); expect(await some).toBeLessThan(4); await expect(page.getByRole('dialog', { name: 'Luma' })).toBeVisible(); await c.close()
})
test('Luma com menos movimento: dá para arrastar e ela volta sem voar', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); await abrir(page)
  const l = page.getByRole('button', { name: 'Falar com a Luma' }), b = (await l.boundingBox())!
  await page.mouse.move(b.x + 20, b.y + 20); await page.mouse.down(); await page.mouse.move(140, 420, { steps: 4 }); await expect(page.locator('.luma-solta')).toHaveCount(1); await page.mouse.up(); await expect(page.locator('.luma-solta, .po')).toHaveCount(0)
  await page.keyboard.press('Tab'); await l.focus(); await page.keyboard.press('Enter'); await expect(page.getByRole('dialog', { name: 'Luma' })).toBeVisible()
})
test('telas mais leves: listas compridas e anotações abrem aos poucos, sem perder nada', async ({ page }) => {
  await abrir(page); const p = page.getByRole('checkbox', { name: 'Tiragem de tarô para 2027' }); await expect(p).toHaveCount(0); await page.getByRole('button', { name: /^Ver mais .*pendências/ }).click(); await expect(p).toBeVisible()
  await page.goto('/#/estudos'); await expect(page.locator('.modulo summary').getByText('Lógica e algoritmos')).toBeHidden(); await page.getByRole('heading', { name: 'Base' }).click(); await expect(page.locator('.modulo summary').getByText('Lógica e algoritmos')).toBeVisible()
  await page.goto('/#/ita'); await page.getByRole('button', { name: 'Ver os 17 módulos' }).click(); await expect(page.locator('.modulo')).toHaveCount(17)
  await page.goto('/#/topico/B5.1/anotacoes'); const fim = page.getByText('FIFO tira a mais antiga'); await expect(fim).toBeHidden(); await page.getByRole('button', { name: 'Abrir tudo' }).click(); await expect(fim).toBeVisible(); await recarregar(page); await expect(fim).toBeVisible()
  await page.goto('/#/metas/datas'); await page.getByText(/^Já passaram/).click(); await expect(page.getByText('Rituais de Ano Novo')).toBeVisible()
})
const TELAS = ['hoje', 'semana/mes', 'semana/semana', 'semana/lista', 'semana/ano', 'ita', 'ita/provas', 'ita/apostilas', 'prova/2024-2', 'prova/2024-2/1', 'prova/2025-1', 'apostila/ita-algebra', 'apostila/ita-algebra/c2', 'ita/mapa', 'ita/ingles', 'ita/leituras', 'resumo/res-ita-1', 'caderno', 'caderno/duvidas', 'caderno/cartoes', 'ita/erros', 'ita/formulas', 'ita/tese', 'estudos', 'topico/ita-4.1', 'topico/B5.1/anotacoes', 'topico/J1.1/cartoes', 'topico/J1.1/exercicios', 'treino', 'treino/cardio', 'treino/alongar', 'treino/cargas', 'treino/corpo', 'faculdade', 'cuidados', 'cuidados/casa', 'cuidados/bem', 'cuidados/graficos', 'diario', 'relatorio', 'ciclo', 'espirito', 'espirito/lua', 'espirito/diario', 'metas', 'metas/datas', 'metas/quadro', 'listas', 'ceu', 'ajustes', 'ajustes/tema', 'ajustes/luma', 'ajustes/horarios', 'ajustes/lembretes', 'ajustes/dados']
for (const colorScheme of ['dark', 'light'] as const) test.describe(colorScheme, () => {
  test.use({ colorScheme })
  for (const grupo of [0, 1, 2, 3]) test(`telas ${grupo + 1}: sem erro, sem vazar para o lado e acessíveis`, async ({ page }) => {
    const erros: string[] = []; page.on('pageerror', e => erros.push(e.message))
    await abrir(page, 'ajustes/tema'); await page.getByRole('button', { name: 'Com o aparelho' }).or(page.getByRole('tab', { name: 'Com o aparelho' })).click(); await page.waitForTimeout(450)
    for (const t of TELAS.filter((_, i) => i % 4 === grupo)) {
      await page.goto(`/#/${t}`); await expect(page.locator('h1').first()).toBeVisible(); await page.waitForTimeout(250)
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${t} vaza`).toBeLessThanOrEqual(393)
      const r = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
      expect(r.violations.map(v => `${t}: ${v.id} ${v.nodes.slice(0, 3).map(n => n.html.slice(0, 140)).join(' | ')}`)).toEqual([])
    }
    expect(erros).toEqual([])
  })
})
test('aviso aparece por cima da janela aberta, não atrás dela', async ({ page }) => {
  await abrir(page, 'treino/corpo'); await page.getByRole('button', { name: 'Registrar' }).first().click(); await page.getByRole('button', { name: 'Guardar' }).click()
  const a = page.locator('.avisos'); await expect(a).toHaveText('Digite o peso.'); expect(await a.evaluate(x => x.matches(':popover-open') && x.getBoundingClientRect().top < 40)).toBe(true)
  await page.keyboard.press('Escape'); await expect(page.locator('dialog[open]')).toHaveCount(0)
})
test('treino por tema: responder, corrigir, caderno de erros e mapa', async ({ page }) => {
  await abrir(page, 'ita/mapa'); await page.getByRole('button', { name: 'Treinar', exact: true }).click(); await page.getByRole('dialog').getByRole('button', { name: 'Começar' }).click()
  await expect(page.getByText('Questão 1 de 5')).toBeVisible(); await page.getByRole('button', { name: 'A', exact: true }).click(); await page.getByRole('button', { name: 'Próxima' }).click(); await expect(page.getByText('Questão 2 de 5')).toBeVisible()
  await recarregar(page); await expect(page.getByRole('button', { name: 'Questão 1, respondida' })).toBeVisible()
  await page.getByRole('button', { name: 'Questão 5', exact: true }).click(); await page.getByRole('button', { name: 'Corrigir' }).click(); const d = page.getByRole('dialog'); await expect(d.getByText(/Faltam 4 questões/)).toBeVisible(); await d.getByRole('button', { name: 'Corrigir', exact: true }).click()
  await expect(page.getByRole('heading', { name: /de 5 certas/ })).toBeVisible(); await expect(page.locator('.questao-linha')).toHaveCount(5); await page.locator('.questao-linha').first().click(); await expect(page.getByText('Entender')).toBeVisible()
  await page.goto('/#/ita/erros'); await expect.poll(() => page.getByRole('checkbox', { name: /^Refeito: Prova/ }).count()).toBeGreaterThanOrEqual(4)
  await page.goto('/#/ita/mapa'); await expect(page.getByRole('heading', { name: 'Treinos feitos' })).toBeVisible()
})
test('inglês: a palavra respondida entra na revisão', async ({ page }) => {
  await abrir(page, 'ita/ingles'); await expect(page.getByText(/^0 de \d+ já vistas/)).toBeVisible(); await page.getByRole('button', { name: 'Começar' }).click(); await page.getByRole('button', { name: 'Virar o cartão' }).click(); await page.getByRole('button', { name: 'Não lembrei' }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Fechar' }).click(); await expect(page.getByText(/^1 de \d+ já vistas/)).toBeVisible()
})
test('treino do dia: 20 minutos e só com apoio', async ({ page }) => {
  await abrir(page, 'treino'); await page.getByRole('checkbox', { name: 'Comprei top e short' }).click(); await page.getByRole('checkbox', { name: 'Escolhi a academia' }).click()
  await page.getByRole('button', { name: 'Ajustar ao meu dia' }).click(); const d = page.getByRole('dialog'); await d.getByRole('button', { name: 'Só com apoio' }).click(); await expect(d.getByText('Stiff com halteres', { exact: true })).toHaveCount(0); const n = await d.locator('.ajuste li').count()
  await d.getByRole('button', { name: /^Começar, cerca de/ }).click(); await expect(page.locator('.exe')).toHaveCount(n); expect(n).toBeLessThan(6)
})
test('apostila em voz alta: segue os trechos, pausa, muda a velocidade e fecha', async ({ page }) => {
  await page.addInitScript(() => {
    const falas: { text: string; rate: number; onend?: () => void }[] = []; (globalThis as unknown as { falas: typeof falas }).falas = falas
    Object.defineProperty(globalThis, 'speechSynthesis', { value: { speak: (u: never) => falas.push(u), cancel: () => { /* nada */ }, getVoices: () => [] } })
    Object.defineProperty(globalThis, 'SpeechSynthesisUtterance', { value: class { rate = 1; constructor(public text: string) {} } })
  })
  const acaba = () => page.evaluate(() => { const f = (globalThis as unknown as { falas: { onend(): void }[] }).falas; f.at(-1)!.onend() }), ultima = () => page.evaluate(() => { const f = (globalThis as unknown as { falas: { text: string; rate: number }[] }).falas.at(-1)!; return { t: f.text, r: f.rate } })
  await abrir(page, 'apostila/ita-algebra'); await page.getByRole('button', { name: 'Começar a ler' }).click(); await page.getByRole('button', { name: 'Ouvir a partir daqui' }).click()
  const v = page.getByRole('region', { name: 'Leitura em voz alta' }); await expect(v.getByText(/trecho 1 de/)).toBeVisible(); await acaba(); await expect(v.getByText(/trecho 2 de/)).toBeVisible(); const t = (await ultima()).t
  await v.getByRole('button', { name: 'Pausar a leitura' }).click(); await page.goto('/#/hoje'); await v.getByRole('button', { name: /^Velocidade/ }).click(); await v.getByRole('button', { name: 'Continuar a leitura' }).click(); expect(await ultima()).toEqual({ t, r: 1.25 })
  await v.getByRole('button', { name: 'Fechar a leitura' }).click(); await expect(v).toHaveCount(0)
})
test('caderno: grifar, fazer cartão do trecho, dúvida para o professor e cartão na revisão', async ({ page }) => {
  await abrir(page, 'topico/ita-1.1/anotacoes'); await expect(page.locator('.nota p').first()).toBeVisible()
  const escolher = () => page.evaluate(() => { const p = document.querySelector('.nota p')!, r = document.createRange(); r.selectNodeContents(p); const s = getSelection()!; s.removeAllRanges(); s.addRange(r) }), barra = page.getByRole('toolbar', { name: 'Com o trecho escolhido' })
  await escolher(); await barra.getByRole('button', { name: 'Grifar' }).click(); await expect(barra).toHaveCount(0)
  expect(await page.evaluate(() => (CSS as unknown as { highlights: Map<string, unknown> }).highlights.has('grifo'))).toBe(true)
  await escolher(); await expect(barra.getByRole('button', { name: 'Tirar grifo' })).toBeVisible(); await barra.getByRole('button', { name: 'Cartão' }).click(); const d = page.getByRole('dialog'); await d.getByLabel('Pergunta').fill('O que é isto?'); await d.getByRole('button', { name: 'Guardar', exact: true }).click()
  await page.getByRole('button', { name: 'Tenho uma dúvida' }).click(); await d.getByLabel('O que você não entendeu?').fill('Por que vale para três?'); await d.getByRole('button', { name: 'Guardar', exact: true }).click()
  await recarregar(page); await page.goto('/#/caderno'); await expect(page.locator('.grifos q')).toHaveCount(1); await page.goto('/#/caderno/duvidas'); await expect(page.getByText('Por que vale para três?')).toBeVisible()
  await page.getByRole('checkbox', { name: /^Resolvida/ }).click(); await d.getByRole('button', { name: 'Marcar como resolvida' }).click(); await expect(page.getByText('Nenhuma dúvida aberta.')).toBeVisible()
  await page.goto('/#/caderno/cartoes'); await page.locator('summary').first().click(); await expect(page.getByText('O que é isto?')).toBeVisible()
})
test('foto da conta e meta de questões', async ({ page }) => {
  await abrir(page, 'prova/2024-2/1'); const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64')
  await page.locator('.conta-foto input[type=file]').setInputFiles({ name: 'c.png', mimeType: 'image/png', buffer: png }); await expect(page.getByRole('img', { name: 'Minha conta' })).toBeVisible(); await recarregar(page); await expect(page.getByRole('img', { name: 'Minha conta' })).toBeVisible()
  await page.goto('/#/ita/mapa'); await page.getByRole('button', { name: 'Mudar', exact: true }).click(); await page.getByRole('dialog').getByRole('button', { name: '10', exact: true }).click(); await page.getByRole('dialog').getByRole('button', { name: 'Pronto' }).click(); await expect(page.getByText(/^0 de 10 questões/)).toBeVisible()
})
const liberarTreino = async (page: Page) => { await page.getByRole('checkbox', { name: 'Comprei top e short' }).click(); await page.getByRole('checkbox', { name: 'Escolhi a academia' }).click() }
test('carga: aquecimento, próxima série sugerida e recorde', async ({ page }) => {
  await abrir(page, 'treino'); await liberarTreino(page)
  const fazer = async (kg: string) => { await page.getByRole('button', { name: 'Começar', exact: true }).click(); await page.getByRole('textbox', { name: 'Carga da série 1 de Elevação pélvica' }).fill(kg); await page.keyboard.press('Tab') }
  await fazer('40'); await expect(page.getByText('Aquecer para 40 kg')).toBeVisible(); await page.getByRole('checkbox', { name: 'Série 1 de Elevação pélvica' }).click()
  await page.getByRole('group', { name: 'Quanto ainda dava na série 1 de Elevação pélvica' }).getByRole('button', { name: '4+' }).click(); await expect(page.getByText(/Próxima série: 42,5 kg/)).toBeVisible()
  await page.getByRole('checkbox', { name: 'Série 2 de Elevação pélvica' }).click(); await expect(page.getByRole('textbox', { name: 'Carga da série 2 de Elevação pélvica' })).toHaveValue('42,5'); await page.getByRole('button', { name: 'Terminar treino' }).click()
  await page.getByRole('tab', { name: 'A', exact: true }).or(page.getByRole('button', { name: 'A', exact: true })).first().click(); await fazer('50'); await page.getByRole('checkbox', { name: 'Série 1 de Elevação pélvica' }).click(); await expect(page.getByText(/Recorde! 50 kg/)).toBeVisible()
  await page.getByRole('button', { name: 'Terminar treino' }).click(); await page.goto('/#/treino/cargas'); await expect(page.getByRole('heading', { name: 'Recordes' })).toBeVisible(); await expect(page.locator('.recordes')).toContainText('50 kg')
})
test('meu plano: cinco dias a partir da sugestão, ficha nova e uso', async ({ page }) => {
  await abrir(page, 'treino'); await liberarTreino(page); await page.getByRole('button', { name: /3 treinos por semana/ }).click(); await page.getByRole('button', { name: 'Montar o meu plano' }).click(); await page.getByRole('button', { name: '5', exact: true }).click(); await page.getByRole('button', { name: 'Partir de uma sugestão' }).click()
  await page.getByRole('button', { name: 'Mais uma ficha' }).click(); await expect(page.getByText('Falta pôr exercícios em uma ficha.')).toBeVisible(); await page.getByRole('button', { name: 'Exercícios de Treino 6' }).click(); await page.getByRole('button', { name: 'Novo exercício' }).click()
  await page.locator('.opcoes summary').first().click(); await page.getByRole('button', { name: 'Pôr na ficha' }).first().click(); await page.getByRole('button', { name: 'Guardar', exact: true }).click(); await page.getByRole('button', { name: 'Pronto', exact: true }).click()
  await page.getByRole('button', { name: /Usar este plano, 5× por semana/ }).click(); await expect(page.getByRole('button', { name: /5 treinos por semana/ })).toBeVisible(); await expect(page.getByText('Treino Ⅰ', { exact: true })).toBeVisible()
  await recarregar(page); await page.getByRole('button', { name: 'Começar', exact: true }).click(); await expect(page.getByText(/de 10 séries/)).toBeVisible()
})
test('alongar guiado passa sozinho e plano de cardio anda com a sessão', async ({ page }) => {
  await abrir(page, 'treino/alongar'); await page.getByRole('button', { name: 'Começar: Pausa do estudo' }).click(); await expect(page.getByRole('heading', { name: 'Pescoço' })).toBeVisible()
  await page.clock.setFixedTime(new Date(TERCA.getTime() + 37000)); await expect(page.getByRole('heading', { name: 'Abrir o peito' })).toBeVisible(); for (let i = 0; i < 3; i++) await page.getByRole('button', { name: 'Pular para o próximo' }).click(); await page.getByRole('button', { name: 'Terminar' }).click(); await expect(page.getByText(/Feito hoje/)).toBeVisible()
  await page.goto('/#/treino/cardio'); await page.getByRole('button', { name: 'Escolher', exact: true }).click(); await page.getByRole('button', { name: 'Começar este plano' }).click(); await page.getByRole('button', { name: 'Começar a sessão' }).click(); await page.clock.setFixedTime(new Date(TERCA.getTime() + 900000)); await page.getByRole('button', { name: 'Terminar' }).click(); await page.getByRole('button', { name: 'Guardar', exact: true }).click()
  await expect(page.getByText('Semana 1 de 6, sessão 2 de 3')).toBeVisible()
})
test('listas: começar de uma pronta, somar vários, marcar, desmarcar e pôr em hoje', async ({ page }) => {
  await abrir(page, 'listas'); await page.getByRole('button', { name: 'Usar Mercado' }).click(); await expect(page.getByRole('heading', { level: 1, name: 'Mercado' })).toBeVisible()
  await page.getByRole('textbox', { name: 'Novo item' }).fill('mel, granola'); await page.getByRole('button', { name: 'Adicionar' }).click(); await page.getByRole('checkbox', { name: 'Granola' }).click(); await expect(page.getByText('1 de 25')).toBeVisible()
  await recarregar(page); await expect(page.getByRole('checkbox', { name: 'Granola' })).toBeChecked(); await page.getByRole('button', { name: 'Pôr em hoje' }).click()
  await page.getByRole('button', { name: 'Mais opções' }).click(); await page.getByRole('button', { name: 'Desmarcar tudo' }).click(); await expect(page.getByText('0 de 25')).toBeVisible()
  await page.goto('/#/hoje'); await page.getByRole('button', { name: 'Lista: Mercado', exact: true }).click(); await page.getByRole('button', { name: 'Abrir a lista' }).click(); await expect(page.getByRole('heading', { level: 1, name: 'Mercado' })).toBeVisible()
})
test('foco sem distração: só o tempo na tela, pausa, volta e guarda', async ({ page }) => {
  await abrir(page); await page.getByRole('button', { name: 'Foco', exact: true }).click(); await page.getByRole('switch', { name: /Sem distração/ }).click(); await page.getByRole('button', { name: 'ITA', exact: true }).click()
  const f = page.getByRole('dialog', { name: 'Foco: ITA' }); await expect(f.getByRole('timer')).toHaveText('25:00'); expect((await new AxeBuilder({ page: page as never }).include('.foco-cheio').analyze()).violations.map(v => v.id)).toEqual([])
  await page.clock.setFixedTime(new Date(TERCA.getTime() + 600000)); await expect(f.getByRole('timer')).toHaveText('15:00'); await f.getByRole('button', { name: 'Pausar' }).click(); await expect(f.getByText(/em pausa/)).toBeVisible()
  await f.getByRole('button', { name: 'Sair da tela cheia' }).click(); await expect(f).toHaveCount(0); await page.getByRole('button', { name: 'Terminar e guardar' }).click(); await expect(page.getByText('10 min de foco guardados.')).toBeVisible()
})
test('cabe agora: sugere o que cabe no tempo escolhido', async ({ page }) => {
  await abrir(page); await page.getByRole('checkbox', { name: 'ITA', exact: true }).click(); const c = page.locator('.secao', { has: page.getByRole('heading', { name: 'Cabe agora' }) })
  await expect(c).toBeVisible(); await c.locator('summary').click(); await c.getByRole('button', { name: '5 min', exact: true }).click(); await expect(c.locator('.cabe li')).toHaveCount(2); await c.getByRole('button', { name: /Pausa para alongar/ }).click(); await expect(page).toHaveURL(/treino\/alongar/)
})
test('temas: selo, truques da Luma e torcida na última série', async ({ page }) => {
  await abrir(page, 'ajustes/tema'); const f = page.locator('.ficha-tema'); await expect(f).toContainText('Café com lua'); await expect(f).toContainText('Pausa quente'); await expect(f.locator('.roda-magica svg')).toHaveCount(2)
  await page.getByRole('button', { name: /^Flores/ }).click(); await page.getByRole('button', { name: /Cerejeira/ }).click(); await expect(f).toContainText('Bonito porque passa.')
  await page.goto('/#/hoje'); await expect(page.locator('.sentido')).toContainText('Bonito porque passa.')
  await page.getByRole('button', { name: /Falar com a Luma/ }).click(); await page.getByRole('button', { name: 'Truques mágicos' }).click(); const ts = page.getByRole('group', { name: 'Truques mágicos' }).getByRole('button'); await expect(ts).toHaveCount(12); await expect(ts.first()).toContainText('deste tema'); await page.keyboard.press('Escape')
  await page.goto('/#/treino'); await page.getByRole('checkbox', { name: 'Comprei top e short' }).click(); await page.getByRole('checkbox', { name: 'Escolhi a academia' }).click(); await page.getByRole('button', { name: 'Começar', exact: true }).click()
  const s = page.getByRole('checkbox', { name: /^Série \d de / }), n = await s.count(); for (let i = 0; i < n - 1; i++) await s.nth(i).click(); await expect(page.locator('.visita')).toContainText('Última série')
})

test('água, remédio e refeição: marcar, bater a meta e ver em Início', async ({ page }) => {
  await abrir(page, 'cuidados/bem'); await page.getByRole('button', { name: '250 ml', exact: true }).click(); await expect(page.locator('.agua b')).toHaveText('250 ml'); await page.getByRole('button', { name: 'Tirar 250 ml' }).click(); await expect(page.locator('.agua b')).toHaveText('0 ml')
  await page.getByRole('button', { name: 'Adicionar', exact: true }).click(); await page.getByLabel('Nome', { exact: true }).fill('Vitamina D'); await page.getByLabel('Horário 1').fill('19:00'); await page.getByRole('button', { name: 'Salvar' }).click(); await expect(page.getByRole('dialog')).toHaveCount(0)
  await page.getByRole('button', { name: 'Anotar refeição' }).click(); await page.getByText('Somar pela comida').click(); await page.getByRole('button', { name: /^Ovo/ }).click(); await page.getByRole('button', { name: /^Ovo/ }).click(); await page.getByRole('button', { name: 'Salvar' }).click(); await expect(page.locator('.prot b')).toHaveText('12 g')
  await recarregar(page); await page.goto('/#/hoje'); await page.getByRole('button', { name: 'Como estou', exact: true }).click(); await page.getByRole('checkbox', { name: 'Vitamina D, 19h' }).click(); await expect(page.getByRole('checkbox', { name: 'Vitamina D, 19h' })).toHaveCount(0); await page.goto('/#/cuidados/bem'); await expect(page.getByRole('checkbox', { name: 'Vitamina D, 19h' })).toBeChecked()
})
test('diário: escrever guarda sozinho, mudar de dia e buscar', async ({ page }) => {
  await abrir(page, 'diario'); await page.getByRole('textbox', { name: /^Página de/ }).fill('Hoje vi a lua cheia'); await page.getByRole('button', { name: 'Dia anterior' }).click(); const p = page.getByRole('textbox', { name: 'Página de 1 de fevereiro' }); await expect(p).toHaveValue(''); await p.fill('Dia de chuva')
  await page.waitForTimeout(900); await recarregar(page); await expect(p).toHaveValue('Dia de chuva'); await page.getByRole('textbox', { name: 'Buscar no diário' }).fill('LUA'); await page.getByRole('button', { name: /Hoje vi a lua/ }).click(); await expect(page.getByRole('textbox', { name: 'Página de 2 de fevereiro' })).toHaveValue('Hoje vi a lua cheia')
})
test('relatório do mês: saúde só entra quando a pessoa liga', async ({ page }) => {
  await abrir(page, 'relatorio'); await expect(page.getByRole('heading', { level: 1 })).toHaveText('Relatório de fevereiro de 2027'); await expect(page.getByRole('heading', { name: 'Saúde' })).toHaveCount(0); await page.getByLabel(/Incluir saúde/).first().click(); await expect(page.getByRole('heading', { name: 'Saúde' })).toBeVisible();
})
test('novidades: aparecem uma vez depois de atualizar, levam até a tela e dá para rever', async ({ page }) => {
  await abrir(page); await expect(page.getByText('com novidades')).toHaveCount(0)
  await page.waitForTimeout(450); await page.evaluate(() => localStorage.setItem('lunario:aparelho', JSON.stringify({ viu: '0.13.0' }))); await page.reload(); await page.getByRole('button', { name: 'Ver', exact: true }).click()
  const d = page.getByRole('dialog', { name: 'O que mudou' }); for (let i = 0; i < 20 && !await d.getByRole('button', { name: 'Ver a água' }).isVisible(); i++) await d.getByRole('button', { name: 'Próxima' }).click(); await d.getByRole('button', { name: 'Ver a água' }).click(); await expect(page.locator('.agua')).toBeVisible()
  await page.reload(); await expect(page.locator('.agua')).toBeVisible(); await expect(page.getByText('com novidades')).toHaveCount(0); await page.goto('/#/ajustes/versao'); await page.getByRole('button', { name: 'O que mudou' }).click(); await expect(d).toBeVisible()
})

test('ditado: mostra enquanto ouve, junta ao campo, e cada falha ensina o que fazer', async ({ page }) => {
  await page.addInitScript(() => {
    interface R { onstart(): void; onresult(x: unknown): void; onerror(x: unknown): void; onend(): void }
    const g = globalThis as unknown as { rec: R; webkitSpeechRecognition: unknown; SpeechRecognition: unknown }
    g.SpeechRecognition = g.webkitSpeechRecognition = class { constructor() { g.rec = this as unknown as R } start() { setTimeout(() => g.rec.onstart(), 10) } stop() { /* nada */ } abort() { /* nada */ } }
  })
  const diz = (t: string, acaba = false) => page.evaluate(([t, acaba]) => { const r = (globalThis as unknown as { rec: { onresult(x: unknown): void; onend(): void } }).rec; r.onresult({ results: [{ isFinal: acaba, 0: { transcript: t } }] }); if (acaba) r.onend() }, [t, acaba] as const)
  await abrir(page); await page.getByRole('button', { name: 'Escrever falando' }).click(); const d = page.getByRole('dialog'); await expect(d.getByRole('heading', { name: 'Ouvindo' })).toBeVisible()
  await diz('ligar para a'); await expect(d.getByText('Ligar para a')).toBeVisible(); await diz('ligar para a clínica às 14 horas', true); await expect(d).toHaveCount(0); await expect(page.getByRole('textbox', { name: 'Nova pendência' })).toHaveValue('Ligar para a clínica às 14h')
  await page.goto('/#/diario'); await page.getByRole('button', { name: 'Escrever falando' }).click(); await expect(d.getByRole('heading', { name: 'Ouvindo' })).toBeVisible(); await diz('primeira parte', true); await expect(d.getByText('Primeira parte')).toBeVisible(); await page.waitForTimeout(60); await diz('e a segunda'); await d.getByRole('button', { name: 'Pronto' }).click()
  await expect(d).toHaveCount(0); await expect(page.getByRole('textbox', { name: /^Página de/ })).toHaveValue('Primeira parte e a segunda')
  await page.getByRole('button', { name: 'Escrever falando' }).click(); await expect(d.getByRole('heading', { name: 'Ouvindo' })).toBeVisible(); await page.evaluate(() => { const r = (globalThis as unknown as { rec: { onerror(x: unknown): void; onend(): void } }).rec; r.onerror({ error: 'not-allowed' }); r.onend() })
  await expect(d.getByRole('heading', { name: 'O microfone está fechado para o Lunário' })).toBeVisible(); await expect(d.getByRole('button', { name: 'Tentar de novo' })).toBeVisible()
  const r = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze(); expect(r.violations.map(v => v.id)).toEqual([])
})
test('no celular: abas que não cabem ficam no Mais, e os links ficam juntos numa seção', async ({ page }) => {
  await abrir(page, 'ita'); const g = page.getByRole('group', { name: 'Partes do ITA' }); expect(await g.evaluate(x => x.scrollWidth <= x.clientWidth)).toBe(true); await g.getByRole('button', { name: 'Mais' }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Tese' }).click(); await expect(page).toHaveURL(/ita\/tese/); await expect(g.getByRole('button', { name: 'Tese' })).toBeVisible()
  await page.goto('/#/topico/B5.1/anotacoes'); const link = page.getByRole('link', { name: /Capítulo 1/ }); await expect(page.getByRole('heading', { name: 'Links e fontes' })).toBeVisible(); await expect(link).toBeHidden(); await page.getByRole('heading', { name: 'Links e fontes' }).click(); await expect(link).toBeVisible(); await expect(page.getByRole('link', { name: /OSTEP/ })).toBeVisible()
  const r = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze(); expect(r.violations.map(v => v.id)).toEqual([])
})
