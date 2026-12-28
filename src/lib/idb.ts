/** chave → valor no IndexedDB */
let banco: Promise<IDBDatabase> | undefined
const abrir = () => banco ??= new Promise<IDBDatabase>((ok, nao) => {
  const r = indexedDB.open('lunario', 1)
  r.onupgradeneeded = () => r.result.createObjectStore('kv')
  r.onsuccess = () => { r.result.onclose = () => { banco = undefined }; ok(r.result) }
  r.onerror = () => { banco = undefined; nao(r.error) }
})
const pedir = async <T,>(modo: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest): Promise<T> => {
  const t = (await abrir()).transaction('kv', modo), q = f(t.objectStore('kv'))
  return new Promise((ok, nao) => {
    if (modo === 'readonly') q.onsuccess = () => ok(q.result as T)
    else t.oncomplete = () => ok(q.result as T)
    t.onerror = () => nao(t.error); t.onabort = () => nao(t.error)
  })
}
export const pegar = <T,>(k: string) => pedir<T | undefined>('readonly', s => s.get(k))
export const guardar = (k: string, v: unknown) => pedir<void>('readwrite', s => s.put(v, k))
export const apagar = (k: string) => pedir<void>('readwrite', s => s.delete(k))
export const chaves = (prefixo: string) => pedir<string[]>('readonly', s => s.getAllKeys(IDBKeyRange.bound(prefixo, `${prefixo}\uffff`)))
