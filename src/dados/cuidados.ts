import type { Cuidado } from '../lib/tipos'

/** "cada" vazio: o app pergunta o intervalo. A última vez fica só no aparelho. */
export const CUIDADOS: Cuidado[] = [
  { id: 'c-faxina', nome: 'Limpar espelho e móveis, varrer e passar pano', cada: 7, unidade: 'dias', grupo: 'casa' },
  { id: 'c-cama', nome: 'Trocar a roupa de cama', cada: 7, unidade: 'dias', grupo: 'casa' },
  { id: 'c-roupas', nome: 'Lavar roupas', cada: 7, unidade: 'dias', grupo: 'casa' },
  { id: 'c-pinceis', nome: 'Limpar pincéis', cada: 14, unidade: 'dias', grupo: 'casa' },
  { id: 'c-progressiva', nome: 'Progressiva', cada: 3, unidade: 'meses', fds: true, grupo: 'corpo' },
  { id: 'c-cilios', nome: 'Cílios', cada: null, unidade: 'dias', grupo: 'corpo' },
  { id: 'c-depilacao', nome: 'Depilação', cada: null, unidade: 'dias', grupo: 'corpo' },
  { id: 'c-sobrancelhas', nome: 'Sobrancelhas', cada: null, unidade: 'dias', grupo: 'corpo' },
  { id: 'c-unhas', nome: 'Unhas', cada: null, unidade: 'dias', grupo: 'corpo' },
]
