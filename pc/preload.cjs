// O pouco que a tela pode pedir ao Windows: procurar versão, ler a agenda, falar com o celular, guardar a cópia do dia e avisar. Nenhum caminho de arquivo passa por aqui.
const { contextBridge, ipcRenderer } = require('electron')
contextBridge.exposeInMainWorld('lunarioPC', {
  sinc: { ligar: id => ipcRenderer.invoke('sinc-ligar', id), desligar: () => ipcRenderer.invoke('sinc-desligar'), aoPedir: f => { ipcRenderer.on('sinc-pedido', async (_e, n, desafio, corpo) => ipcRenderer.send('sinc-resposta', n, await f(desafio, corpo).catch(() => null))) } },
  copiar: (nome, texto) => ipcRenderer.invoke('copiar', nome, texto), avisos: (xs, ligado) => ipcRenderer.invoke('avisos', xs, ligado), aoIr: f => { ipcRenderer.on('ir', (_e, r) => f(r)) },
  icone: png => ipcRenderer.send('icone', png), agenda: url => ipcRenderer.invoke('agenda', url), procurar: () => ipcRenderer.invoke('procurar'), aplicar: () => ipcRenderer.invoke('aplicar'), pronto: v => ipcRenderer.send('pronto', v),
})
