import { Bell, CalendarDays, ChevronRight, CircleHelp, Clock, Download, Lock, MoonStar, Palette, RefreshCw, Save, User } from 'lucide-react'
import { Fragment, useEffect, useState, type ReactNode } from 'react'
import { avisar, Campo, Chave, Folha, Secao, Titulo } from '../pecas/Ui'
import { agendar, permitir } from '../lib/avisos'
import { mudarDaqui, useDaqui } from '../lib/aparelho'
import { copiaNaPasta, copias, exportar, voltarCopia, type Copia } from '../lib/backup'
import { curta, falaHora } from '../lib/datas'
import { mudar, useEstado } from '../lib/estado'
import { nativo } from '../lib/nativo'
import { Agenda, Folgas, Trabalho } from '../pecas/Horarios'
import { pc, procurar, seAtualiza, VERSAO } from '../lib/versao'
import { useAgenda } from '../lib/fonteAgenda'
import { usePar } from '../lib/par'
import { useTrava } from '../lib/trava'
import { useTema } from '../lib/tema'
import { useLargo } from '../lib/largo'
import { tocar } from '../lib/som'
import { Sincronizar } from '../pecas/Sincronizar'
import { Senha } from '../pecas/Senha'
import { Atualizacao } from '../pecas/Atualizacao'
import { ir, trocar } from '../lib/rota'
import { Aparencia, DaLuma } from './Aparencia'
import { EscolherNoites } from './Semana'
import { BotaoImportar } from './Tese'

/** as partes dos Ajustes; `acha` são as palavras que a busca entende além do nome */
export const SECOES = [
  { id: 'voce', nome: 'Você', acha: 'nome som sininho vibrar toque', g: 0 }, { id: 'tema', nome: 'Aparência', acha: 'tema cores letra escuro claro barra menu movimento estrelas', g: 0 }, { id: 'luma', nome: 'Luma', acha: 'mascote roupa guarda-roupa', g: 0 },
  { id: 'horarios', nome: 'Horários e aulas', acha: 'trabalho fretado férias feriados folgas acordar dormir noites', g: 1 }, { id: 'agenda', nome: 'Google Agenda', acha: 'calendário eventos', g: 1 }, { id: 'lembretes', nome: 'Lembretes', acha: 'avisos notificações xiaomi bateria', g: 1 },
  { id: 'sincronizar', nome: 'Celular e computador', acha: 'sincronizar parear wi-fi pc', g: 2 }, { id: 'senha', nome: 'Privacidade', acha: 'senha digital trancar pin', g: 2 }, { id: 'dados', nome: 'Backup e dados', acha: 'exportar importar cópia restaurar', g: 2 },
  { id: 'versao', nome: 'Versão e atalhos', acha: 'atualizar app novidades teclado ajuda widget', g: 3 },
] as const
type Id = typeof SECOES[number]['id']
const DESENHO: Record<Id, ReactNode> = { voce: <User />, tema: <Palette />, luma: <MoonStar />, horarios: <Clock />, agenda: <CalendarDays />, lembretes: <Bell />, sincronizar: <RefreshCw />, senha: <Lock />, dados: <Save />, versao: <CircleHelp /> }
const limpo = (x: string) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

