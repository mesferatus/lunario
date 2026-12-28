import '@fontsource-variable/sora'
import '@fontsource-variable/figtree'
import '@fontsource/im-fell-dw-pica/latin-400.css'
import '@fontsource/philosopher/latin-700.css'
import '@fontsource/marcellus/latin-400.css'
import '@fontsource/metamorphous/latin-400.css'
import '@fontsource-variable/grenze-gotisch/index.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/stix-two-text/latin-400.css'
import '@fontsource/stix-two-text/latin-400-italic.css'
import './estilo.css'
import './casca.css'
import './uso.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { carregar, estado } from './lib/estado'
import { nativo } from './lib/nativo'
import { carregarTrava } from './lib/trava'
import { temaAtual, vestir } from './lib/tema'

const raiz = createRoot(document.getElementById('raiz')!)
Promise.all([carregar(), carregarTrava()]).then(() => {
  vestir(temaAtual(estado().config, matchMedia('(prefers-color-scheme: light)').matches))
  raiz.render(<StrictMode><App /></StrictMode>)
  void navigator.storage?.persist?.()
}, () => {
  // sem leitura não abrimos o app: gravar por cima apagaria o que está guardado
  raiz.render(<div className="vazio"><h1>Lunário</h1><p>Não consegui abrir os seus dados agora. Eles continuam no aparelho.</p><button type="button" className="botao" onClick={() => location.reload()}>Tentar de novo</button></div>)
})
if (import.meta.env.PROD && !nativo && 'serviceWorker' in navigator && location.protocol.startsWith('http')) void navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`)
