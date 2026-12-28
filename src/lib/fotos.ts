import { useEffect, useState } from 'react'
import { apagar, guardar, pegar } from './idb'
import { novoId } from './estado'

const MAIOR = 1600
/** Reduz a foto e guarda no aparelho; no estado fica só o número dela. */
export async function guardarFoto(f: Blob): Promise<string> {
  const img = await createImageBitmap(f, { imageOrientation: 'from-image' }), k = Math.min(1, MAIOR / Math.max(img.width, img.height))
  const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k)
  const x = c.getContext('2d')!; x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height); img.close()
  const id = novoId(); await guardar(`foto:${id}`, c.toDataURL('image/jpeg', .84)); return id
}
export const apagarFoto = (id: string) => apagar(`foto:${id}`)
export function useFoto(id?: string) {
  const [u, setU] = useState<string>()
  useEffect(() => { let vivo = true; setU(undefined); if (id) void pegar<string>(`foto:${id}`).then(x => { if (vivo) setU(x) }); return () => { vivo = false } }, [id])
  return u
}