/** Índice com o estado de cada parte. No celular a parte abre embaixo dela; no computador, ao lado. */
export function Ajustes({ aba }: { aba?: string }) {
  const e = useEstado(), c = e.config, l = c.lembretes, d = useDaqui(), tema = useTema(), par = usePar().par, ag = useAgenda(), tr = useTrava().f, [q, setQ] = useState(''), [indo, setI] = useState(false), largo = useLargo(), abertaId = SECOES.find(s => s.id === aba)?.id, aberta = abertaId ?? (largo ? 'voce' : undefined)
  useEffect(() => { if (abertaId && !largo) document.getElementById(`aj-${abertaId}`)?.scrollIntoView({ block: 'start' }) }, [abertaId, largo])
  const diz: Record<Id, string> = { voce: `${c.nome ?? 'sem nome'} · sons ${c.sons ? 'ligados' : 'desligados'}`, tema: `tema ${tema.nome}`, luma: c.roupa === 'tema' ? 'veste a roupa do tema' : 'roupa escolhida', horarios: c.ferias ? 'de férias' : `${c.noites.length || 'sem'} ${c.noites.length === 1 ? 'noite' : 'noites'} de aula`, agenda: ag ? 'ligada' : 'desligada', lembretes: l.ligado || pc && d.avisosPC ? 'ligados' : 'desligados', sincronizar: par ? 'ligados' : 'desligado', senha: tr ? 'com senha' : 'sem senha', dados: 'só nos seus aparelhos', versao: `Lunário ${VERSAO}` }
  const b = limpo(q.trim()), xs = SECOES.filter(s => !b || limpo(`${s.nome} ${s.acha}`).includes(b)), grupos = [0, 1, 2, 3].map(g => xs.filter(s => s.g === g)).filter(g => g.length)
  const procura = () => { setI(true); void procurar().then(a => avisar(a.r === 'atual' ? 'Você já está na versão mais nova.' : a.r === 'erro' ? 'Não consegui conferir agora. Tente com internet.' : a.r === 'pronta' ? 'A versão nova está pronta.' : 'A versão nova precisa ser instalada.')).finally(() => setI(false)) }
  const parte = (id: Id) => <div className="aj-parte" id={`parte-${id}`}><Parte id={id} /></div>
  return <><Titulo acao={<><input type="search" className="aj-busca" aria-label="Buscar nos ajustes" placeholder="Buscar nos ajustes" value={q} onChange={x => setQ(x.target.value)} />{seAtualiza && <button type="button" className="botao-2" disabled={indo} onClick={procura}><RefreshCw size={17} />{indo ? 'Procurando…' : 'Atualizar o app'}</button>}</>}>Ajustes</Titulo>
    <div className="aj"><div className="aj-indice">{grupos.map(g => <div key={g[0].g} className="cartaz">{g.map(s => <Fragment key={s.id}><button type="button" id={`aj-${s.id}`} className="aj-linha" aria-expanded={largo ? undefined : aberta === s.id} aria-current={largo && aberta === s.id ? 'true' : undefined} onClick={() => trocar(!largo && aberta === s.id ? 'ajustes' : `ajustes/${s.id}`)}><i>{DESENHO[s.id]}</i><span>{s.id === 'luma' ? c.nomeLuma : s.nome}<small>{diz[s.id]}</small></span><ChevronRight size={18} /></button>{!largo && aberta === s.id && parte(s.id)}</Fragment>)}</div>)}{!xs.length && <p className="nota-p">Nada com “{q}” nos ajustes.</p>}</div>
      {largo && aberta && <div className="aj-lado" key={aberta}>{parte(aberta)}</div>}</div></>
}

