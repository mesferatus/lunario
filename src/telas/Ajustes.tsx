import { Download } from 'lucide-react'
import { useEffect, useState } from 'react'
import { avisar, Campo, Chave, Folha, Secao, Titulo } from '../pecas/Ui'
import { agendar, permitir } from '../lib/avisos'
import { mudarDaqui, useDaqui } from '../lib/aparelho'
import { copiaNaPasta, copias, exportar, voltarCopia, type Copia } from '../lib/backup'
import { curta, falaHora } from '../lib/datas'
import { mudar, useEstado } from '../lib/estado'
import { nativo } from '../lib/nativo'
import { Agenda, Folgas, Trabalho } from '../pecas/Horarios'
import { pc } from '../lib/versao'
import { Sincronizar } from '../pecas/Sincronizar'
import { Senha } from '../pecas/Senha'
import { Atualizacao } from '../pecas/Atualizacao'
import { ir } from '../lib/rota'
import { Aparencia } from './Aparencia'
import { EscolherNoites } from './Semana'
import { BotaoImportar } from './Tese'


export function Ajustes({ aba }: { aba?: string }) {
  const e = useEstado(), d = useDaqui(), c = e.config, l = c.lembretes, [xs, setXs] = useState<Copia[]>([]), [voltar, setV] = useState<Copia | null>(null)
  useEffect(() => { void copias().then(setXs) }, [])
  const conf = (f: (x: typeof c) => void) => mudar(x => { f(x.config) })
  const lemb = async (on: boolean) => { if (on && !await permitir()) return avisar('O aparelho não liberou as notificações. Veja o passo a passo logo abaixo.'); conf(x => { x.lembretes.ligado = on }) }
  useEffect(() => { if (aba) document.getElementById(aba)?.scrollIntoView() }, [aba])
  return <><Titulo volta="hoje">Ajustes</Titulo>
    <Secao titulo="Você"><Campo nome="Como te chamo"><input defaultValue={c.nome} maxLength={24} onBlur={x => conf(y => { const v = x.target.value.trim(); if (v) y.nome = v; else delete y.nome })} /></Campo></Secao>
    <Aparencia />
    <Secao titulo="Horários e aulas"><h3>Noites de aula</h3><EscolherNoites valor={c.noites} aoMudar={v => conf(x => { x.noites = v; x.ferias = false })} /><Chave nome="Férias" sub="Monta a semana sem aulas até você desligar" on={c.ferias} aoMudar={v => conf(x => { x.ferias = v })} />
      <div className="tres">{([['acordar', 'Acordar', '03:00', c.trabalho.ida], ['skincare', 'Skincare', '22:00', '23:30'], ['dormir', 'Dormir', '22:00', '23:58']] as const).map(([k, n, min, max]) => <Campo key={k} nome={n}><input type="time" value={c.horas[k]} min={min} max={max} onChange={x => { const v = x.target.value; if (!v) return; const h = { ...c.horas, [k]: v }; if (v < min || v > max || k === 'acordar' && v === max || h.skincare >= h.dormir) return avisar(k === 'acordar' ? `Precisa ser antes de sair de casa, às ${falaHora(max)}.` : 'O skincare vem antes de dormir, a partir das 22h.'); conf(y => { y.horas[k] = v }) }} /></Campo>)}</div>
      <Trabalho />
      <Campo nome="A rotina começa em"><input type="date" value={c.inicio} onChange={x => { if (x.target.value) conf(y => { y.inicio = x.target.value }) }} /></Campo><button type="button" className="botao-2" onClick={() => ir('semana')}>Mudar dias de treino e estudo na Semana</button></Secao>
    <Folgas /><Agenda />
    <Secao titulo="Lembretes">{pc?.avisos ? <Chave nome="Avisar neste computador" sub="O Lunário abre junto com o Windows e fica perto do relógio, mesmo com a janela fechada" on={d.avisosPC} aoMudar={v => { mudarDaqui({ avisosPC: v }); void agendar(e) }} /> : <Chave nome="Receber lembretes" sub="No máximo 4 da rotina por dia, mais as pendências com hora" on={l.ligado} aoMudar={v => void lemb(v)} />}{(l.ligado || pc && d.avisosPC) && ([['manha', 'Resumo da manhã', `Às ${falaHora(l.hora)}`], ['noite', 'Começo do bloco da noite', 'No horário de cada dia'], ['preparar', 'Preparar o dia seguinte', 'Na hora do skincare'], ['dormir', 'Hora de dormir', 'No horário escolhido acima'], ['pendencias', 'Pendências e horários marcados', 'Na hora de cada uma'], ['ciclo', 'Ciclo', 'Dois dias antes do previsto, sem dizer o assunto na tela bloqueada']] as const).map(([k, n, s]) => <Chave key={k} nome={n} sub={s} on={l[k]} aoMudar={v => conf(x => { x.lembretes[k] = v })} />)}{(l.ligado || pc && d.avisosPC) && l.manha && <Campo nome="Hora do resumo"><input type="time" value={l.hora} onChange={x => { const v = x.target.value; if (v) conf(y => { y.lembretes.hora = v }) }} /></Campo>}
      {!nativo && !pc && <p className="nota-p">Os lembretes tocam no celular e no app do Windows.</p>}
      {!pc && <details className="dobra"><summary>No Xiaomi: para os lembretes chegarem na hora</summary><ol><li>Abra Configurações, depois Apps, Gerenciar apps, Lunário.</li><li>Em Notificações, ligue “Mostrar notificações”, inclusive na tela de bloqueio.</li><li>Volte e ligue “Início automático”.</li><li>Em Economia de bateria, escolha “Sem restrições”.</li><li>Em Outras permissões, ou Alarmes e lembretes, deixe permitido. Isso faz o aviso sair no minuto certo.</li><li>Abra os apps recentes, segure o Lunário e toque no cadeado.</li></ol><p>Os nomes mudam um pouco entre versões do sistema.</p>{nativo && <button type="button" className="botao-2" onClick={() => void (async () => { const { LocalNotifications: L } = await import('@capacitor/local-notifications'); if (!await permitir()) return avisar('As notificações ainda estão bloqueadas.'); await L.schedule({ notifications: [{ id: 9999, title: 'Funcionou!', body: 'Os lembretes do Lunário chegam assim.', schedule: { at: new Date(Date.now() + 5000), allowWhileIdle: true } }] }); await agendar(e); avisar('Um lembrete de teste chega em 5 segundos.') })()}>Testar um lembrete</button>}</details>}</Secao>
    <Sincronizar />
    <Secao titulo="Backup"><p>Seus dados moram só nos seus aparelhos. De vez em quando, guarde uma cópia no Drive. Ela inclui as fotos e os dados do corpo, então não compartilhe.</p><div className="linha-botoes"><button type="button" className="botao" onClick={() => void exportar().catch(() => avisar('Não consegui montar o arquivo. Tente de novo.'))}><Download size={19} />Exportar</button><BotaoImportar nome="Importar" /></div>
      {(nativo || pc?.copiar) && <Chave nome="Guardar uma cópia por dia" sub="Na pasta Documentos, em Lunario. Ficam as 3 últimas, com fotos e dados do corpo, e outros programas deste aparelho podem ler essa pasta" on={d.copia} aoMudar={v => { mudarDaqui({ copia: v }); if (v) void copiaNaPasta(true).then(() => avisar('A primeira cópia já está na pasta.'), () => { mudarDaqui({ copia: false }); avisar('O aparelho não deixou gravar na pasta Documentos.') }) }} />}
      {xs.length > 0 && <details className="dobra"><summary>Cópias dos últimos dias</summary><ul className="itens">{xs.map(x => <li key={x.data}><span className="item-texto">{curta(x.data.slice(0, 10))}, às {new Date(x.data).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span><button type="button" className="botao-2" onClick={() => setV(x)}>Voltar a esta</button></li>)}</ul></details>}</Secao>
    <Senha />
    <Atualizacao />
    {voltar && <Folha titulo="Voltar a esta cópia?" aoFechar={() => setV(null)}><p>O app volta a ficar como estava em {curta(voltar.data.slice(0, 10))}. O estado de agora também vira uma cópia, para você desfazer se quiser.</p><button type="button" className="botao cheio" onClick={() => void voltarCopia(voltar).then(() => { setV(null); void copias().then(setXs); avisar('Cópia restaurada.') })}>Voltar a esta cópia</button></Folha>}</>
}
