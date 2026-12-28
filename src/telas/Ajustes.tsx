import { Check, Download } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Luma } from '../pecas/Luma'
import { Paisagem } from '../pecas/Ceu'
import { Abas, avisar, Campo, Chave, Folha, Secao, Titulo } from '../pecas/Ui'
import { FONTES, TEMAS, type Roupa, type Tema } from '../dados/temas'
import { agendar, permitir } from '../lib/avisos'
import { copias, exportar, voltarCopia, type Copia } from '../lib/backup'
import { curta } from '../lib/datas'
import { mudar, useEstado } from '../lib/estado'
import { variaveis } from '../lib/tema'
import { nativo } from '../lib/nativo'
import { procurarVersao, VERSAO } from '../lib/versao'
import { ir } from '../lib/rota'
import { LETRAS } from './Topico'
import { EscolherNoites } from './Semana'
import { BotaoImportar } from './Tese'

function Quadro({ t, on, aoEscolher }: { t: Tema; on: boolean; aoEscolher: () => void }) {
  return <button type="button" className="tema" aria-pressed={on} onClick={aoEscolher} style={variaveis(t) as React.CSSProperties}><span className="tema-cena"><Paisagem cena={t.cena} escuro={t.escuro} /><Luma roupa={t.roupa} tamanho={62} /></span><b style={{ fontFamily: FONTES[t.fonte].familia, fontSize: `${FONTES[t.fonte].escala * 1.15}rem` }}>{t.nome}{on && <Check size={17} />}</b><small>{t.frase}</small></button>
}
const ROUPAS: [string, string][] = [['tema', 'A do tema'], ['broto', 'Broto'], ['coroa', 'Coroa'], ['chapeu', 'Chapéu'], ['flor', 'Hibisco'], ['estrela', 'Estrelas'], ['halo', 'Halo'], ['concha', 'Concha'], ['cristal', 'Cristais'], ['nenhuma', 'Sem enfeite']]