function Parte({ id }: { id: Id }) {
  const e = useEstado(), c = e.config, conf = (f: (x: typeof c) => void) => mudar(x => { f(x.config) })
  if (id === 'tema') return <Aparencia />
  if (id === 'luma') return <DaLuma />
  if (id === 'agenda') return <Agenda />
  if (id === 'lembretes') return <Lembretes />
  if (id === 'sincronizar') return <Sincronizar />
  if (id === 'senha') return <Senha />
  if (id === 'dados') return <Dados />
  if (id === 'versao') return <><Atualizacao />{nativo && <Secao titulo="Widgets da tela inicial"><p>Há quatro: o dia, o treino, a próxima questão e a lua. Segure um espaço vazio da tela inicial do celular, toque em Widgets e procure Lunário.</p></Secao>}<Secao titulo="Atalhos do teclado"><p className="nota-p">No computador dá para fazer quase tudo sem o mouse.</p><button type="button" className="botao-2" onClick={() => dispatchEvent(new Event('lunario:atalhos'))}>Ver os atalhos</button></Secao></>
  if (id === 'horarios') return <><Secao titulo="Horários e aulas"><h3>Noites de aula</h3><EscolherNoites valor={c.noites} aoMudar={v => conf(x => { x.noites = v; x.ferias = false })} /><Chave nome="Férias" sub="Monta a semana sem aulas até você desligar" on={c.ferias} aoMudar={v => conf(x => { x.ferias = v })} />
      <div className="tres">{([['acordar', 'Acordar', '03:00', c.trabalho.ida], ['skincare', 'Skincare', '22:00', '23:30'], ['dormir', 'Dormir', '22:00', '23:58']] as const).map(([k, n, min, max]) => <Campo key={k} nome={n}><input type="time" value={c.horas[k]} min={min} max={max} onChange={x => { const v = x.target.value; if (!v) return; const h = { ...c.horas, [k]: v }; if (v < min || v > max || k === 'acordar' && v === max || h.skincare >= h.dormir) return avisar(k === 'acordar' ? `Precisa ser antes de sair de casa, às ${falaHora(max)}.` : 'O skincare vem antes de dormir, a partir das 22h.'); conf(y => { y.horas[k] = v }) }} /></Campo>)}</div>
      <Trabalho />
      <Campo nome="A rotina começa em"><input type="date" value={c.inicio} onChange={x => { if (x.target.value) conf(y => { y.inicio = x.target.value }) }} /></Campo><button type="button" className="botao-2" onClick={() => ir('semana/semana')}>Mudar dias de treino e estudo no Calendário</button></Secao><Folgas /></>
  return <Secao titulo="Você"><Campo nome="Como te chamo"><input defaultValue={c.nome} maxLength={24} onBlur={x => conf(y => { const v = x.target.value.trim(); if (v) y.nome = v; else delete y.nome })} /></Campo>
    <Chave nome="Sons" sub="Um sininho ao marcar, baixinho" on={c.sons} aoMudar={v => { conf(x => { x.sons = v }); if (v) tocar('feito') }} />
    <Chave nome="Vibrar de leve" on={c.vibra} aoMudar={v => conf(x => { x.vibra = v })} /></Secao>
}

