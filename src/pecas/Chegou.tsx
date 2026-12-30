import { useState } from 'react'
import { hoje, mais } from '../lib/datas'
import { mudar, novoId, useEstado } from '../lib/estado'
import { guardarFoto } from '../lib/fotos'
import type { Entrada } from '../lib/nativo'
import { ir } from '../lib/rota'
import { partir } from '../telas/Listas'
import { guardarPendencia } from './Criar'
import { avisar, Campo, Folha } from './Ui'

type Onde = 'pendencia' | 'duvida' | 'erro' | 'lista'
const FALA: Record<Onde, string> = { pendencia: 'Entende dia e hora, se o texto disser.', duvida: 'Fica na lista para o professor.', erro: 'Volta para você refazer em 7 dias.', lista: 'Cada linha, ou o que estiver entre vírgulas, vira um item.' }
/** Algo mandado por outro app: a pessoa confere e escolhe onde guardar. */
export function Chegou({ x, fechar }: { x: Entrada; fechar: () => void }) {
  const e = useEstado(), [t, setT] = useState([x.titulo, x.texto].filter((y, i, z) => y && z.indexOf(y) === i).join('\n')), [indo, setI] = useState(false), [onde, setO] = useState<Onde>(x.foto ? 'erro' : 'pendencia'), [lista, setL] = useState(e.listas[0]?.id), h = hoje()
  const ops: [Onde, string][] = x.foto ? [['erro', 'Caderno de erros'], ['duvida', 'Dúvida']] : [['pendencia', 'Pendência'], ['duvida', 'Dúvida'], ['erro', 'Caderno de erros'], ...(e.listas.length ? [['lista', 'Lista'] as [Onde, string]] : [])]
  const guardar = async () => {
    const texto = t.trim(); setI(true)
    try {
      const foto = x.foto ? await guardarFoto(await (await fetch(x.foto)).blob()) : undefined
      if (onde === 'pendencia') { guardarPendencia(texto.replace(/\s*\n\s*/g, ' ')); return fechar() }
      if (onde === 'erro') mudar(y => { y.erros.push({ id: novoId(), questao: texto, tema: 'Provas anteriores', motivo: 'teoria', resolucao: '', criado: h, volta: mais(h, 7), ...(foto ? { foto } : {}) }) })
      if (onde === 'duvida') mudar(y => { y.duvidas.push({ id: novoId(), texto: texto || 'Dúvida na foto', data: h, ...(foto ? { foto } : {}) }) })
      if (onde === 'lista') mudar(y => { const l = y.listas.find(z => z.id === lista); if (l) l.itens.push(...partir(texto).map(z => ({ id: novoId(), t: z }))) })
      fechar(); ir({ erro: 'ita/erros', duvida: 'caderno/duvidas', lista: `listas/${lista}` }[onde]); avisar({ erro: 'Guardado no caderno de erros.', duvida: 'Guardada na lista para o professor.', lista: 'Guardado na lista.' }[onde])
    } catch { setI(false); avisar('Não deu para guardar a foto.') }
  }
  return <Folha titulo="Guardar no Lunário" aoFechar={fechar}>{x.foto && <img className="foto-chegou" src={x.foto} alt="Foto recebida" />}
    <Campo nome={x.foto ? 'O que é esta foto' : 'Texto'}><textarea rows={x.foto ? 2 : 4} value={t} onChange={y => setT(y.target.value)} /></Campo>
    <div className="grupo"><span>Onde guardar</span><div className="chips" role="group" aria-label="Onde guardar">{ops.map(([k, n]) => <button type="button" key={k} aria-pressed={onde === k} onClick={() => setO(k)}>{n}</button>)}</div><p className="nota-p">{FALA[onde]}</p></div>
    {onde === 'lista' && <Campo nome="Qual lista"><select value={lista} onChange={y => setL(y.target.value)}>{e.listas.map(l => <option key={l.id} value={l.id}>{l.nome}</option>)}</select></Campo>}
    <button type="button" className="botao cheio" disabled={!x.foto && !t.trim() || indo} onClick={() => void guardar()}>Guardar</button></Folha>
}