export function Ajustes() {
  const e = useEstado(), c = e.config, l = c.lembretes, [xs, setXs] = useState<Copia[]>([]), [voltar, setV] = useState<Copia | null>(null), [nova, setN] = useState<{ versao: string; link: string } | 'nada' | 'erro' | 'indo' | null>(null)
  useEffect(() => { void copias().then(setXs) }, [])
  const conf = (f: (x: typeof c) => void) => mudar(x => { f(x.config) }), fixo = c.temaModo === 'fixo'
  const lemb = async (on: boolean) => { if (on && !await permitir()) return avisar('O aparelho não liberou as notificações. Veja o passo a passo logo abaixo.'); conf(x => { x.lembretes.ligado = on }) }
  return <><Titulo volta="hoje">Ajustes</Titulo>
    <Secao titulo="Tema" id="tema"><Abas nome="Como o tema muda" atual={c.temaModo} aoMudar={k => conf(x => { x.temaModo = k as 'fixo' })} itens={[['sistema', 'Claro e escuro do aparelho'], ['fixo', 'Sempre o mesmo']]} />
      {fixo ? <div className="temas">{TEMAS.map(t => <Quadro key={t.id} t={t} on={c.tema === t.id} aoEscolher={() => conf(x => { x.tema = t.id })} />)}</div>
        : <><h3>No escuro</h3><div className="temas">{TEMAS.filter(t => t.escuro).map(t => <Quadro key={t.id} t={t} on={c.temaEscuro === t.id} aoEscolher={() => conf(x => { x.temaEscuro = t.id })} />)}</div><h3>No claro</h3><div className="temas">{TEMAS.filter(t => !t.escuro).map(t => <Quadro key={t.id} t={t} on={c.temaClaro === t.id} aoEscolher={() => conf(x => { x.temaClaro = t.id })} />)}</div></>}
      <Campo nome="Letra das anotações"><select value={c.letra} onChange={x => conf(y => { y.letra = +x.target.value })}>{LETRAS.map((n, i) => <option key={n} value={n}>{['Pequena', 'Normal', 'Grande', 'Bem grande'][i]}</option>)}</select></Campo>
      <Chave nome="Reduzir movimento" sub="O app também respeita a opção do aparelho" on={c.pouco} aoMudar={v => conf(x => { x.pouco = v })} /></Secao>
    <Secao titulo="Mascote"><Campo nome="Nome"><input defaultValue={c.nomeLuma} maxLength={20} onBlur={x => conf(y => { y.nomeLuma = x.target.value.trim() || 'Luma' })} /></Campo><Campo nome="Enfeite"><select value={c.roupa} onChange={x => conf(y => { y.roupa = x.target.value })}>{ROUPAS.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></Campo>{c.roupa !== 'tema' && <Luma roupa={c.roupa as Roupa} tamanho={90} nome={c.nomeLuma} />}<Chave nome="Esconder em Hoje" on={c.esconderLuma} aoMudar={v => conf(x => { x.esconderLuma = v })} /></Secao>
    <Secao titulo="Horários e aulas"><h3>Noites de aula</h3><EscolherNoites valor={c.noites} aoMudar={v => conf(x => { x.noites = v; x.ferias = false })} /><Chave nome="Férias" sub="Monta a semana sem aulas até você desligar" on={c.ferias} aoMudar={v => conf(x => { x.ferias = v })} />
      <div className="tres">{([['acordar', 'Acordar', '04:00', '07:09'], ['skincare', 'Skincare', '22:00', '23:30'], ['dormir', 'Dormir', '22:00', '23:58']] as const).map(([k, n, min, max]) => <Campo key={k} nome={n}><input type="time" value={c.horas[k]} min={min} max={max} onChange={x => { const v = x.target.value; if (!v) return; const h = { ...c.horas, [k]: v }; if (v < min || v > max || h.skincare >= h.dormir) return avisar(k === 'acordar' ? 'Precisa ser antes do fretado, às 7h10.' : 'O skincare vem antes de dormir, a partir das 22h.'); conf(y => { y.horas[k] = v }) }} /></Campo>)}</div>
      <Campo nome="A rotina começa em"><input type="date" value={c.inicio} onChange={x => { if (x.target.value) conf(y => { y.inicio = x.target.value }) }} /></Campo><button type="button" className="botao-2" onClick={() => ir('semana')}>Mudar dias de treino e estudo na Semana</button></Secao>
    <Secao titulo="Lembretes"><Chave nome="Receber lembretes" sub="No máximo 4 por dia" on={l.ligado} aoMudar={v => void lemb(v)} />{l.ligado && ([['manha', 'Resumo da manhã', 'Às 6h20'], ['noite', 'Começo do bloco da noite', 'No horário de cada dia'], ['preparar', 'Preparar o dia seguinte', 'Na hora do skincare'], ['dormir', 'Hora de dormir', 'No horário escolhido acima']] as const).map(([k, n, s]) => <Chave key={k} nome={n} sub={s} on={l[k]} aoMudar={v => conf(x => { x.lembretes[k] = v })} />)}
      {!nativo && <p className="nota-p">Os lembretes tocam no celular. No computador, eles não aparecem com o app fechado.</p>}
      <details className="dobra"><summary>No Xiaomi: para os lembretes chegarem na hora</summary><ol><li>Abra Configurações, depois Apps, Gerenciar apps, Lunário.</li><li>Em Notificações, ligue “Mostrar notificações”, inclusive na tela de bloqueio.</li><li>Volte e ligue “Início automático”.</li><li>Em Economia de bateria, escolha “Sem restrições”.</li><li>Em Outras permissões, ou Alarmes e lembretes, deixe permitido. Isso faz o aviso sair no minuto certo.</li><li>Abra os apps recentes, segure o Lunário e toque no cadeado.</li></ol><p>Os nomes mudam um pouco entre versões do sistema.</p>{nativo && <button type="button" className="botao-2" onClick={() => void (async () => { const { LocalNotifications: L } = await import('@capacitor/local-notifications'); if (!await permitir()) return avisar('As notificações ainda estão bloqueadas.'); await L.schedule({ notifications: [{ id: 9999, title: 'Funcionou!', body: 'Os lembretes do Lunário chegam assim.', schedule: { at: new Date(Date.now() + 5000), allowWhileIdle: true } }] }); await agendar(e); avisar('Um lembrete de teste chega em 5 segundos.') })()}>Testar um lembrete</button>}</details></Secao>
    <Secao titulo="Backup"><p>Seus dados moram só neste aparelho. De vez em quando, guarde uma cópia no Drive. Ela inclui as fotos e os dados do corpo, então não compartilhe.</p><div className="linha-botoes"><button type="button" className="botao" onClick={() => void exportar().catch(() => avisar('Não consegui montar o arquivo. Tente de novo.'))}><Download size={19} />Exportar</button><BotaoImportar nome="Importar" /></div>
      {xs.length > 0 && <details className="dobra"><summary>Cópias dos últimos dias</summary><ul className="itens">{xs.map(x => <li key={x.data}><span className="item-texto">{curta(x.data.slice(0, 10))}, às {new Date(x.data).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span><button type="button" className="botao-2" onClick={() => setV(x)}>Voltar a esta</button></li>)}</ul></details>}</Secao>
    <Secao titulo="Sobre"><p>Lunário {VERSAO}</p><button type="button" className="botao-2" disabled={nova === 'indo'} onClick={() => { setN('indo'); procurarVersao().then(x => setN(x ?? 'nada'), () => setN('erro')) }}>Procurar versão nova</button><div role="status">{nova === 'nada' ? <p>Você já está na versão mais nova.</p> : nova === 'erro' ? <p>Não consegui conferir agora. Tente com internet.</p> : nova && nova !== 'indo' ? <p><a href={nova.link} target="_blank" rel="noopener noreferrer">Baixar a versão {nova.versao}</a>. Instale por cima: nada do que você marcou se perde.</p> : null}</div></Secao>
    {voltar && <Folha titulo="Voltar a esta cópia?" aoFechar={() => setV(null)}><p>O app volta a ficar como estava em {curta(voltar.data.slice(0, 10))}. O estado de agora também vira uma cópia, para você desfazer se quiser.</p><button type="button" className="botao cheio" onClick={() => void voltarCopia(voltar).then(() => { setV(null); void copias().then(setXs); avisar('Cópia restaurada.') })}>Voltar a esta cópia</button></Folha>}</>
}