function Lembretes() {
  const e = useEstado(), d = useDaqui(), l = e.config.lembretes, conf = (f: (x: typeof e.config) => void) => mudar(x => { f(x.config) })
  const lemb = async (on: boolean) => { if (on && !await permitir()) return avisar('O aparelho não liberou as notificações. Veja o passo a passo logo abaixo.'); conf(x => { x.lembretes.ligado = on }) }
  return <Secao titulo="Lembretes">{pc?.avisos ? <Chave nome="Avisar neste computador" sub="O Lunário abre junto com o Windows e fica perto do relógio, mesmo com a janela fechada" on={d.avisosPC} aoMudar={v => { mudarDaqui({ avisosPC: v }); void agendar(e) }} /> : <Chave nome="Receber lembretes" sub="No máximo 4 da rotina por dia, mais as pendências com hora" on={l.ligado} aoMudar={v => void lemb(v)} />}{(l.ligado || pc && d.avisosPC) && ([['manha', 'Resumo da manhã', `Às ${falaHora(l.hora)}`], ['noite', 'Começo do bloco da noite', 'No horário de cada dia'], ['preparar', 'Preparar o dia seguinte', 'Na hora do skincare'], ['dormir', 'Hora de dormir', 'No horário escolhido acima'], ['pendencias', 'Pendências e horários marcados', 'Na hora de cada uma'], ['ciclo', 'Ciclo', 'Dois dias antes do previsto, sem dizer o assunto na tela bloqueada']] as const).map(([k, n, s]) => <Chave key={k} nome={n} sub={s} on={l[k]} aoMudar={v => conf(x => { x.lembretes[k] = v })} />)}{(l.ligado || pc && d.avisosPC) && l.manha && <Campo nome="Hora do resumo"><input type="time" value={l.hora} onChange={x => { const v = x.target.value; if (v) conf(y => { y.lembretes.hora = v }) }} /></Campo>}
      {!nativo && !pc && <p className="nota-p">Os lembretes tocam no celular e no app do Windows.</p>}
      {!pc && <details className="dobra"><summary>No Xiaomi: para os lembretes chegarem na hora</summary><ol><li>Abra Configurações, depois Apps, Gerenciar apps, Lunário.</li><li>Em Notificações, ligue “Mostrar notificações”, inclusive na tela de bloqueio.</li><li>Volte e ligue “Início automático”.</li><li>Em Economia de bateria, escolha “Sem restrições”.</li><li>Em Outras permissões, ou Alarmes e lembretes, deixe permitido. Isso faz o aviso sair no minuto certo.</li><li>Abra os apps recentes, segure o Lunário e toque no cadeado.</li></ol><p>Os nomes mudam um pouco entre versões do sistema.</p>{nativo && <button type="button" className="botao-2" onClick={() => void (async () => { const { LocalNotifications: L } = await import('@capacitor/local-notifications'); if (!await permitir()) return avisar('As notificações ainda estão bloqueadas.'); await L.schedule({ notifications: [{ id: 9999, title: 'Funcionou!', body: 'Os lembretes do Lunário chegam assim.', schedule: { at: new Date(Date.now() + 5000), allowWhileIdle: true } }] }); await agendar(e); avisar('Um lembrete de teste chega em 5 segundos.') })()}>Testar um lembrete</button>}</details>}</Secao>
}

function Dados() {
  const d = useDaqui(), [xs, setXs] = useState<Copia[]>([]), [voltar, setV] = useState<Copia | null>(null)
  useEffect(() => { void copias().then(setXs) }, [])
  return <><Secao titulo="Backup"><p>Seus dados moram só nos seus aparelhos. De vez em quando, guarde uma cópia no Drive. Ela inclui as fotos e os dados do corpo, então não compartilhe.</p><div className="linha-botoes"><button type="button" className="botao" onClick={() => void exportar().catch(() => avisar('Não consegui montar o arquivo. Tente de novo.'))}><Download size={19} />Exportar</button><BotaoImportar nome="Importar" /></div>
      {(nativo || pc?.copiar) && <Chave nome="Guardar uma cópia por dia" sub="Na pasta Documentos, em Lunario. Ficam as 3 últimas, com fotos e dados do corpo, e outros programas deste aparelho podem ler essa pasta" on={d.copia} aoMudar={v => { mudarDaqui({ copia: v }); if (v) void copiaNaPasta(true).then(() => avisar('A primeira cópia já está na pasta.'), () => { mudarDaqui({ copia: false }); avisar('O aparelho não deixou gravar na pasta Documentos.') }) }} />}
      {xs.length > 0 && <details className="dobra"><summary>Cópias dos últimos dias</summary><ul className="itens">{xs.map(x => <li key={x.data}><span className="item-texto">{curta(x.data.slice(0, 10))}, às {new Date(x.data).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span><button type="button" className="botao-2" onClick={() => setV(x)}>Voltar a esta</button></li>)}</ul></details>}</Secao>
    {voltar && <Folha titulo="Voltar a esta cópia?" aoFechar={() => setV(null)}><p>O app volta a ficar como estava em {curta(voltar.data.slice(0, 10))}. O estado de agora também vira uma cópia, para você desfazer se quiser.</p><button type="button" className="botao cheio" onClick={() => void voltarCopia(voltar).then(() => { setV(null); void copias().then(setXs); avisar('Cópia restaurada.') })}>Voltar a esta cópia</button></Folha>}</>
}
