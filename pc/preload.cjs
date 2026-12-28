// O pouco que a tela pode pedir ao Windows: procurar versão, trocar e avisar que abriu. Nenhum caminho de arquivo passa por aqui.
const { contextBridge, ipcRenderer } = require('electron')
contextBridge.exposeInMainWorld('lunarioPC', { agenda: url => ipcRenderer.invoke('agenda', url), procurar: () => ipcRenderer.invoke('procurar'), aplicar: () => ipcRenderer.invoke('aplicar'), pronto: v => ipcRenderer.send('pronto', v) })
