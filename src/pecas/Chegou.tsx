import { useState } from 'react'
import { hoje, mais } from '../lib/datas'
import { mudar, novoId } from '../lib/estado'
import { guardarFoto } from '../lib/fotos'
import type { Entrada } from '../lib/nativo'
import { ir } from '../lib/rota'
import { guardarPendencia } from './Criar'
import { avisar, Campo, Folha } from './Ui'

/** Algo mandado por outro app: a pessoa confere e escolhe onde guardar. */
export function Chegou({ x, fechar }: { x: Entrada; fechar: () => void }) {
  const [t, setT] = useState([x.titulo, x.texto].filter((y, i, z) => y && z.indexOf(y) === i).join('\n')), [indo, setI] = useState(false), h = hoje()
  const erro = async () => {
    setI(true)
    try { const foto = x.foto ? await guardarFoto(await (await fetch(x.foto)).blob()) : undefined; mudar(y => { y.erros.push({ id: novoId(), questao: t.trim(), tema: 'Provas anteriores', motivo: 'teoria', resolucao: '', criado: h, volta: mais(h, 7), ...(foto ? { foto } : {}) }) }); fechar(); ir('ita/erros'); avisar('Guardado no caderno de erros.') } catch { setI(false); avisar('Não deu para guardar a foto.') }
  }
  return <Folha titulo="Guardar no Lunário" aoFechar={fechar}>{x.foto && <img className="foto-chegou" src={x.foto} alt="Foto recebida" />}
    <Campo nome={x.foto ? 'O que é esta foto' : 'Texto'}><textarea rows={x.foto ? 2 : 5} value={t} onChange={y => setT(y.target.value)} /></Campo>
    {x.foto && <p className="nota-p">A foto vai para o caderno de erros, que é onde as questões com foto ficam.</p>}
    <div className="par">{!x.foto && <button type="button" className="botao-2" disabled={!t.trim() || indo} onClick={() => void erro()}>No caderno de erros</button>}{x.foto ? <button type="button" className="botao" disabled={indo} onClick={() => void erro()}>Guardar no caderno de erros</button> : <button type="button" className="botao" disabled={!t.trim()} onClick={() => { guardarPendencia(t.trim().replace(/\s*\n\s*/g, ' ')); fechar() }}>Como pendência</button>}</div></Folha>
}
