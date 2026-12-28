import { Camera, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { guardarFoto, useFoto } from '../lib/fotos'
import { avisar, Folha } from './Ui'

export function Foto({ id, aoTirar, nome = 'Foto' }: { id: string; aoTirar?: () => void; nome?: string }) {
  const u = useFoto(id), [aberta, setA] = useState(false)
  if (!u) return null
  return <><button type="button" className="foto" onClick={() => setA(true)}><img src={u} alt={nome} /></button>
    {aberta && <Folha titulo={nome} aoFechar={() => setA(false)} larga><img className="foto-grande" src={u} alt={nome} />{aoTirar && <button type="button" className="botao-2" onClick={() => { setA(false); aoTirar() }}><Trash2 size={18} />Tirar a foto</button>}</Folha>}</>
}
export function BotaoFoto({ aoGuardar, nome = 'Anexar foto' }: { aoGuardar: (id: string) => void; nome?: string }) {
  const [indo, setI] = useState(false)
  return <label className="botao-2 botao-foto"><Camera size={18} />{indo ? 'Guardando…' : nome}<input type="file" accept="image/*" disabled={indo} onChange={async x => {
    const f = x.target.files?.[0]; x.target.value = ''; if (!f) return
    setI(true); try { aoGuardar(await guardarFoto(f)) } catch { avisar('Não consegui abrir essa imagem. Tente uma foto em JPG ou PNG.') } finally { setI(false) }
  }} /></label>
}
